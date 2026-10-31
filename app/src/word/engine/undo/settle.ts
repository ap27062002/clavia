import type { ApplyTrace } from './applyTrace';
import type { UndoResult } from './types';

export interface SettleArgs {
  applyTrace: ApplyTrace;
  /** How many redlines of ours the collect step found in the clause. */
  oursFound: number;
  rejected: number;
  removed: number;
}

/** Part of the apply left no redline of its own, so the clause needs a human look either way. */
export function needsPriorReview({ applyTrace, oursFound }: SettleArgs): boolean {
  const untraceable = applyTrace.editsWritten > 0 && oursFound < applyTrace.editsWritten;
  return untraceable || applyTrace.priorUnclean;
}

/**
 * STEP 10's verdict, before the read-back: the outcome when the undo could not take the apply's
 * wording back, or undefined when it did and the read-back decides how clean it was.
 *
 * An outcome other than `reverted` / `nothing` keeps the clause's record, which is what keeps the
 * row saying "Applied" -- so every case where the proposed wording may still be in the document
 * ends up here rather than clearing the row.
 */
export function settleUndo(args: SettleArgs): UndoResult | undefined {
  const { applyTrace, rejected, removed } = args;
  const { acceptedGone } = applyTrace;
  if (applyTrace.untracked) {
    return {
      status: 'untracked',
      reason: 'the apply wrote this clause without tracked changes; its wording is unchanged',
      rejected: 0,
      removed,
      acceptedGone,
    };
  }
  // the comment came off but the apply's own edits are still in the clause: the row has to keep
  // saying Applied, or Undo disappears while the proposed wording stays in the document
  if (!rejected && removed && applyTrace.editsWritten > 0) {
    return {
      status: 'comment-only',
      reason: 'the comment was removed; the redlines of this apply could not be identified',
      rejected: 0,
      removed,
      acceptedGone,
    };
  }
  if (!rejected && !removed) {
    return {
      status: 'nothing',
      reason: 'no tracked changes of ours (and no matching comment) in this clause',
      review: needsPriorReview(args),
      acceptedGone,
    };
  }
  return undefined;
}
