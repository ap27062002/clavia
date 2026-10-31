/// <reference types="office-js" />
import { invisible, oneLine } from '../../text/normalize';
import { wordKeys } from '../../text/tokens';
import type { Candidate, DocParagraph } from '../types';

export interface DocumentRead {
  paragraphs: Word.Paragraph[];
  docParagraphs: DocParagraph[];
}

export const cleanReviewed = (value: string | undefined) =>
  invisible(oneLine(String(value ?? '').replace(/\r/g, ' ')));

/**
 * Every paragraph's displayed text (struck-through words included) and, when Word supports it,
 * its clean "Current" text, in one round trip.
 */
export async function readParagraphs(
  context: Word.RequestContext,
  canReview: boolean,
): Promise<DocumentRead> {
  const collection = context.document.body.paragraphs;
  collection.load('items/text');
  await context.sync();
  const paragraphs = collection.items;
  let current: OfficeExtension.ClientResult<string>[] | null = null;
  if (canReview) {
    try {
      current = paragraphs.map((paragraph) => paragraph.getReviewedText('Current'));
      await context.sync();
    } catch {
      current = null; // fall back to paragraph.text
    }
  }
  const docParagraphs = paragraphs.map((paragraph, index) => {
    const display = invisible(oneLine(paragraph.text));
    const clean = current ? cleanReviewed(current[index].value) : display;
    return { index, display, current: clean, keysD: wordKeys(display), keysC: wordKeys(clean) };
  });
  return { paragraphs, docParagraphs };
}

/** Tie-break 3: the attorney's cursor or selection sits inside exactly one candidate. */
export async function breakBySelection(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
  tied: Candidate[],
): Promise<Candidate[] | undefined> {
  try {
    const selection = context.document.getSelection();
    const relations = tied.map((candidate) =>
      paragraphs[candidate.index].getRange('Whole').compareLocationWith(selection),
    );
    await context.sync();
    return tied.filter(
      (_candidate, at) =>
        !/^(Before|After|AdjacentBefore|AdjacentAfter|Unrelated)$/.test(relations[at].value),
    );
  } catch {
    return undefined; // selection tie-break unavailable
  }
}

/**
 * Word builds without WordApi 1.4 cannot give the clean text; a redlined paragraph's OOXML carries
 * <w:ins>/<w:del>, and then anything computed could be wrong.
 */
export async function hasPendingRedlines(
  context: Word.RequestContext,
  region: Word.Paragraph[],
): Promise<boolean> {
  const xml = region.map((paragraph) => paragraph.getRange('Whole').getOoxml());
  await context.sync();
  return xml.some((result) => /<w:(ins|del)\b/.test(String(result.value)));
}

/** Office reports a document opened for Viewing as read-only before any edit is tried. */
export function documentMode(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const office = (window as { Office?: typeof Office }).Office;
  const mode: unknown = office?.context?.document?.mode;
  return mode === undefined || mode === null ? undefined : String(mode);
}
