/// <reference types="office-js" />
import type { ApplyTrace } from '../outcome/trace';
import { cleanComment } from '../plan/inputs';
import type { CommentOutcome } from '../types';
import { codeAndMessage } from './errors';

export interface CommentArgs {
  context: Word.RequestContext;
  /** The clause region's first paragraph and its last (or the last new paragraph after it). */
  first: Word.Paragraph;
  last: Word.Paragraph;
  /** The clause span, taken before the write so Word keeps it current; null for the whole region. */
  anchor: Word.Range | null;
  text: string;
  trace: ApplyTrace;
}

// NotAllowed: this Word host refuses add-in comments (some Mac + SharePoint setups); another
// range gives the same answer
const BLOCKED_RE = /NotAllowed|isn.?t supported by Word in a browser/i;

async function alreadyThere(args: CommentArgs, region: () => Word.Range): Promise<boolean> {
  try {
    const existing = region().getComments();
    existing.load('items/content');
    await args.context.sync();
    return existing.items.some(
      (comment) => cleanComment(comment.content) === cleanComment(args.text),
    );
  } catch {
    return false; // Word cannot list comments: just add
  }
}

/**
 * STEP 11b: the comment on the clause span, else on the clause paragraph(s). A second click never
 * adds a second copy, and a failed comment never undoes the edits.
 */
export async function addComment(args: CommentArgs): Promise<CommentOutcome> {
  const region = () =>
    args.first.getRange('Start').expandTo(args.last.getRange('Content').getRange('End'));
  if (await alreadyThere(args, region)) {
    args.trace.add('comment', 'exists');
    return 'exists';
  }
  const targets: (() => Word.Range | null)[] = [() => args.anchor, region];
  for (const make of targets) {
    try {
      const target = make();
      if (!target) continue;
      const comment = target.insertComment(args.text);
      comment.load('id');
      // eslint-disable-next-line no-await-in-loop -- the paragraph target is only tried when the span fails
      await args.context.sync();
      args.trace.add('comment', 'ok');
      return true;
    } catch (error) {
      if (BLOCKED_RE.test(codeAndMessage(error))) {
        args.trace.add('comment', 'BLOCKED');
        return 'blocked';
      }
    }
  }
  args.trace.add('comment', 'FAILED');
  return false;
}
