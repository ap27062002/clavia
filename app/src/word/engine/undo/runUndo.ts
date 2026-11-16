/// <reference types="office-js" />
import { cleanReviewed } from '../apply/word/readDocument';
import { paragraphKeys } from '../apply/word/verify';
import { isApiSupported } from '../office';
import { invisible, squash } from '../text/normalize';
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
import { debugLog, errorText, traceStep } from './trace';
import type { UndoResult, UndoTexts } from './types';

export interface RunUndoArgs {
  texts: UndoTexts;
  title: string;
  record: ClauseRecord | undefined;
  commentKeys: string[];
  /** For an add (LB-632): the first line it added, to know its paragraph after the reject (NEW 4). */
  addedFirstLine?: string;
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

  const { proxies, paragraphOf, changes, hasDate, comments } = await readClauseChanges(
    context,
    paragraphs,
    canReview,
  );
  const applyTrace = readApplyTrace(record);
  // an untracked apply left no redlines: every pending change in this clause is somebody's own
  if (applyTrace.untracked) traceStep(trace, 'applyMode', 'untracked');
  const collected = applyTrace.untracked
    ? { ours: [], formatOurs: [], runWindow: null, bareMarks: [] }
    : collectOurs({ changes, texts, me, sessionStart }, hasDate, trace);
  traceStep(trace, 'ours', collected.ours.length);

  // the paragraph after an add's anchor, as it reads before the reject: its own added one, or not
  const nextBefore = args.addedFirstLine ? await nextText(context, paragraphs[0]) : undefined;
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
  rejected += await rejectBareMarks(context, { paragraphs, proxies, paragraphOf, bare: collected.bareMarks }, trace);
  if (args.addedFirstLine && nextBefore !== undefined && sameLine(nextBefore, args.addedFirstLine)) {
    await removeEmptyLeftover(context, paragraphs[0], userTrackMode, trace);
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
  const keys = record?.textKeys;
  if (!Array.isArray(keys) || !keys.length) return false;
  const all = context.document.body.paragraphs;
  all.load('items');
  await context.sync();
  const texts = all.items.map((paragraph) => paragraph.getReviewedText('Current'));
  await context.sync();
  const now = new Set(paragraphKeys(texts.map((text) => cleanReviewed(text.value))));
  return keys.some((key) => typeof key === 'string' && !now.has(key));
}

const lineKey = (text: string) => squash(invisible(text));
const sameLine = (a: string, b: string) => lineKey(a) === lineKey(b);

/** The text of the paragraph after this one, or undefined at the end of the document. */
async function nextText(context: Word.RequestContext, paragraph: Word.Paragraph): Promise<string | undefined> {
  try {
    const next = paragraph.getNextOrNullObject();
    next.load('text');
    await context.sync();
    return next.isNullObject ? undefined : String(next.text ?? '');
  } catch {
    return undefined;
  }
}

/**
 * [NEW 3] A bare paragraph mark of mine joins its paragraph to the next one when rejected: only
 * where the next paragraph is left empty by the reject (the added paragraph's text is gone and its
 * paragraph stayed) is that the add's own break. Where the next paragraph still holds words (another
 * clause added after it, or the document going on), the break stays: the mark is accepted, so no
 * tracked change of this undo is left and nothing is glued together. At the document's end, with
 * nothing after it, it is rejected.
 */
async function rejectBareMarks(
  context: Word.RequestContext,
  args: { paragraphs: Word.Paragraph[]; proxies: Word.TrackedChange[]; paragraphOf: number[]; bare: number[] },
  trace: Trace,
): Promise<number> {
  let rejected = 0;
  for (const position of [...args.bare].reverse()) {
    const paragraph = args.paragraphs[args.paragraphOf[position] ?? -1];
    if (!paragraph) continue;
    const next = await nextText(context, paragraph);
    // the break between two paragraphs that both stay: rejecting it would glue them, so it is kept,
    // and only its tracking goes (accepted). It is this person's own mark from this session, so
    // nothing of anyone else's is accepted (LB-889)
    const keep = next !== undefined && lineKey(next) !== '';
    try {
      if (keep) args.proxies[position]!.accept();
      else args.proxies[position]!.reject();
      await context.sync();
      traceStep(trace, keep ? 'bareKept' : 'bareRejected', position);
      if (!keep) rejected++;
    } catch (error) {
      traceStep(trace, 'bareErr', errorText(error).slice(0, 60));
    }
  }
  return rejected;
}

/**
 * [NEW 4] An added paragraph whose text was rejected, left empty with a mark that is not a change
 * of its own (Word joins it into the clause added before it): it is deleted outright, Track Changes
 * off, so no empty line or tracked deletion stays. Only when the paragraph after the anchor was this
 * add's own before the reject.
 */
async function removeEmptyLeftover(
  context: Word.RequestContext,
  anchor: Word.Paragraph,
  userTrackMode: Awaited<ReturnType<typeof readTrackMode>>,
  trace: Trace,
) {
  try {
    const next = anchor.getNextOrNullObject();
    next.load('text');
    await context.sync();
    if (next.isNullObject || lineKey(String(next.text ?? '')) !== '') return;
    const after = next.getNextOrNullObject();
    after.load('text');
    await context.sync();
    context.document.changeTrackingMode = 'Off' as Word.ChangeTrackingMode;
    // the document's last paragraph cannot go: the anchor's own mark goes instead, so the anchor is
    // the last paragraph again, as before the add
    if (after.isNullObject) anchor.getRange('Content').getRange('End').expandTo(next.getRange('Start')).delete();
    else next.delete();
    await context.sync();
    traceStep(trace, 'emptyLeftover', 'removed');
  } catch (error) {
    traceStep(trace, 'emptyLeftoverErr', errorText(error).slice(0, 60));
  } finally {
    await restoreTrackMode(context, userTrackMode);
  }
}
