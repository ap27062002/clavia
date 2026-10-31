import { wordKeys } from '../../text/tokens';
import type { Candidate, DocParagraph, LineInfo } from '../types';
import { rank } from './score';

export interface Region {
  first: number;
  last: number;
  score: number;
}

export interface RegionArgs {
  anchor: LineInfo;
  lineInfo: LineInfo[];
  /** How far, in paragraphs, the other lines may sit from the anchor. */
  window: number;
}

/**
 * The region around one anchor paragraph: every other line is matched to its best candidate close
 * by, before the anchor for earlier lines and after it for later ones.
 */
export function regionFor(anchorIndex: number, { anchor, lineInfo, window }: RegionArgs): Region {
  let first = anchorIndex;
  let last = anchorIndex;
  let score = anchor.cands.find((candidate) => candidate.index === anchorIndex)?.cov ?? 0;
  for (const info of lineInfo) {
    if (info === anchor || !info.cands.length) continue;
    const near = info.cands.filter((candidate) =>
      info.n < anchor.n
        ? candidate.index <= anchorIndex && candidate.index >= anchorIndex - window
        : candidate.index >= anchorIndex && candidate.index <= anchorIndex + window,
    );
    if (!near.length) continue;
    const best = near.sort(rank)[0];
    score += best.cov;
    first = Math.min(first, best.index);
    last = Math.max(last, best.index);
  }
  return { first, last, score };
}

/**
 * Candidates tied with the best one. Fit only separates them when the best one IS essentially the
 * whole paragraph, compared in whole words: one differing word ("MNDA-28" vs "MNDA-27") is enough.
 */
export function initialTies(anchor: LineInfo): Candidate[] {
  const top = anchor.cands[0];
  return anchor.cands.filter(
    (candidate) => candidate.hits === top.hits && (top.fit < 0.95 || candidate.plen === top.plen),
  );
}

/** Tie-break 1: the neighbouring lines of a multi-line clause. */
export function breakByNeighbours(tied: Candidate[], args: RegionArgs): Candidate[] {
  if (tied.length < 2) return tied;
  const scored = tied
    .map((candidate) => ({ candidate, region: regionFor(candidate.index, args) }))
    .sort((left, right) => right.region.score - left.region.score);
  return scored[0].region.score - scored[1].region.score > 0.3 ? [scored[0].candidate] : tied;
}

const TITLE_STOP = new Set([
  'and',
  'the',
  'for',
  'with',
  'from',
  'this',
  'that',
  'agreement',
  'clause',
  'section',
]);

function headingScore(index: number, titleWords: string[], paragraphs: DocParagraph[]): number {
  let best = 0;
  for (let at = index; at >= Math.max(0, index - 4); at--) {
    let head = paragraphs[at].current;
    if (at === index) {
      head = head.split(/[.:]\s/)[0];
    } // inline heading "No License. Nothing..."
    else if (wordKeys(head).length > 12) continue; // not a heading
    const headWords = new Set(wordKeys(head));
    const share =
      titleWords.filter((word) => headWords.has(word)).length / Math.max(1, titleWords.length);
    best = Math.max(best, share);
    if (at !== index) break; // the NEAREST heading decides
  }
  return best;
}

export interface TitleTie {
  tied: Candidate[];
  /** 'paragraph:score%' per candidate, for the trace. */
  scores: string[];
}

/** Tie-break 2: the nearest heading above matches the clause title ("Non-Solicitation"). */
export function breakByTitle(
  tied: Candidate[],
  title: string,
  paragraphs: DocParagraph[],
): TitleTie {
  const titleWords = wordKeys(title).filter((word) => word.length > 2 && !TITLE_STOP.has(word));
  const scored = tied
    .map((candidate) => ({
      candidate,
      score: headingScore(candidate.index, titleWords, paragraphs),
    }))
    .sort((left, right) => right.score - left.score);
  const scores = scored.map(
    (entry) => `${String(entry.candidate.index)}:${String(Math.round(entry.score * 100))}`,
  );
  const decisive = scored[0].score > 0 && scored[0].score - scored[1].score >= 0.34;
  return { tied: decisive ? [scored[0].candidate] : tied, scores };
}
