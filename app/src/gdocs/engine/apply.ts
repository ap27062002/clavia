import { ApplyTrace, textHash } from '@/word/engine/apply/outcome/trace';
import { type ClauseInputs, resolveInputs, resolveMode, type ModeFlags } from '@/word/engine/apply/plan/inputs';
import { planEdits } from '@/word/engine/apply/run/planPhase';
import type { CommentOutcome } from '@/word/engine/apply/types';
import { isNullish, squash } from '@/word/engine/text/normalize';
import type { ApplyMode, EngineClause, EngineOutcome } from '@/word/engine/types';

import type { DocsTransport } from '../bridge/transport';
import { type BatchUpdateResponse, type DocsRequest, fitsOneWrite, tooLargeReason } from './docsApi';
import { classifyFailure, errorText, REVISION_RETRIES } from './errors';
import { GDOCS_FLAGS } from './flags';
import { isLocated, type LocatedClause, locateClause } from './locate';
import { suggestionHash } from './model/docText';
import { type DocModel, type GParagraph, paragraphsWithin, readModel } from './model/readModel';
import { buildGdocsOutcome, type GdocsApplyResult, type GdocsRunState } from './outcome';
import { commentRequest, editRequests, rangeAt, suggestRefusal, type Where, writeControl } from './requests/build';
import { mapOps, type MappedEdits } from './requests/mapOps';
import { makeRestore } from './restore';
import type { EngineArgs, GdocsApplyCode } from './types';

export interface ApplyClauseArgs extends EngineArgs {
  clause: EngineClause;
  mode: ApplyMode;
  /** The comment for a '+comment' mode; falls back to the clause rationale, then a default. */
  commentText?: string;
}

export const INLINE = { includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' } as const;

// [C-01] and the empty-proposal guard, as word/engine/apply/applyClause.ts refuses early (copied:
// it is not exported there, and is six lines)
function refuseEarly(clause: EngineClause, inputs: ClauseInputs): GdocsApplyResult | undefined {
  if (!clause.id) return { status: 'skipped', reason: 'no clause row -- the button did not receive a row' };
  if (isNullish(inputs.originalText)) return { status: 'skipped', reason: 'no original clause text' };
  if (!inputs.hasEdit && isNullish(inputs.rawUpdated)) return { status: 'skipped', reason: 'no updated clause text' };
  return undefined;
}

/** A Google refusal as the apply's result. `afterWrite`: the edit may already be in. */
function failed(error: unknown, afterWrite: boolean): GdocsApplyResult {
  const why = errorText(error);
  const failure = classifyFailure(error);
  if (failure === 'unanswered') return { status: 'unsafe', afterWrite: true, code: 'unconfirmed', reason: why };
  if (afterWrite) return { status: 'unsafe', afterWrite: true, code: 'partial', reason: why };
  // the document moved between the read and the write; the caller reads again and retries once
  if (failure === 'revision-clash') return { status: 'preflight-failed', code: 'edited-meanwhile', reason: why };
  if (failure === 'read-only') return { status: 'preflight-failed', code: 'read-only', reason: why };
  if (failure === 'suggest-not-allowed') return { status: 'preflight-failed', code: 'suggest-not-allowed', reason: why };
  if (failure === 'save-problem') return { status: 'error', code: 'save-problem', reason: why };
  return { status: 'error', reason: why };
}

interface Run {
  docs: DocsTransport;
  clause: EngineClause;
  inputs: ClauseInputs;
  mode: ModeFlags;
  state: GdocsRunState;
}

const whereOf = (paragraph: GParagraph): Where => ({
  tabId: paragraph.tabId,
  ...(paragraph.segmentId ? { segmentId: paragraph.segmentId } : {}),
});

/** The clause's words as one string per paragraph, as Undo's "as left" check keys them. */
const paragraphKeys = (region: GParagraph[]) => region.map((paragraph) => squash(paragraph.current.text));

function createdIds(reply: BatchUpdateResponse): string[] {
  return (reply.suggestionResponses ?? []).flatMap((response) => response.createdSuggestionIds ?? []);
}

/** STEP 11b: the comment, anchored to the clause as it reads now; its own batch, never a suggestion. */
async function addComment(
  run: Run,
  model: DocModel,
  clauseRegion: GParagraph[],
): Promise<{ outcome: CommentOutcome; id?: string; clash?: boolean }> {
  // an added clause's comment goes on what was added, never on the paragraph it follows (NEW 1)
  const region = run.clause.addsAfter && clauseRegion.length > 1 ? clauseRegion.slice(1) : clauseRegion;
  const first = region[0];
  const last = region[region.length - 1];
  const end = Math.max(first.start + 1, last.mark.at);
  try {
    const reply = await run.docs.batchUpdate(
      [commentRequest(whereOf(first), first.start, end, run.mode.commentText)],
      writeControl(false, model.revisionId),
    );
    const id = reply.replies?.[0]?.insertComment?.commentThread?.commentId;
    run.state.trace.add('comment', id ? 'added' : 'no-id');
    return id ? { outcome: true, id } : { outcome: false };
  } catch (error) {
    const failure = classifyFailure(error);
    run.state.trace.add('comment', failure);
    return { outcome: failure === 'read-only' ? 'blocked' : false, ...(failure === 'revision-clash' ? { clash: true } : {}) };
  }
}

/** Nothing to write: the wording already matches. A comment only when there is a revision to explain. */
async function finishWithoutEdits(run: Run, model: DocModel, located: LocatedClause): Promise<GdocsApplyResult> {
  const paragraphIndex = located.region[0].index;
  const proposalDiffers =
    Boolean(run.inputs.updatedText) && squash(run.inputs.updatedText) !== squash(run.inputs.originalText);
  if (!run.mode.wantComment || !proposalDiffers) {
    return { status: 'skipped', paragraphIndex, reason: 'no change -- the document already reads as proposed' };
  }
  const comment = await addComment(run, model, located.region);
  // the comment is the whole write here: a revision clash is retried as an edit's would be
  if (comment.clash) return { status: 'preflight-failed', code: 'edited-meanwhile', reason: 'the document moved before the comment was added' };
  run.state.comment = comment.outcome;
  if (comment.outcome !== true) {
    return { status: 'skipped', paragraphIndex, reason: `no change -- comment ${String(comment.outcome)}` };
  }
  return {
    status: 'verified',
    code: 'comment-only',
    paragraphIndex,
    tracked: run.mode.track,
    reason: 'wording already matched; comment added',
    details: { host: 'gdocs', ...whereOf(located.region[0]), commentIds: [comment.id as string], regionStart: located.region[0].start },
  };
}

interface Written {
  located: LocatedClause;
  mapped: MappedEdits;
  expectedAfter: string;
  ids: string[];
}

/** STEP 12: read the clause back and check it reads as planned; then the comment, if asked. */
async function verifyAndComment(run: Run, written: Written): Promise<GdocsApplyResult> {
  const { located, mapped, expectedAfter, ids } = written;
  const first = located.region[0];
  const last = located.region[located.region.length - 1];
  const where = whereOf(first);
  const shift = mapped.inserted - (run.mode.track ? 0 : mapped.deleted);
  const base: GdocsApplyResult = {
    status: 'applied',
    afterWrite: true,
    paragraphIndex: first.index,
    srcHash: textHash(run.inputs.originalText),
    tracked: run.mode.track,
  };
  let model: DocModel;
  try {
    model = readModel(await run.docs.get(INLINE));
  } catch (error) {
    // the batch went in; only the read-back failed
    return { ...base, status: 'unsafe', code: 'unconfirmed', reason: errorText(error), details: { host: 'gdocs', ...where, suggestionIds: ids, regionStart: first.start } };
  }
  const region = paragraphsWithin(model, where, first.start, last.end + shift);
  const reads = squash(region.map((paragraph) => paragraph.current.text).join('\n'));
  const verified = region.length > 0 && reads === squash(expectedAfter);
  run.state.trace.add('verify', verified ? 'ok' : `MISMATCH:${String(region.length)}`);
  const restore =
    (run.mode.track ? GDOCS_FLAGS.undoAcceptedApply : GDOCS_FLAGS.undoUntracked)
      ? makeRestore({ region: located.region, inserted: mapped.inserted, deleted: mapped.deleted, expectedAfter })
      : undefined;
  const details = {
    host: 'gdocs' as const,
    ...where,
    suggestionIds: ids,
    suggestionHashes: Object.fromEntries(ids.map((id) => [id, suggestionHash(model.paragraphs, id)])),
    commentIds: [] as string[],
    regionStart: first.start,
    ...(restore ? { restore } : {}),
  };
  if (run.mode.wantComment && region.length) {
    const comment = await addComment(run, model, region);
    run.state.comment = comment.outcome;
    if (comment.id) details.commentIds.push(comment.id);
  }
  return {
    ...base,
    status: verified ? 'verified' : 'verification-failed',
    afterWrite: undefined,
    afterKeys: paragraphKeys(region),
    details,
  };
}

/**
 * An added section's first paragraph takes the style of the heading the pane named (headingFrom),
 * as Word's add does: a new paragraph split off the one before takes that one's style otherwise.
 */
function headingStyle(clause: EngineClause, model: DocModel, mapped: MappedEdits): DocsRequest[] {
  const heading = clause.addsAfter && clause.headingFrom !== undefined ? model.paragraphs[clause.headingFrom] : undefined;
  const edit = mapped.edits[0];
  if (!heading?.styleType || !edit || mapped.edits.length !== 1) return [];
  const firstLine = edit.text.slice(1).split('\n')[0];
  if (!firstLine) return [];
  const start = edit.insertAt + 1;
  return [
    {
      updateParagraphStyle: {
        range: rangeAt(whereOf(heading), start, start + firstLine.length),
        paragraphStyle: { namedStyleType: heading.styleType },
        fields: 'namedStyleType',
      },
    },
  ];
}

async function writeClause(run: Run, model: DocModel, located: LocatedClause): Promise<GdocsApplyResult> {
  const { trace } = run.state;
  const edits = planEdits({ lines: located.lines, span: located.span, originalText: run.inputs.originalText, trace });
  if (!edits.ops.length) return finishWithoutEdits(run, model, located);
  const mapped = mapOps(edits.ops, located.span.before, located.region);
  if (!mapped) {
    return {
      status: 'preflight-failed',
      code: 'unmatched-part',
      reason: `Part of this clause could not be matched to the document's indexes (paragraph ${String(located.region[0].index + 1)}); refusing rather than retyping it.`,
    };
  }
  const where = whereOf(located.region[0]);
  // [B2.10b] an add writes only its new paragraphs: a plan that changes the paragraph it follows
  // read that paragraph differently, and would write the other side's struck words back in
  if (run.clause.addsAfter && !mapped.edits.every((edit) => !edit.deletes.length && edit.text.startsWith('\n'))) {
    trace.add('addsAfter', 'REFUSED');
    return {
      status: 'preflight-failed',
      reason: 'The paragraph this clause goes after reads differently now, so nothing was written. Run the playbook again.',
    };
  }
  const requests = [...editRequests(mapped.edits, where), ...headingStyle(run.clause, model, mapped)];
  run.state.edits = mapped.edits.map((edit) => (edit.deletes.length ? (edit.text ? 'r' : 'd') : 'i')).join('');
  trace.add('edits', run.state.edits);
  if (run.mode.track) {
    const refusal = suggestRefusal(requests, located.region[0].place);
    if (refusal) {
      trace.add('suggest', 'REFUSED');
      return { status: 'preflight-failed', code: 'suggest-not-allowed', paragraphIndex: located.region[0].index, reason: refusal };
    }
  }
  // the add-on refuses a batch this large; refused here, so the card says why, not "something went
  // wrong". Never split into two batches: the clause would be half written if the second failed
  if (!fitsOneWrite(requests)) {
    trace.add('requests', `TOO-MANY:${String(requests.length)}`);
    return { status: 'preflight-failed', code: 'too-large', paragraphIndex: located.region[0].index, reason: tooLargeReason(requests.length) };
  }
  let reply: BatchUpdateResponse;
  try {
    reply = await run.docs.batchUpdate(requests, writeControl(run.mode.track, model.revisionId));
  } catch (error) {
    trace.add('write', classifyFailure(error));
    return failed(error, false);
  }
  const ids = run.mode.track ? createdIds(reply) : [];
  trace.add('suggestions', ids.length);
  return verifyAndComment(run, { located, mapped, expectedAfter: edits.expectedAfter, ids });
}

/**
 * Writes the clause's proposed wording into the open Google Doc as the smallest word-level edits:
 * as a suggestion (writeMode SUGGEST), as a plain edit, or either with an anchored comment. Then
 * reads it back. Refuses, writing nothing, when the clause changed since the run, when it is not
 * found, and where a suggestion is not written. A write Google's requiredRevisionId refuses is read
 * and tried again once; a second refusal answers 'edited-meanwhile'. Never throws: every exit is an outcome and the clause's record.
 */
export async function applyClause({ clause, records, mode, commentText, docs }: ApplyClauseArgs): Promise<EngineOutcome & { code: GdocsApplyCode }> {
  const trace = new ApplyTrace();
  const flags = resolveMode(mode, commentText, clause.rationale);
  const state: GdocsRunState = { trace, commentText: flags.commentText };
  const finish = (result: GdocsApplyResult) => buildGdocsOutcome({ clause, records, result, state });
  trace.add('clause', clause.id.slice(0, 60));
  trace.add('mode', `${flags.track ? 'suggest' : 'edit'}${flags.wantComment ? '+comment' : ''}`);
  const inputs = resolveInputs(clause);
  const refused = refuseEarly(clause, inputs);
  if (refused) return finish(refused);
  const run: Run = { docs, clause, inputs, mode: flags, state };
  try {
    // [LB-607] a comment on a clause whose last apply went in: found by the wording put in, and
    // only the comment is added. Not found that way, it goes the usual way
    if (flags.wantComment && records[clause.id]?.level === 'success' && inputs.updatedText) {
      trace.add('commentOnApplied', 'yes');
      const onApplied = await commentOnApplied(run, records);
      if (onApplied?.status === 'verified') return finish(onApplied);
    }
    return finish(await runRetryingClash(run, records));
  } catch (error) {
    return finish({ status: 'error', reason: errorText(error) });
  }
}

async function commentOnApplied(run: Run, records: ApplyClauseArgs['records']): Promise<GdocsApplyResult | undefined> {
  const model = readModel(await run.docs.get(INLINE));
  const inputs = { originalText: run.inputs.updatedText, updatedText: run.inputs.updatedText };
  // its own apply changed the clause: the run's copy of the document no longer reads as it
  const clause = { ...run.clause, documentAtRun: undefined };
  const located = locateClause({ model, clause, records, inputs, trace: run.state.trace });
  if (!isLocated(located)) return undefined;
  const comment = await addComment(run, model, located.region);
  run.state.comment = comment.outcome;
  if (comment.outcome !== true) return undefined;
  return {
    status: 'verified',
    code: 'comment-only',
    paragraphIndex: located.region[0].index,
    tracked: run.mode.track,
    reason: 'comment on the applied clause added',
    details: { host: 'gdocs', ...whereOf(located.region[0]), commentIds: [comment.id as string], regionStart: located.region[0].start },
  };
}

/**
 * A revision clash means someone edited somewhere in the document between the read and the write,
 * not that the clause changed: read again (the locator re-checks the clause, and still refuses
 * 'changed-since' when it moved) and write again, once. A second clash is 'edited-meanwhile'.
 */
async function runRetryingClash(run: Run, records: ApplyClauseArgs['records']): Promise<GdocsApplyResult> {
  let result = await runWithRecords(run, records);
  for (let retry = 0; retry < REVISION_RETRIES && result.code === 'edited-meanwhile'; retry += 1) {
    run.state.trace.add('revision', 'retry');
    result = await runWithRecords(run, records);
  }
  return result;
}

// the records reach the locator, which reads this pane's own suggestions out of "changed since"
async function runWithRecords(run: Run, records: ApplyClauseArgs['records']): Promise<GdocsApplyResult> {
  const { trace } = run.state;
  let model: DocModel;
  try {
    model = readModel(await run.docs.get(INLINE));
  } catch (error) {
    return failed(error, false);
  }
  trace.add('read', { paragraphs: model.paragraphs.length });
  const located = locateClause({ model, clause: run.clause, records, inputs: run.inputs, trace });
  if (!isLocated(located)) return located as GdocsApplyResult;
  return writeClause(run, model, located);
}
