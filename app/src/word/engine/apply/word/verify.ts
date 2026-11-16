/// <reference types="office-js" />
import { controls, invisible, squash } from '../../text/normalize';
import { textHash } from '../outcome/trace';
import { cleanReviewed } from './readDocument';

export type Landed = true | false | 'partial' | null;

async function readRegion(context: Word.RequestContext, region: Word.Paragraph[]) {
  const probe = region.map((paragraph) => paragraph.getReviewedText('Current'));
  await context.sync();
  return probe.map((result) => cleanReviewed(result.value)).join('\n');
}

/**
 * The clean text from `first` to `last`, read the way STEP 12 reads it. `first` may be the start of
 * the region taken before the write: a clause added after the document's last paragraph moves that
 * paragraph's mark onto the new one, and a read from the paragraph then starts at the new one (LB-632).
 */
async function readThrough(
  context: Word.RequestContext,
  first: Word.Paragraph | Word.Range,
  last: Word.Paragraph,
) {
  return (await readThroughLines(context, first, last)).join('\n');
}

/** The same read, one clean text per paragraph. */
export async function readThroughLines(
  context: Word.RequestContext,
  first: Word.Paragraph | Word.Range,
  last: Word.Paragraph,
): Promise<string[]> {
  const whole = first.getRange('Start').expandTo(last.getRange('End'));
  const now = whole.paragraphs;
  now.load('items');
  await context.sync();
  const texts = now.items.map((paragraph) => paragraph.getReviewedText('Current'));
  await context.sync();
  return texts.map((result) => cleanReviewed(result.value));
}

/**
 * [B1.11] One key per non-empty paragraph, for "does the clause still read as the apply left it?":
 * whitespace, quote and dash style aside, as a hash, so the record keeps no wording.
 */
export function paragraphKeys(lines: string[]): string[] {
  return lines.map((line) => squash(invisible(controls(line)))).filter(Boolean).map(textHash);
}

const same = (a: string, b: string) => squash(invisible(controls(a))) === squash(invisible(controls(b)));

/** Whether two texts read the same, whitespace, quote and dash style aside: STEP 12's test. */
export const sameText = same;

/**
 * [C-03b] After a rejected write, re-read the clause: did the edit land (true), was nothing written
 * (false), part of it ('partial'), or could Word not tell (null)? `lastNew` is the last paragraph
 * the write added after the region: an edit that adds paragraphs reads as proposed only with them
 * (LB-844). When Word did not make it, the region alone is read.
 */
export async function probeAfterFailure(
  context: Word.RequestContext,
  region: Word.Paragraph[],
  texts: { before: string; expectedAfter: string },
  lastNew?: Word.Paragraph,
): Promise<Landed> {
  try {
    // the new paragraphs Word made, when it made them: something landed if they read as more
    // than the region did before, even when the region itself reads as before
    let through: string | undefined;
    if (lastNew) {
      try {
        through = await readThrough(context, region[0], lastNew);
        if (same(through, texts.expectedAfter)) return true;
      } catch {
        // the new paragraph never reached the document: read the region alone
      }
    }
    const now = await readRegion(context, region);
    if (same(now, texts.expectedAfter)) return true;
    if (through !== undefined && !same(through, texts.before)) return 'partial';
    if (same(now, texts.before)) return false;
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
  first: Word.Paragraph | Word.Range,
  last: Word.Paragraph,
  expectedAfter: string,
): Promise<boolean> {
  return same(await readThrough(context, first, last), expectedAfter);
}
