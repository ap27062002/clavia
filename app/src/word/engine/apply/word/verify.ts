/// <reference types="office-js" />
import { invisible, squash } from '../../text/normalize';
import { cleanReviewed } from './readDocument';

export type Landed = true | false | 'partial' | null;

/**
 * [C-03b] After a rejected write, re-read the clause: did the edit land (true), was nothing written
 * (false), part of it ('partial'), or could Word not tell (null)?
 */
export async function probeAfterFailure(
  context: Word.RequestContext,
  region: Word.Paragraph[],
  texts: { before: string; expectedAfter: string },
): Promise<Landed> {
  try {
    const probe = region.map((paragraph) => paragraph.getReviewedText('Current'));
    await context.sync();
    const now = probe.map((result) => cleanReviewed(result.value)).join('\n');
    if (squash(now) === squash(texts.expectedAfter)) return true;
    if (squash(now) === squash(texts.before)) return false;
    return 'partial';
  } catch {
    return null;
  }
}

/**
 * STEP 12: the clean text of the region plus any new paragraphs, read back paragraph by paragraph
 * the way BEFORE was read, must equal the expected text ignoring whitespace and quote style.
 */
export async function readBackMatches(
  context: Word.RequestContext,
  first: Word.Paragraph,
  last: Word.Paragraph,
  expectedAfter: string,
): Promise<boolean> {
  const whole = first.getRange('Start').expandTo(last.getRange('End'));
  const now = whole.paragraphs;
  now.load('items');
  await context.sync();
  const texts = now.items.map((paragraph) => paragraph.getReviewedText('Current'));
  await context.sync();
  const value = texts.map((result) => cleanReviewed(result.value)).join('\n');
  return squash(invisible(value)) === squash(invisible(expectedAfter));
}
