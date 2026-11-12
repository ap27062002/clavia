/// <reference types="office-js" />
import { squash } from '../../text/normalize';
import type { ApplyResult } from '../types';
import { type AcceptResult, acceptAgreed } from '../word/acceptAgreed';
import { addComment } from '../word/comment';
import type { LocatedClause } from './locatePhase';
import type { ClauseEdits } from './planPhase';
import type { RunContext } from './runContext';
import { restoreUserTrackMode } from './trackMode';

export function regionLayout(located: LocatedClause) {
  const starts: number[] = [];
  let position = 0;
  for (const paragraph of located.span.region) {
    starts.push(position);
    position += paragraph.current.length + 1;
  }
  return { starts, lengths: located.span.region.map((paragraph) => paragraph.current.length) };
}

/** STEP 8b, run only once nothing can refuse any more, so a refused apply never accepts anything. */
export async function acceptPhase(
  run: RunContext,
  located: LocatedClause,
  edits: ClauseEdits,
): Promise<AcceptResult> {
  if (!run.canListChanges) return { accepted: 0, ownRedlines: false };
  const result = await acceptAgreed({
    context: run.context,
    region: located.region,
    userTrackMode: run.userTrackMode,
    plan: {
      before: located.span.before,
      spanS: located.span.spanS,
      spanE: located.span.spanE,
      ops: edits.ops,
    },
    ...regionLayout(located),
    trace: run.state.trace,
  });
  run.state.accepted = result.accepted;
  return result;
}

interface CommentPlace {
  anchor: Word.Range | null;
  last: Word.Paragraph;
}

/** STEP 11b when the mode asks for a comment; undefined when it does not. */
export async function commentIfWanted(
  run: RunContext,
  located: LocatedClause,
  place: CommentPlace,
) {
  if (!run.mode.wantComment) return undefined;
  // range.insertComment is WordApi 1.4
  const outcome = run.canReview
    ? await addComment({
        context: run.context,
        first: located.region[0],
        last: place.last,
        anchor: place.anchor,
        text: run.mode.commentText,
        trace: run.state.trace,
      })
    : false;
  run.state.comment = outcome;
  return outcome;
}

/**
 * A comment on a clause applied already (LB-607). The clause was found by the wording the apply
 * put in, so the old wording plays no part: no edit, no accept, only the comment on the clause.
 * Before this, the comment went through the apply again, which looks for the clause by its OLD
 * wording: after a rewrite that no longer matched, and the comment was refused (`low-match`).
 */
export async function commentOnClause(run: RunContext, located: LocatedClause): Promise<ApplyResult> {
  await restoreUserTrackMode(run);
  const paragraphIndex = located.span.region[0].index;
  const lastParagraph = located.region[located.region.length - 1];
  const outcome = await commentIfWanted(run, located, { anchor: null, last: lastParagraph });
  if (outcome === true || outcome === 'exists') {
    return {
      status: 'verified',
      code: 'comment-only',
      paragraphIndex,
      tracked: run.mode.track,
      reason: `comment on the applied clause ${outcome === true ? 'added' : 'already present'}`,
    };
  }
  return {
    status: 'skipped',
    paragraphIndex,
    reason: `comment on the applied clause not added: ${String(outcome)}`,
  };
}

/**
 * Nothing to write: the wording already matches. Agreed counterparty changes may still be
 * accepted, and a comment is added only when there IS a revision, never a 'Revised ...' comment
 * on a clause that never needed one.
 */
export async function finishWithoutEdits(
  run: RunContext,
  located: LocatedClause,
  edits: ClauseEdits,
): Promise<ApplyResult> {
  const { accepted, ownRedlines } = await acceptPhase(run, located, edits);
  await restoreUserTrackMode(run);
  const paragraphIndex = located.span.region[0].index;
  const tracked = run.mode.track;
  const lastParagraph = located.region[located.region.length - 1];
  const acceptedReason = `accepted ${String(accepted)} counterparty change(s); wording already matched`;
  if (accepted && run.mode.wantComment) {
    await commentIfWanted(run, located, { anchor: null, last: lastParagraph });
    return { status: 'verified', paragraphIndex, tracked, reason: acceptedReason };
  }
  const { updatedText, originalText } = run.inputs;
  const proposalDiffers = Boolean(updatedText) && squash(updatedText) !== squash(originalText);
  if (run.mode.wantComment && (proposalDiffers || ownRedlines)) {
    // e.g. 'Apply as tracked change' first, then 'Apply with comment': only the comment is added
    const outcome = await commentIfWanted(run, located, { anchor: null, last: lastParagraph });
    if (outcome === true || outcome === 'exists') {
      const added = outcome === true ? 'added' : 'already present';
      return {
        status: 'verified',
        code: 'comment-only',
        paragraphIndex,
        tracked,
        reason: `wording already matched; comment ${added}`,
      };
    }
    return {
      status: 'skipped',
      paragraphIndex,
      reason: `no change -- the document already reads as proposed; comment ${String(outcome)}`,
    };
  }
  return accepted
    ? { status: 'verified', paragraphIndex, tracked, reason: acceptedReason }
    : {
        status: 'skipped',
        paragraphIndex,
        reason: 'no change -- the document already reads as proposed',
      };
}
