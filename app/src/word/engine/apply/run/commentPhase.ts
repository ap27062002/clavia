/// <reference types="office-js" />
import { squash } from '../../text/normalize';
import type { ApplyResult } from '../types';
import { hasOwnRedlines } from '../word/ownRedlines';
import { addComment } from '../word/comment';
import type { LocatedClause } from './locatePhase';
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

/** Whether the clause already carries this user's own tracked changes (a re-apply). */
async function ownRedlinesIn(run: RunContext, located: LocatedClause): Promise<boolean> {
  if (!run.canListChanges) return false;
  return hasOwnRedlines({
    context: run.context,
    region: located.region,
    userTrackMode: run.userTrackMode,
    trace: run.state.trace,
  });
}

interface CommentPlace {
  anchor: Word.Range | null;
  last: Word.Paragraph;
  /** Where the comment starts when not the region's first paragraph: an add's first new one. */
  first?: Word.Paragraph;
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
        first: place.first ?? located.region[0],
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
  // an added clause's comment goes on what was added, never on the paragraph it follows (NEW 1)
  const first = run.clause.addsAfter && located.region.length > 1 ? located.region[1] : undefined;
  const outcome = await commentIfWanted(run, located, { anchor: null, last: lastParagraph, ...(first ? { first } : {}) });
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
 * Nothing to write: the wording already matches. A comment is added only when there IS a revision,
 * never a 'Revised ...' comment on a clause that never needed one. The other side's changes are
 * left as they are (LB-889).
 */
export async function finishWithoutEdits(run: RunContext, located: LocatedClause): Promise<ApplyResult> {
  const ownRedlines = run.mode.wantComment ? await ownRedlinesIn(run, located) : false;
  await restoreUserTrackMode(run);
  const paragraphIndex = located.span.region[0].index;
  const tracked = run.mode.track;
  const lastParagraph = located.region[located.region.length - 1];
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
  return {
    status: 'skipped',
    paragraphIndex,
    reason: 'no change -- the document already reads as proposed',
  };
}
