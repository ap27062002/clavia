import type { ApplyTrace } from '../outcome/trace';
import type { ApplyResult, Candidate, DocParagraph } from '../types';
import { type AlignToken, localAlign, MAX_ALIGN_CELLS, noSpace } from './align';
import type { Region } from './ties';
import { widenSpan } from './widen';

export interface ClauseSpan {
  /** The searched paragraphs: the region plus neighbours. */
  ext: DocParagraph[];
  extStart: number[];
  eTok: AlignToken[];
  oTok: AlignToken[];
  matchedO: number[];
  matchedE: number[];
  /** The span in eTok after widening, and before it (swFirstE/swLastE). */
  firstE: number;
  lastE: number;
  swFirstE: number;
  swLastE: number;
  bestScore: number;
  inAnchor: (docEnd: number) => boolean;
  /** The paragraphs the span really covers, and their clean text joined by '\n'. */
  region: DocParagraph[];
  before: string;
  spanS: number;
  spanE: number;
}

export interface SpanArgs {
  paragraphs: DocParagraph[];
  region: Region;
  anchorCands: Candidate[];
  chosen: number;
  origLines: string[];
  winEndOf: Map<number, number>;
  trace: ApplyTrace;
}

// [P14] reach the end of a multi-paragraph window, never less than 2 paragraphs
function windowReach(region: Region, winEndOf: Map<number, number>): number {
  let reach = 2;
  for (let at = region.first; at <= region.last; at++) {
    const end = winEndOf.get(at);
    if (end !== undefined) reach = Math.max(reach, end - region.last);
  }
  return reach;
}

/**
 * STEP 7: the exact span of the clause. The searched paragraphs never reach another copy of the
 * clause, which is how a repeated boilerplate paragraph two lines down could steal the edit.
 */
export function pinSpan(args: SpanArgs): ClauseSpan | ApplyResult {
  const { paragraphs, region, anchorCands, chosen, origLines, winEndOf, trace } = args;
  const otherCopy = new Set(
    anchorCands
      .filter((candidate) => candidate.index < region.first || candidate.index > region.last)
      .map((candidate) => candidate.index),
  );
  let extFirst = region.first;
  let extLast = region.last;
  while (extFirst > 0 && region.first - extFirst < 2 && !otherCopy.has(extFirst - 1)) extFirst--;
  while (
    extLast < paragraphs.length - 1 &&
    extLast - region.last < windowReach(region, winEndOf) &&
    !otherCopy.has(extLast + 1)
  ) {
    extLast++;
  }
  const ext = paragraphs.slice(extFirst, extLast + 1);
  const eTok = noSpace(ext.map((paragraph) => paragraph.current).join('\n'));
  const oTok = noSpace(origLines.join('\n'));
  if (oTok.length * eTok.length > MAX_ALIGN_CELLS) {
    return { status: 'preflight-failed', reason: 'Clause too large to align.' };
  }
  const anchorOffset = ext
    .slice(0, chosen - extFirst)
    .reduce((offset, paragraph) => offset + paragraph.current.length + 1, 0);
  const anchorEnd = anchorOffset + paragraphs[chosen].current.length;
  const inAnchor = (docEnd: number) =>
    docEnd > 0 && eTok[docEnd - 1].s >= anchorOffset && eTok[docEnd - 1].s <= anchorEnd;
  const alignment = localAlign({ query: oTok, doc: eTok, inAnchor });
  const matchedO = alignment.queryIdx;
  const matchedE = alignment.docIdx;
  // coverage counts real wording only: blanks and line breaks excluded
  const words = oTok.filter((token) => !token.br && !token.filler).length;
  const matchedWords = matchedO.filter((index) => !oTok[index].filler).length;
  const coverage = matchedWords / Math.max(1, words);
  trace.add('span', {
    cov: Math.round(coverage * 100),
    words: `${String(matchedWords)}/${String(words)}`,
  });
  // [P17] 0.5 let OTR DEFINITION through at 53%: the unmatched half was typed in as NEW text
  if (!matchedO.length || coverage < 0.7) {
    return {
      status: 'preflight-failed',
      reason: `Only ${String(Math.round(coverage * 100))}% of the clause wording was found in the document.`,
    };
  }
  const widened = widenSpan({ eTok, oTok, matchedO, matchedE });
  if (widened.lastE - widened.firstE + 1 > 2 * oTok.length + 10) {
    return {
      status: 'preflight-failed',
      reason: 'Clause wording is scattered across the document; refusing to guess.',
    };
  }
  const extStart: number[] = [];
  let position = 0;
  for (const paragraph of ext) {
    extStart.push(position);
    position += paragraph.current.length + 1;
  }
  const startAbs = eTok[widened.firstE].s;
  const endAbs = eTok[widened.lastE].e;
  const firstPara = extStart.filter((offset) => offset <= startAbs).length - 1;
  const lastPara = extStart.filter((offset) => offset < endAbs).length - 1;
  const covered = ext.slice(firstPara, lastPara + 1);
  if (!covered.some((paragraph) => paragraph.index === chosen)) {
    return {
      status: 'preflight-failed',
      reason: 'Clause matched two nearby places; refusing to guess which one to change.',
    };
  }
  return {
    ext,
    extStart,
    eTok,
    oTok,
    matchedO,
    matchedE,
    ...widened,
    swFirstE: matchedE[0],
    swLastE: matchedE[matchedE.length - 1],
    bestScore: alignment.best,
    inAnchor,
    region: covered,
    before: covered.map((paragraph) => paragraph.current).join('\n'),
    spanS: startAbs - extStart[firstPara],
    spanE: endAbs - extStart[firstPara],
  };
}

export function isSpan(value: ClauseSpan | ApplyResult): value is ClauseSpan {
  return 'before' in value;
}
