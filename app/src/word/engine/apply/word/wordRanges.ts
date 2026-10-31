/// <reference types="office-js" />
import { resolvePoint } from '../map/finalPlan';
import type { NarrowRequest } from '../map/narrow';
import type { WordMap, WordText } from '../map/wordMap';
import type { DocParagraph } from '../types';

/** The Word side of the region: its paragraphs and their word ranges. */
export interface RegionRanges {
  paragraphs: Word.Paragraph[];
  words: Word.Range[][];
  map?: WordMap;
  /** The narrowing searches' results, by request index. */
  hits: Word.RangeCollection[];
}

/**
 * STEP 9's Word half: one Range per space-separated word, the paragraphs' font (for [FONT]), and
 * the clean text of each word in a paragraph with pending redlines.
 */
export async function loadWords(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
  region: DocParagraph[],
  canReview: boolean,
): Promise<{ ranges: Word.Range[][]; texts: WordText[][] }> {
  const collections = paragraphs.map((paragraph) => {
    const words = paragraph.getTextRanges([' '], true);
    words.load('items/text');
    return words;
  });
  for (const paragraph of paragraphs) paragraph.load('font/name,font/size'); // [FONT] 1/3
  await context.sync();
  const reviewed = region.map((docParagraph, para) =>
    canReview && docParagraph.display !== docParagraph.current
      ? collections[para].items.map((word) => word.getReviewedText('Current'))
      : null,
  );
  if (reviewed.some(Boolean)) await context.sync();
  const texts = collections.map((words, para) =>
    words.items.map((word, at): WordText => {
      const clean = reviewed[para]?.[at];
      return clean
        ? { displayed: word.text, reviewed: String(clean.value || '') }
        : { displayed: word.text };
    }),
  );
  return { ranges: collections.map((words) => words.items), texts };
}

/** The narrowing searches, all sent in one sync; true where a search hit exactly once. */
export async function runNarrowing(
  context: Word.RequestContext,
  ranges: Word.Range[][],
  requests: NarrowRequest[],
): Promise<{ hits: Word.RangeCollection[]; hitOnce: boolean[] }> {
  const hits = requests.map((request) => {
    const found = ranges[request.para][request.wordIndex].search(request.text, {
      matchCase: true,
      matchWildcards: false,
    });
    found.load('items');
    return found;
  });
  if (requests.length) await context.sync();
  return { hits, hitOnce: hits.map((found) => found.items.length === 1) };
}

/** A planned edit's edge as a real Word range. */
export function pointRange(
  target: RegionRanges,
  para: number,
  pos: number,
  side: 'start' | 'end',
): Word.Range {
  const words = target.map?.words[para] ?? [];
  const point = resolvePoint(words, pos, side);
  if (point.type === 'wordStart') return target.words[para][point.wordIndex].getRange('Start');
  if (point.type === 'wordEnd') return target.words[para][point.wordIndex].getRange('End');
  if (point.type === 'paraStart') return target.paragraphs[para].getRange('Start');
  return target.paragraphs[para].getRange('Content').getRange('End');
}
