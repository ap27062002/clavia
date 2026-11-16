/// <reference types="office-js" />
import { cleanReviewed } from '../apply/word/readDocument';
import { paragraphKeys } from '../apply/word/verify';
import { isApiSupported } from '../office';
import type { ClauseRecord } from '../types';
import { readApplyTrace } from './applyTrace';
import { collectOurs } from './collect';
import { removeOurComments } from './comments';
import { locateClause } from './locateClause';
import {
  hasPendingChanges,
  probeAuthor,
  probeSessionStart,
  readTrackMode,
  restoreTrackMode,
} from './probes';
import { readBackNeedsReview } from './readBack';
import { readClauseChanges } from './readChanges';
import { rejectOurs } from './reject';
import { needsPriorReview, settleUndo } from './settle';
import type { Trace } from './trace';
import { debugLog, traceStep } from './trace';
import type { UndoResult, UndoTexts } from './types';

export interface RunUndoArgs {
  texts: UndoTexts;
  title: string;
  record: ClauseRecord | undefined;
  commentKeys: string[];
  /** where the apply started, when the pane knows it (LB-895, LB-896) */
  place?: number;
}

/** STEP 5-10, inside one Word batch context. */
export async function runUndo(
  context: Word.RequestContext,
  args: RunUndoArgs,
  trace: Trace,
): Promise<UndoResult> {
  const { texts, title, record } = args;
  const userTrackMode = await readTrackMode(context);
  const canReview = isApiSupported('1.4');
  const canListChanges = isApiSupported('1.6');
  traceStep(trace, 'api', { review: canReview, changes: canListChanges });
  // [LB-618] the probes switch Track Changes on: without the reader's setting it could not be put back
  if (userTrackMode === null && canReview) {
    return {
      status: 'error',
      reason: 'Word did not report the Track Changes setting, so nothing was undone',
    };
  }
  if (!canListChanges) {
    return {
      status: 'error',
      reason:
        'This Word version cannot enumerate tracked changes (WordApi 1.6 missing); reject them manually.',
    };
  }
  const located = await locateClause({ context, texts, title, canReview, trace, place: args.place });
  if (!Array.isArray(located)) return located;
  const paragraphs = located;
  if (canReview && (await changedSinceApply(context, record))) {
    traceStep(trace, 'changedSinceApply', 'REFUSED');
    return { status: 'changed-since', reason: 'the applied words changed since the apply' };
  }

  const hasPending = await hasPendingChanges(context, paragraphs);
  traceStep(trace, 'pending', hasPending ? 'yes' : 'none');
  const me = await probeAuthor(context, paragraphs[0], hasPending, trace);
  const sessionStart = await probeSessionStart(context, paragraphs[0], hasPending, trace);
  await restoreTrackMode(context, userTrackMode);

  const { proxies, changes, hasDate, comments } = await readClauseChanges(
    context,
    paragraphs,
    canReview,
  );
  const applyTrace = readApplyTrace(record);
  // an untracked apply left no redlines: every pending change in this clause is somebody's own
  if (applyTrace.untracked) traceStep(trace, 'applyMode', 'untracked');
  const collected = applyTrace.untracked
    ? { ours: [], formatOurs: [], runWindow: null }
    : collectOurs({ changes, texts, me, sessionStart }, hasDate, trace);
  traceStep(trace, 'ours', collected.ours.length);

  let rejected = 0;
  if (collected.ours.length) {
    const pass = await rejectOurs({ context, paragraphs, proxies, collected }, me, hasDate, trace);
    rejected = pass.rejected;
    if (pass.stopped) {
      debugLog('reject stopped:', pass.stopped);
      return {
        status: 'unsafe',
        reason: `Word rejected the undo: ${pass.stopped}`,
        rejected,
        removed: 0,
      };
    }
  }
  const removed = await removeOurComments({ context, comments, keys: args.commentKeys, me }, trace);

  const settleArgs = { applyTrace, oursFound: collected.ours.length, rejected, removed };
  if (applyTrace.editsWritten > collected.ours.length) {
    traceStep(trace, 'untraceable', {
      editsWritten: applyTrace.editsWritten,
      found: collected.ours.length,
    });
  }
  if (applyTrace.acceptedGone) traceStep(trace, 'acceptedGone', applyTrace.acceptedGone);
  if (applyTrace.priorUnclean) traceStep(trace, 'priorApply', applyTrace.priorStatus);
  const settled = settleUndo(settleArgs);
  if (settled) return settled;
  const priorReview = needsPriorReview(settleArgs);
  const review = canReview
    ? await readBackNeedsReview({ context, paragraphs, texts, priorReview }, trace)
    : priorReview;
  return { status: 'reverted', rejected, removed, review, acceptedGone: applyTrace.acceptedGone };
}

/**
 * [B1.11] The applied words changed after the apply (typed in, or the tracked change accepted or
 * rejected by hand): a paragraph the apply left is no longer anywhere in the document, so Undo
 * would write over someone's edit (legal-document.undo-suggestion.r.a-changed-clause-is-not-undone).
 * Every paragraph is read, not only the clause's region, so a region found narrower never refuses.
 * An apply from before B1.11 has no keys, and is undone as before.
 */
async function changedSinceApply(
  context: Word.RequestContext,
  record: ClauseRecord | undefined,
): Promise<boolean> {
  const keys = record?.afterKeys;
  if (!Array.isArray(keys) || !keys.length) return false;
  const all = context.document.body.paragraphs;
  all.load('items');
  await context.sync();
  const texts = all.items.map((paragraph) => paragraph.getReviewedText('Current'));
  await context.sync();
  const now = new Set(paragraphKeys(texts.map((text) => cleanReviewed(text.value))));
  return keys.some((key) => typeof key === 'string' && !now.has(key));
}
