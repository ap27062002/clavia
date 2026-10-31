/// <reference types="office-js" />
import type { Trace } from './trace';
import { debugLog, errorText, traceStep } from './trace';
import { cleanValue } from './undoText';

export interface CommentInfo {
  content: string;
  authorName: string;
}

/**
 * [P5] The comment the apply added: its exact text (the built one, or the one the apply recorded,
 * which may be the attorney's own typed text) and, when the author is known, written by me.
 */
export function isOurComment(comment: CommentInfo, keys: string[], me: string | null): boolean {
  const mine = !me || !comment.authorName || comment.authorName === me;
  return keys.includes(cleanValue(comment.content)) && mine;
}

interface RemoveArgs {
  context: Word.RequestContext;
  comments: Word.CommentCollection | null;
  keys: string[];
  me: string | null;
}

/** How many of our comments were deleted; a failure is traced and leaves the count at 0. */
export async function removeOurComments(
  { context, comments, keys, me }: RemoveArgs,
  trace: Trace,
): Promise<number> {
  if (!comments?.items.length) return 0;
  try {
    const victims = comments.items.filter((comment) =>
      isOurComment({ content: comment.content, authorName: authorOf(comment) }, keys, me),
    );
    victims.forEach((comment) => {
      comment.delete();
    });
    if (victims.length) await context.sync();
    return victims.length;
  } catch (error) {
    debugLog('comment removal skipped:', errorText(error));
    traceStep(trace, 'commentErr', errorText(error).slice(0, 60));
    return 0;
  }
}

// an unreadable author counts as mine, as the script did
function authorOf(comment: Word.Comment): string {
  try {
    return comment.authorName;
  } catch {
    return '';
  }
}
