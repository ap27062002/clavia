import { traceStep, type Trace } from '@/word/engine/undo/trace';
import { clearsRecord, type UndoCode } from '@/word/engine/undo/messages';
import { squash } from '@/word/engine/text/normalize';
import type { ClauseRecord, ClauseRecords, EngineClause } from '@/word/engine/types';

import { INLINE } from './apply';
import { fitsOneWrite, tooLargeReason } from './docsApi';
import { classifyFailure, errorText, REVISION_RETRIES } from './errors';
import { GDOCS_FLAGS } from './flags';
import { suggestionHash } from './model/docText';
import { type DocModel, readModel, suggestionIdsIn } from './model/readModel';
import { gdocsDetails } from './outcome';
import { restoreRequests, undoOwnRequests, type Where, writeControl } from './requests/build';
import { holdsSuggestions, wordsHash, wordsIn } from './restore';
import {
  type EngineArgs,
  GDOCS_UNDO_LEVELS,
  type GdocsApplyDetails,
  type GdocsUndoCode,
  type TracedOutcome,
} from './types';

export interface UndoArgs extends EngineArgs {
  clause: EngineClause;
  /**
   * Only with GDOCS_FLAGS.undoAcceptedApply, for an apply someone accepted: write the old words
   * back as a new suggestion or as a plain edit. No default: the PM chooses
   * (q.google-docs-add-on-undo-suggestion-after-an-accept); unset, the undo answers 'accepted'.
   */
  restoreAs?: 'suggestion' | 'edit';
}

export interface GdocsUndoOutcome extends TracedOutcome<GdocsUndoCode> {
  /** How many of the apply's suggestions were deleted, and how many comments. */
  rejected: number;
  removed: number;
  warn?: UndoWarn;
}

interface UndoResult {
  code: GdocsUndoCode;
  reason: string;
  rejected?: number;
  removed?: number;
  /** A `reverted` the engine could not read back: shown as a warning, the record still cleared. */
  warn?: UndoWarn;
}

/** Why a finished undo is shown as a warning: 'unconfirmed', the read-back after the delete failed. */
export type UndoWarn = 'unconfirmed';

// with the comments read too, so a comment someone already resolved and deleted is not deleted twice
const WITH_COMMENTS = { ...INLINE, commentsViewMode: 'COMMENTS_VIEW_MODE_INCLUDED' } as const;

function failedUndo(error: unknown): UndoResult {
  const failure = classifyFailure(error);
  // the document moved between the read and the write, nothing deleted: read again and retry once
  if (failure === 'revision-clash') return { code: 'edited-meanwhile', reason: errorText(error) };
  if (failure === 'read-only') return { code: 'read-only', reason: errorText(error) };
  // never answered: some suggestions may be gone already, so the row stays applied
  if (failure === 'unanswered') return { code: 'unsafe', reason: errorText(error) };
  return { code: 'error', reason: errorText(error) };
}

async function readDocument(docs: EngineArgs['docs']): Promise<DocModel> {
  try {
    return readModel(await docs.get(WITH_COMMENTS));
  } catch {
    // comments are not confirmed to come with an inline read (the spike's check 3): read without
    return readModel(await docs.get(INLINE));
  }
}

/** The hash a suggestion id with no words in the document has. */
const EMPTY_SUGGESTION = suggestionHash([], '');

const whereOf = (details: Partial<GdocsApplyDetails>): Where => ({
  tabId: details.tabId ?? '',
  ...(details.segmentId ? { segmentId: details.segmentId } : {}),
});

/** Whether the words the apply left are still in the document as plain text: someone accepted them. */
function readsAsApplied(model: DocModel, record: ClauseRecord): boolean {
  const keys = Array.isArray(record.textKeys) ? record.textKeys.map(String).filter(Boolean) : [];
  if (!keys.length) return false;
  const now = model.paragraphs.map((paragraph) => squash(paragraph.current.text));
  return now.some((_text, at) => keys.every((key, offset) => now[at + offset] === key));
}

/** An apply without tracking, or an accepted one, put back from the saved copy (flagged). */
async function restoreFromCopy(args: {
  docs: EngineArgs['docs'];
  model: DocModel;
  details: Partial<GdocsApplyDetails>;
  trace: Trace;
  suggest: boolean;
}): Promise<UndoResult> {
  const { docs, model, details, trace, suggest } = args;
  const restore = details.restore;
  const comments = (details.commentIds ?? []).filter((id) => !model.commentIds || model.commentIds.has(id));
  if (!restore) return { code: 'untracked', reason: 'no copy of the clause was kept' };
  const where = whereOf(details);
  const words = wordsIn(model, where, restore.start, restore.end);
  // [B1.11] the clause reads otherwise now, or holds someone's suggestion: writing the copy back would undo it
  if (wordsHash(words) !== restore.afterHash || holdsSuggestions(model, where, restore.start, restore.end)) {
    traceStep(trace, 'restore', 'CHANGED');
    return { code: 'changed-since', reason: 'the clause no longer reads as the apply left it' };
  }
  try {
    const rewrite = restoreRequests(where, restore, restore.runs, suggest);
    const removals = comments.flatMap((id) => undoOwnRequests([], id));
    // the add-on refuses a batch over its limit: refused here, before the first write, so the
    // words are never put back without their comments' removal or the other way round
    if (suggest ? !fitsOneWrite(rewrite, removals) : !fitsOneWrite([...rewrite, ...removals])) {
      traceStep(trace, 'restore', 'TOO-LARGE');
      return { code: 'error', reason: tooLargeReason(rewrite.length + removals.length) };
    }
    if (suggest) {
      // a comment is never part of a suggest-mode batch: the words first, the comments after
      await docs.batchUpdate(rewrite, writeControl(true, model.revisionId));
      if (removals.length) await docs.batchUpdate(removals);
    } else await docs.batchUpdate([...rewrite, ...removals], writeControl(false, model.revisionId));
  } catch (error) {
    return failedUndo(error);
  }
  traceStep(trace, 'restore', 'written');
  return { code: 'reverted', reason: 'the saved words were written back', removed: comments.length };
}

async function undoTracked(args: {
  docs: EngineArgs['docs'];
  model: DocModel;
  record: ClauseRecord;
  details: Partial<GdocsApplyDetails>;
  trace: Trace;
  restoreAs: UndoArgs['restoreAs'];
}): Promise<UndoResult> {
  const { docs, model, record, details, trace, restoreAs } = args;
  const inDoc = suggestionIdsIn(model.paragraphs);
  const ours = (details.suggestionIds ?? []).filter((id) => inDoc.has(id));
  const comments = (details.commentIds ?? []).filter((id) => !model.commentIds || model.commentIds.has(id));
  traceStep(trace, 'found', { suggestions: `${String(ours.length)}/${String(details.suggestionIds?.length ?? 0)}`, comments: comments.length });
  // [B1.11] someone wrote inside this pane's suggestion since: deleting it would take their words too
  const touched = ours.filter((id) => details.suggestionHashes?.[id] && suggestionHash(model.paragraphs, id) !== details.suggestionHashes[id]);
  if (touched.length) {
    traceStep(trace, 'changed', touched.length);
    return { code: 'changed-since', reason: 'the suggestion was edited since the apply' };
  }
  const kept = details.suggestionIds ?? [];
  // the ids the apply's own read-back saw (a style-only id has no words, so its hash is the empty one)
  const seen = kept.filter((id) => details.suggestionHashes?.[id] !== EMPTY_SUGGESTION);
  const gone = seen.filter((id) => !inDoc.has(id));
  if (ours.length && gone.length && readsAsApplied(model, record)) {
    // some of the apply's suggestions were accepted: deleting the rest would leave half the clause
    // new and half old, so nothing is written, the record stays, and it never reads as reverted
    traceStep(trace, 'partlyAccepted', `${String(gone.length)}/${String(seen.length)}`);
    return { code: 'accepted', reason: 'part of the suggestion was accepted in the document' };
  }
  if (!ours.length && kept.length > 0 && readsAsApplied(model, record)) {
    // q.google-docs-add-on-undo-suggestion-after-an-accept: off, the record stays and nothing is written
    if (!GDOCS_FLAGS.undoAcceptedApply || !restoreAs) return { code: 'accepted', reason: 'the suggestion was accepted in the document' };
    return restoreFromCopy({ docs, model, details, trace, suggest: restoreAs === 'suggestion' });
  }
  if (!ours.length && !comments.length) {
    return { code: 'nothing', reason: 'none of the apply’s suggestions or comments are in the document' };
  }
  // the add-on refuses a batch over its limit: refused before any write, so an undo never deletes
  // some of the apply's suggestions or comments and leaves the rest (the row stays applied)
  if (!fitsOneWrite(ours, comments)) {
    traceStep(trace, 'requests', 'TOO-LARGE');
    return { code: 'error', reason: tooLargeReason(Math.max(ours.length, comments.length)) };
  }
  if (!ours.length) {
    // only comments are left: their delete is the whole undo, so its failure is the undo's
    try {
      await docs.batchUpdate(comments.flatMap((id) => undoOwnRequests([], id)));
    } catch (error) {
      return failedUndo(error);
    }
    // the apply wrote no suggestion (the wording already matched, a comment only): the comment was
    // all of it, so nothing of ours is left and the row clears, as Word's settle answers 'reverted'
    // when the apply wrote no edits (word/engine/undo/settle.ts)
    if (!kept.length) return { code: 'reverted', reason: 'the apply’s comment was removed; it wrote no suggestion', removed: comments.length };
    return { code: 'comment-only', reason: 'only the comment was left to remove', removed: comments.length };
  }
  // the suggestions in one batch, every id at once: either all go or none do
  try {
    await docs.batchUpdate(undoOwnRequests(ours, undefined), writeControl(false, model.revisionId));
  } catch (error) {
    return failedUndo(error);
  }
  // the comments after, best effort: one someone already deleted must not fail the undo
  const removed = await removeComments(docs, comments, trace);
  let left: Set<string>;
  try {
    left = suggestionIdsIn(readModel(await docs.get(INLINE)).paragraphs);
  } catch {
    // the delete batch was answered, and a batch is all or nothing: the suggestions are gone, unread
    traceStep(trace, 'readBack', 'failed');
    return { code: 'reverted', warn: 'unconfirmed', reason: 'the apply’s suggestions were deleted; reading the document back failed', rejected: ours.length, removed };
  }
  const still = ours.filter((id) => left.has(id));
  traceStep(trace, 'readBack', { left: still.length });
  if (still.length) return { code: 'unsafe', reason: 'some suggestions are still in the document', rejected: ours.length - still.length, removed };
  return { code: 'reverted', reason: 'the apply’s suggestions were deleted', rejected: ours.length, removed };
}

/** Deletes the apply's comments in a batch of their own, best effort; how many went. */
async function removeComments(docs: EngineArgs['docs'], comments: string[], trace: Trace): Promise<number> {
  if (!comments.length) return 0;
  try {
    await docs.batchUpdate(comments.flatMap((id) => undoOwnRequests([], id)));
    return comments.length;
  } catch {
    traceStep(trace, 'comments', 'not removed');
    return 0;
  }
}

function toOutcome(result: UndoResult, records: ClauseRecords, clauseId: string, trace: Trace): GdocsUndoOutcome {
  const { code } = result;
  // the Word rule, read once: only an undo that left nothing to take back clears the row
  const clears = code !== 'accepted' && code !== 'read-only' && clearsRecord(code as UndoCode);
  return {
    code,
    level: result.warn ? 'warning' : GDOCS_UNDO_LEVELS[code],
    ...(result.warn ? { warn: result.warn } : {}),
    records: clears ? Object.fromEntries(Object.entries(records).filter(([key]) => key !== clauseId)) : records,
    rejected: result.rejected ?? 0,
    removed: result.removed ?? 0,
    reason: result.reason,
    diag: trace.join(' | '),
  };
}

/**
 * Takes this pane's own apply back out of the Google Doc: its suggestions deleted and its comment
 * deleted, by the ids the apply kept. Refuses when someone wrote inside those suggestions since.
 * A write requiredRevisionId refuses is read and tried again once; a second refusal answers
 * 'edited-meanwhile'. Never throws.
 */
export async function undoApply({ clause, records, docs, restoreAs }: UndoArgs): Promise<GdocsUndoOutcome> {
  const trace: Trace = [];
  traceStep(trace, 'clause', String(clause.id || '').slice(0, 60));
  const finish = (result: UndoResult) => toOutcome(result, records, clause.id, trace);
  const record = records[clause.id];
  if (!record) return finish({ code: 'nothing', reason: 'this clause is not recorded as applied, so there is nothing to undo' });
  const details = gdocsDetails(record);
  if (details.host !== 'gdocs') return finish({ code: 'nothing', reason: 'this record is not a Google Docs apply' });
  if (record.tracked === false && !GDOCS_FLAGS.undoUntracked) {
    // the Word pane offers no Undo here (q.google-docs-add-on-undo-suggestion-same-as-word)
    return finish({ code: 'untracked', reason: 'applied without tracking: nothing marks the change' });
  }
  const attempt = async (): Promise<UndoResult> => {
    try {
      const model = await readDocument(docs);
      if (record.tracked === false) return await restoreFromCopy({ docs, model, details, trace, suggest: false });
      return await undoTracked({ docs, model, record, details, trace, restoreAs });
    } catch (error) {
      return failedUndo(error);
    }
  };
  // a revision clash says someone edited somewhere in the document, not in this clause: read again
  // (the checks above still refuse 'changed-since' when the apply's words moved) and write once more
  let result = await attempt();
  for (let retry = 0; retry < REVISION_RETRIES && result.code === 'edited-meanwhile'; retry += 1) {
    traceStep(trace, 'revision', 'retry');
    result = await attempt();
  }
  return finish(result);
}
