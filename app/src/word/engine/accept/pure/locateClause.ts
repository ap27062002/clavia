import type { ParaView, Region } from '../types';
import { lcsLength, wordsOf } from './acceptText';

export interface Candidate {
  index: number;
  hit: number;
  fit: number;
}

// A neighbour is only looked at this many paragraphs away from the best match.
const MAX_GROW_DISTANCE = 12;

/**
 * The clause's words, with words the analysis glued together ("ASSIGNMENTThis") split again when
 * the document has the two parts next to each other.
 */
export function clauseWords(sourceText: string, paras: ParaView[]): string[] {
  const docWords = new Set<string>();
  paras.forEach((para) => {
    para.currentWords.forEach((word) => {
      docWords.add(word);
    });
    para.displayWords.forEach((word) => {
      docWords.add(word);
    });
  });
  const docSequence = ` ${paras.map((para) => para.displayWords.join(' ')).join(' ')} `;
  const result: string[] = [];
  wordsOf(sourceText).forEach((word) => {
    result.push(...splitGlued(word, docWords, docSequence));
  });
  return result;
}

function splitGlued(word: string, docWords: Set<string>, docSequence: string): string[] {
  if (docWords.has(word) || word.length < 4) return [word];
  for (let cut = 2; cut <= word.length - 2; cut++) {
    const head = word.slice(0, cut);
    const tail = word.slice(cut);
    const isSplitInDoc =
      docWords.has(head) && docWords.has(tail) && docSequence.includes(` ${head} ${tail} `);
    if (isSplitInDoc) return [head, tail];
  }
  return [word];
}

/** Every paragraph sharing at least 3 clause words, best in-order match first. */
export function rankCandidates(clause: string[], paras: ParaView[]): Candidate[] {
  const clauseSet = new Set(clause);
  const candidates: Candidate[] = [];
  paras.forEach((para) => {
    if (!para.displayWords.length) return;
    const shared = para.displayWords.filter((word) => clauseSet.has(word)).length;
    if (shared < Math.min(3, clause.length)) return;
    const hit = Math.max(
      lcsLength(clause, para.currentWords),
      lcsLength(clause, para.displayWords),
      lcsLength(clause, para.originalWords),
    );
    candidates.push({ index: para.index, hit, fit: hit / Math.max(1, para.displayWords.length) });
  });
  return candidates.sort((left, right) => right.hit - left.hit || right.fit - left.fit);
}

export function isTooWeak(top: Candidate | undefined, clause: string[]): boolean {
  return !top || top.hit < Math.min(5, Math.ceil(clause.length * 0.3));
}

/** How well paragraphs first..last (in order) match the clause, in the best view. */
export function spanScore(
  paras: ParaView[],
  clause: string[],
  first: number,
  last: number,
): number {
  const join = (key: 'currentWords' | 'displayWords' | 'originalWords') =>
    paras.slice(first, last + 1).flatMap((para) => para[key]);
  return Math.max(
    lcsLength(clause, join('currentWords')),
    lcsLength(clause, join('displayWords')),
    lcsLength(clause, join('originalWords')),
  );
}

/**
 * Grow from the anchor while a neighbour CONTINUES the clause's wording: it must add at least half
 * its own words to the in-order match. Empty paragraphs, and one paragraph that does not qualify,
 * are stepped over only when a qualifying one follows (a sub-item inserted between two parts).
 */
export function growRegion(paras: ParaView[], clause: string[], anchor: Candidate): Region {
  const span = { first: anchor.index, last: anchor.index, score: 0 };
  span.score = spanScore(paras, clause, span.first, span.last);
  growSide({ paras, clause, anchor: anchor.index, span }, -1);
  growSide({ paras, clause, anchor: anchor.index, span }, 1);
  return {
    first: span.first,
    last: span.last,
    anchor: anchor.index,
    hit: anchor.hit,
    coverage: span.score / clause.length,
  };
}

interface GrowArgs {
  paras: ParaView[];
  clause: string[];
  anchor: number;
  span: { first: number; last: number; score: number };
}

function growSide({ paras, clause, anchor, span }: GrowArgs, direction: -1 | 1) {
  let cursor = (direction < 0 ? span.first : span.last) + direction;
  let blanks = 0;
  let misses = 0;
  const canGrow = () =>
    cursor >= 0 &&
    cursor < paras.length &&
    Math.abs(cursor - anchor) <= MAX_GROW_DISTANCE &&
    span.score < clause.length * 0.98;
  while (canGrow()) {
    const para = paras[cursor];
    if (!para.displayWords.length) {
      if (++blanks > 2) break;
      cursor += direction;
      continue;
    }
    const first = direction < 0 ? cursor : span.first;
    const last = direction < 0 ? span.last : cursor;
    const next = spanScore(paras, clause, first, last);
    if (next - span.score >= Math.ceil(ownWordCount(para) * 0.5)) {
      if (direction < 0) span.first = cursor;
      else span.last = cursor;
      span.score = next;
      blanks = 0;
      misses = 0;
    } else if (++misses > 1) break;
    cursor += direction;
  }
}

function ownWordCount(para: ParaView): number {
  const current = para.currentWords.length || para.displayWords.length;
  const original = para.originalWords.length || para.displayWords.length;
  return Math.max(1, Math.min(current, original));
}

/** Nearly the same wording outside the located region: a second copy of the clause. */
export function findRival(
  candidates: Candidate[],
  region: Region,
  top: Candidate,
): Candidate | undefined {
  return candidates.find(
    (candidate) =>
      (candidate.index < region.first || candidate.index > region.last) &&
      candidate.hit >= Math.max(5, top.hit * 0.9),
  );
}

const OUTSIDE_RELATION = /^(Before|After|AdjacentBefore|AdjacentAfter|Unrelated)$/;

/** Which copy to keep: the one holding the cursor, then the one with pending changes; else -1. */
export function pickTwin(holdsCursor: [boolean, boolean], hasChanges: [boolean, boolean]) {
  if (holdsCursor[0] !== holdsCursor[1]) return { pick: holdsCursor[0] ? 0 : 1, why: 'cursor' };
  if (hasChanges[0] !== hasChanges[1]) {
    return { pick: hasChanges[0] ? 0 : 1, why: 'pending-changes' };
  }
  return { pick: -1, why: '' };
}

export function holdsSelection(relation: string): boolean {
  return !OUTSIDE_RELATION.test(relation);
}
