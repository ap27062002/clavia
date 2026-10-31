import { lcsLen } from '../../text/lcs';
import type { Candidate, DocParagraph } from '../types';

/** Best coverage first, then best fit. */
export function rank(left: Candidate, right: Candidate): number {
  return right.cov - left.cov || right.fit - left.fit;
}

function countHits(keys: string[], words: Set<string>): number {
  let hits = 0;
  for (const key of keys) if (words.has(key)) hits++;
  return hits;
}

interface Scored {
  cov: number;
  fit: number;
  hits: number;
  plen: number;
}

// matched words in order (LCS) against the clean OR displayed text: the agent read the document
// with struck-through words fused in ("Albertathe State of New York")
function scoreKeys(keys: string[], clean: string[], display: string[]): Scored | undefined {
  if (countHits(keys, new Set(display.concat(clean))) < keys.length * 0.4) return undefined; // cheap pre-filter
  const cleanLen = lcsLen(keys, clean);
  const displayLen = lcsLen(keys, display);
  const best = Math.max(cleanLen, displayLen);
  const plen = cleanLen >= displayLen ? clean.length : display.length;
  return { cov: best / keys.length, fit: best / Math.max(1, plen), hits: best, plen };
}

/**
 * Every paragraph scored against one line: coverage = matched words / words in the line,
 * fit = matched words / words in the paragraph.
 */
export function scoreLine(keys: string[], paragraphs: DocParagraph[]): Candidate[] {
  return paragraphs.map((paragraph) => {
    const empty = { index: paragraph.index, cov: 0, fit: 0, hits: 0, plen: 0 };
    if (!keys.length || (!paragraph.keysC.length && !paragraph.keysD.length)) return empty;
    const scored = scoreKeys(keys, paragraph.keysC, paragraph.keysD);
    return scored ? { index: paragraph.index, ...scored } : empty;
  });
}

const isEmpty = (paragraph: DocParagraph) => !paragraph.keysC.length && !paragraph.keysD.length;

function windowsFrom(keys: string[], paragraphs: DocParagraph[], start: number): Candidate[] {
  const found: Candidate[] = [];
  let clean: string[] = [];
  let display: string[] = [];
  let used = 0;
  // [P17] a clause can span a heading and many sub-items (OTR DEFINITION: 11 paragraphs)
  for (let end = start; end < paragraphs.length && end - start < 24 && used < 14; end++) {
    const paragraph = paragraphs[end];
    if (isEmpty(paragraph)) continue;
    clean = clean.concat(paragraph.keysC);
    display = display.concat(paragraph.keysD);
    used++;
    if (used < 2) continue;
    const scored = scoreKeys(keys, clean, display);
    if (scored && scored.cov >= 0.5) {
      found.push({ index: paragraphs[start].index, ...scored, winEnd: paragraph.index });
    }
  }
  return found;
}

// outer's window spans inner's and more
function contains(outer: Candidate, inner: Candidate): boolean {
  const outerEnd = outer.winEnd ?? outer.index;
  const innerEnd = inner.winEnd ?? inner.index;
  return (
    outer !== inner &&
    outer.index <= inner.index &&
    outerEnd >= innerEnd &&
    (outer.index < inner.index || outerEnd > innerEnd)
  );
}

/**
 * [P14] A clause the document splits over several paragraphs arrives as ONE line, so no single
 * paragraph holds half of it. Windows of 2+ consecutive non-empty paragraphs are scored instead;
 * `winEndOf` learns how far each window start reaches.
 */
export function scoreWindows(
  keys: string[],
  paragraphs: DocParagraph[],
  winEndOf: Map<number, number>,
): Candidate[] {
  const found: Candidate[] = [];
  for (let start = 0; start < paragraphs.length; start++) {
    if (isEmpty(paragraphs[start])) continue;
    found.push(...windowsFrom(keys, paragraphs, start));
  }
  const bestPerStart = new Map<number, Candidate>();
  for (const candidate of found) {
    const best = bestPerStart.get(candidate.index);
    if (!best || rank(candidate, best) < 0) bestPerStart.set(candidate.index, candidate);
  }
  const all = [...bestPerStart.values()];
  // drop a window that only adds an unrelated neighbour to a tighter one with the same words, or
  // [P14c] one that is only part of a bigger window with more words: either looks like a second copy
  const kept = all
    .filter(
      (candidate) =>
        !all.some(
          (other) =>
            (contains(candidate, other) && other.hits >= candidate.hits) ||
            (contains(other, candidate) && other.hits > candidate.hits),
        ),
    )
    .sort(rank);
  for (const candidate of kept) {
    const reach = candidate.winEnd ?? candidate.index;
    winEndOf.set(
      candidate.index,
      Math.max(winEndOf.get(candidate.index) ?? candidate.index, reach),
    );
  }
  return kept;
}
