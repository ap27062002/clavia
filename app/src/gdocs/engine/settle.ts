import { resolveActMode } from '@/word/engine/accept/acceptChanges';
import { acceptExit, type AcceptOutcome, undoExit, type UndoAcceptOutcome } from '@/word/engine/accept/outcome';
import { traceStep } from '@/word/engine/accept/trace';
import type { AcceptMode, AcceptResult, ActMode, UndoResult } from '@/word/engine/accept/types';
import { codeFor } from '@/word/engine/apply/outcome/codeFor';
import { ApplyTrace } from '@/word/engine/apply/outcome/trace';
import { diffOps } from '@/word/engine/apply/plan/ops';
import type { ApplyResult } from '@/word/engine/apply/types';
import { diffSide } from '@/word/engine/text/diffHtml';
import { squash } from '@/word/engine/text/normalize';
import { acceptRecordKey, type ClauseRecords, type EngineClause } from '@/word/engine/types';

import { INLINE } from './apply';
import { fitsOneWrite, MAX_BATCH_REQUESTS, tooLargeReason } from './docsApi';
import { classifyFailure, errorText, REVISION_RETRIES } from './errors';
import { isLocated, locateClause, ownSuggestionIds } from './locate';
import { type DocModel, type GParagraph, readModel, suggestionIdsIn } from './model/readModel';
import { showWithout, viewText } from './model/views';
import { editRequests, settleRequests, type Where, writeControl } from './requests/build';
import { mapOps } from './requests/mapOps';
import type { EngineArgs } from './types';

// Accept changes on a card (google-docs-add-on.settle-their-suggestion): the other side's
// suggestions in one clause accepted (or rejected) by their ids, and its Undo from a copy the
// caller keeps. Both answer the Word engine's accept codes and records (word/engine/accept), so
// the card reads them as it reads Word's.

/**
 * What Undo after Accept changes needs, made by the accept and handed back to the caller. The
 * Google host keeps it in memory only, gone when the sidebar closes
 * (q.google-docs-add-on-settle-their-suggestion-undo-copy). It holds the clause's words.
 */
export interface SettleCopy {
  clauseId: string;
  mode: ActMode;
  where: Where;
  /** The clause's first index, which an accept or a reject inside it never moves. */
  regionStart: number;
  /** The clause as it read before the act, every suggestion previewed accepted, one line a paragraph. */
  beforeAct: string;
  /** The clause with the suggestions acted on taken back out: as it read before the other side wrote. */
  original: string;
  /** The clause as the act left it; the undo refuses once it reads otherwise. */
  afterAct: string;
  count: number;
}

export interface SettleOutcome extends AcceptOutcome {
  /** Set when something was accepted or rejected: what its Undo needs. */
  copy?: SettleCopy;
}

const joined = (region: GParagraph[], text: (paragraph: GParagraph) => string) => region.map(text).join('\n');

/** The other side's suggestions that lie wholly inside the clause; any reaching past it are kept. */
function theirsIn(model: DocModel, region: GParagraph[], records: ClauseRecords) {
  const ours = ownSuggestionIds(records);
  const inside = suggestionIdsIn(region);
  const outside = suggestionIdsIn(model.paragraphs.filter((paragraph) => !region.includes(paragraph)));
  const ids = [...inside].filter((id) => !ours.has(id));
  return { acted: ids.filter((id) => !outside.has(id)), outsideKept: ids.filter((id) => outside.has(id)).length };
}

/** The paragraphs of one tab and segment from `start`, as many as `lines` has. */
function regionFrom(model: DocModel, where: Where, start: number, lines: number): GParagraph[] {
  const from = model.paragraphs.findIndex(
    (paragraph) => paragraph.tabId === where.tabId && paragraph.segmentId === where.segmentId && paragraph.start === start,
  );
  if (from < 0) return [];
  const region = model.paragraphs.slice(from, from + lines);
  return region.every((paragraph) => paragraph.tabId === where.tabId && paragraph.segmentId === where.segmentId) ? region : [];
}

const lineCount = (text: string) => text.split('\n').length;

/** A clause the locator refused, in the accept's own codes: the three Word's accept answers too. */
function preflightCodeOf(result: ApplyResult): 'not-found' | 'ambiguous' | 'low-match' {
  const code = codeFor(result);
  return code === 'ambiguous' || code === 'low-match' ? code : 'not-found';
}

async function runSettle(args: {
  docs: EngineArgs['docs'];
  clause: EngineClause;
  records: ClauseRecords;
  mode: ActMode;
  sourceText: string;
  trace: string[];
  /** How many revision clashes this accept has already read again after. */
  clashes?: number;
}): Promise<AcceptResult & { copy?: SettleCopy }> {
  const { docs, clause, records, mode, sourceText, trace } = args;
  const clashes = args.clashes ?? 0;
  const model = readModel(await docs.get(INLINE));
  const applyTrace = new ApplyTrace();
  const located = locateClause({
    model,
    clause: { ...clause, documentAtRun: undefined },
    records: {},
    inputs: { originalText: sourceText, updatedText: '' },
    trace: applyTrace,
  });
  if (!isLocated(located)) {
    traceStep(trace, 'locate', located.reason ?? located.status);
    return { status: 'skipped', code: preflightCodeOf(located), reason: located.reason ?? '' };
  }
  const { region } = located;
  const first = region[0];
  const where: Where = { tabId: first.tabId, ...(first.segmentId ? { segmentId: first.segmentId } : {}) };
  const { acted, outsideKept } = theirsIn(model, region, records);
  traceStep(trace, 'theirs', { acted: acted.length, outsideKept });
  if (!acted.length) {
    return { status: 'skipped', code: 'nothing', reason: 'no suggestion of the other side in this clause', outsideKept, paragraphIndex: first.index };
  }
  // one request per suggestion, in one batch the add-on caps: refused before it is sent
  if (!fitsOneWrite(acted)) {
    traceStep(trace, 'requests', 'TOO-LARGE');
    return { status: 'error', code: 'error', reason: tooLargeReason(acted.length) };
  }
  const actedSet = new Set(acted);
  const beforeAct = joined(region, (paragraph) => paragraph.current.text);
  const original = joined(region, (paragraph) => viewText(paragraph.units, showWithout(actedSet)).text);
  try {
    await docs.batchUpdate(settleRequests(acted, mode), writeControl(false, model.revisionId));
  } catch (error) {
    const failure = classifyFailure(error);
    traceStep(trace, 'write', failure);
    if (failure === 'read-only') return { status: 'error', code: 'read-only', reason: errorText(error) };
    // someone edited somewhere in the document between the read and the write, nothing taken:
    // read again (the clause is located and its suggestions found afresh) and write once more
    if (failure === 'revision-clash' && clashes < REVISION_RETRIES) {
      traceStep(trace, 'revision', 'retry');
      return runSettle({ ...args, clashes: clashes + 1 });
    }
    if (failure === 'revision-clash') {
      return { status: 'error', code: 'error', reason: `the document was being edited at the same moment: ${errorText(error)}` };
    }
    return { status: 'error', code: 'error', reason: errorText(error), changed: failure === 'unanswered' };
  }
  const after = readModel(await docs.get(INLINE));
  const left = suggestionIdsIn(after.paragraphs);
  const still = acted.filter((id) => left.has(id)).length;
  const afterLines = lineCount(mode === 'accept' ? beforeAct : original);
  const afterRegion = regionFrom(after, where, first.start, afterLines);
  const afterAct = joined(afterRegion, (paragraph) => paragraph.current.text);
  const expected = mode === 'accept' ? beforeAct : original;
  traceStep(trace, 'readBack', { still, reads: squash(afterAct) === squash(expected) });
  const copy: SettleCopy = { clauseId: clause.id, mode, where, regionStart: first.start, beforeAct, original, afterAct, count: acted.length - still };
  const base = { count: acted.length - still, total: acted.length, outsideKept, changed: true, paragraphIndex: first.index, copy };
  if (still) return { ...base, status: 'unsafe', code: 'partial', reason: `${String(still)} of the suggestions are still in the document` };
  if (squash(afterAct) !== squash(expected)) return { ...base, status: 'verification-failed', code: 'mismatch', reason: 'the clause does not read as expected' };
  return { ...base, status: 'verified', code: 'done' };
}

/**
 * Accepts (or rejects) the other side's suggestions in one clause, by their ids, and hands back
 * the copy its Undo needs. 'auto' follows the analysis, as Word's acceptChanges does. Never throws.
 */
export async function settleTheirs(args: EngineArgs & { clause: EngineClause; mode?: AcceptMode }): Promise<SettleOutcome> {
  const { clause, records, docs } = args;
  const rowId = String(clause.id || '');
  const trace: string[] = [];
  const mode = resolveActMode(args.mode ?? 'auto', clause.recommendation);
  const exit = (result: AcceptResult & { copy?: SettleCopy }): SettleOutcome => {
    const { copy, ...rest } = result;
    const outcome = acceptExit(rest, mode, { rowId, title: String(clause.title || ''), records, trace });
    return copy && result.changed ? { ...outcome, copy } : outcome;
  };
  traceStep(trace, 'row', rowId.slice(0, 60));
  traceStep(trace, 'mode', mode || 'none');
  if (!rowId) return exit({ status: 'skipped', code: 'no-row', reason: 'the button did not receive a row' });
  if (!mode) return exit({ status: 'skipped', code: 'wrong-row', reason: `row recommendation is "${clause.recommendation || 'none'}", not accept or reject` });
  const sourceText = diffSide(clause.diffHtml, 'original').trim() || String(clause.clauseText || '').trim();
  if (!sourceText) return exit({ status: 'skipped', code: 'no-text', reason: 'no clause text on the row' });
  try {
    return exit(await runSettle({ docs, clause, records, mode, sourceText, trace }));
  } catch (error) {
    return exit({ status: 'error', code: classifyFailure(error) === 'read-only' ? 'read-only' : 'error', reason: errorText(error) });
  }
}

/**
 * Puts the clause back as it read before Accept changes, from the copy the accept made: the words
 * the other side's suggestions changed written back as plain text, then their change suggested
 * again. The suggestions come back under the signed-in person's name, not the other side's, and
 * their words' formatting is not kept, so a restore answers 'restored-warn'. Never throws.
 */
export async function undoSettle(args: EngineArgs & { clause: EngineClause; copy: SettleCopy | undefined }): Promise<UndoAcceptOutcome> {
  const { clause, records, docs, copy } = args;
  const rowId = String(clause.id || '');
  const trace: string[] = [];
  const exit = (result: UndoResult) => undoExit(result, { rowId, records, trace }, () => undefined);
  traceStep(trace, 'row', rowId.slice(0, 60));
  if (!copy) {
    return exit(
      records[acceptRecordKey(rowId)]
        ? { status: 'skipped', code: 'no-record', reason: 'no copy of this clause in this sidebar' }
        : { status: 'skipped', code: 'nothing', reason: 'this row was not accepted with Accept changes' },
    );
  }
  try {
    return exit(await runUndoSettle(docs, copy, trace));
  } catch (error) {
    return exit({ status: 'error', code: classifyFailure(error) === 'read-only' ? 'read-only' : 'error', reason: errorText(error) });
  }
}

/**
 * One write that makes the clause read `target`, plain or as a suggestion; false when it cannot be
 * mapped. A revision clash (someone edited elsewhere between the read and the write) is read again
 * and written once more: the clause is checked against `from` again first.
 */
async function rewrite(docs: EngineArgs['docs'], copy: SettleCopy, from: string, target: string, suggest: boolean): Promise<boolean> {
  for (let clashes = 0; ; clashes += 1) {
    try {
      return await rewriteOnce(docs, copy, from, target, suggest);
    } catch (error) {
      if (classifyFailure(error) !== 'revision-clash' || clashes >= REVISION_RETRIES) throw error;
    }
  }
}

async function rewriteOnce(docs: EngineArgs['docs'], copy: SettleCopy, from: string, target: string, suggest: boolean): Promise<boolean> {
  const model = readModel(await docs.get(INLINE));
  const region = regionFrom(model, copy.where, copy.regionStart, lineCount(from));
  const before = joined(region, (paragraph) => paragraph.current.text);
  if (!region.length || squash(before) !== squash(from)) return false;
  const { ops } = diffOps({ before, after: target, originalText: '' });
  if (!ops.length) return true;
  const mapped = mapOps(ops, before, region);
  if (!mapped) return false;
  const requests = editRequests(mapped.edits, copy.where);
  // more than the add-on takes in one write: nothing sent
  if (!fitsOneWrite(requests)) return false;
  await docs.batchUpdate(requests, writeControl(suggest, model.revisionId));
  return true;
}

async function runUndoSettle(docs: EngineArgs['docs'], copy: SettleCopy, trace: string[]): Promise<UndoResult> {
  // the clause must still read as the accept left it: anything typed since would be written over
  const model = readModel(await docs.get(INLINE));
  const region = regionFrom(model, copy.where, copy.regionStart, lineCount(copy.afterAct));
  const now = joined(region, (paragraph) => paragraph.current.text);
  if (!region.length || squash(now) !== squash(copy.afterAct)) {
    traceStep(trace, 'still', 'CHANGED');
    return { status: 'skipped', code: 'changed', reason: 'the clause changed since Accept changes' };
  }
  // Undo is two writes: both are sized before the first, so the first never goes in alone because
  // the second is over the add-on's limit. An edit is an insert and a delete at most, unless a
  // delete is split around an image; rewriteOnce still checks the exact count before each write
  const steps = copy.mode === 'accept' ? [[copy.afterAct, copy.original], [copy.original, copy.beforeAct]] : [[copy.original, copy.beforeAct]];
  const largest = Math.max(...steps.map(([from, to]) => 2 * diffOps({ before: from, after: to, originalText: '' }).ops.length));
  if (largest > MAX_BATCH_REQUESTS) {
    traceStep(trace, 'requests', 'TOO-LARGE');
    return { status: 'error', code: 'failed', reason: tooLargeReason(largest) };
  }
  // an accept left their words as plain text: those go back to what the clause read before them
  if (copy.mode === 'accept' && !(await rewrite(docs, copy, copy.afterAct, copy.original, false))) {
    return { status: 'error', code: 'failed', reason: 'the clause could not be written back' };
  }
  traceStep(trace, 'base', 'written');
  // their change, suggested again over the words it changed
  if (!(await rewrite(docs, copy, copy.original, copy.beforeAct, true))) {
    return { status: 'error', code: 'stuck', reason: 'the words went back, the suggestion could not be made again' };
  }
  const after = readModel(await docs.get(INLINE));
  const back = regionFrom(after, copy.where, copy.regionStart, lineCount(copy.beforeAct));
  const reads = squash(joined(back, (paragraph) => paragraph.current.text)) === squash(copy.beforeAct);
  traceStep(trace, 'readBack', reads ? 'ok' : 'MISMATCH');
  if (!reads) return { status: 'unsafe', code: 'stuck', reason: 'the clause does not read as it did before Accept changes' };
  return {
    status: 'verified',
    code: 'restored-warn',
    reason: 'restored; the suggestions now carry the signed-in name and their formatting is not kept',
    count: copy.count,
  };
}
