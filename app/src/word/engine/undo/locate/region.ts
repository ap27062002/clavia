import { wordKeys } from '../../text/tokens';
import type { ParaKeys, UndoTexts } from '../types';
import { lcsLenCapped } from '../undoText';
import type { Candidate, LineInfo, WindowEnds } from './score';
import { rank } from './score';

export interface AnchorState {
  anchor: LineInfo;
  lineInfo: LineInfo[];
  /** How many lines or pieces ORIGINAL was scored as; sets how far the other lines may sit. */
  pieceCount: number;
  winEnds: WindowEnds;
}

export interface Region {
  first: number;
  last: number;
  score: number;
}

/** The anchor paragraph plus where the other lines land around it, before or after by line order. */
export function regionFor(state: AnchorState, anchorIndex: number): Region {
  const { anchor, lineInfo, pieceCount } = state;
  const reach = pieceCount + 4;
  let first = anchorIndex;
  let last = anchorIndex;
  let score = anchor.cands.find((cand) => cand.index === anchorIndex)?.cov ?? 0;
  for (const info of lineInfo) {
    if (info === anchor || !info.cands.length) continue;
    const near = info.cands.filter((cand) =>
      isNear({ cand, anchorIndex, reach, before: info.n < anchor.n }),
    );
    if (!near.length) continue;
    const best = near.sort(rank)[0];
    score += best.cov;
    first = Math.min(first, best.index);
    last = Math.max(last, best.index);
  }
  return { first, last, score };
}

interface NearArgs {
  cand: Candidate;
  anchorIndex: number;
  reach: number;
  before: boolean;
}

function isNear({ cand, anchorIndex, reach, before }: NearArgs): boolean {
  if (before) return cand.index <= anchorIndex && cand.index >= anchorIndex - reach;
  return cand.index >= anchorIndex && cand.index <= anchorIndex + reach;
}

// [P14] how far past the region a multi-paragraph window match reaches (at least the usual 2)
function windowReach(region: Region, winEnds: WindowEnds): number {
  let reach = 2;
  for (let index = region.first; index <= region.last; index++) {
    const end = winEnds.get(index);
    if (end !== undefined) reach = Math.max(reach, end - region.last);
  }
  return reach;
}

/**
 * The clause's own paragraphs. A neighbour belongs only when at least 80% of its words, in order,
 * occur in ORIGINAL + PROPOSED (a continuation line, or a paragraph the apply added) - otherwise a
 * redline or comment on the NEIGHBOURING clause would be undone with this one.
 */
export function clauseParagraphs(
  paras: ParaKeys[],
  state: AnchorState,
  chosenIndex: number,
  texts: UndoTexts,
): number[] {
  const region = regionFor(state, chosenIndex);
  const otherCopy = new Set(
    state.anchor.cands
      .filter((cand) => cand.index < region.first || cand.index > region.last)
      .map((cand) => cand.index),
  );
  const clauseKeys = wordKeys(`${texts.originalText} ${texts.updatedText}`);
  const partOfClause = (para: ParaKeys) => {
    const keys = para.keysC.length ? para.keysC : para.keysD;
    return keys.length > 0 && lcsLenCapped(keys, clauseKeys) / keys.length >= 0.8;
  };
  const reach = windowReach(region, state.winEnds);
  let extFirst = region.first;
  let extLast = region.last;
  while (extFirst > 0 && region.first - extFirst < 2 && !otherCopy.has(extFirst - 1)) extFirst--;
  while (
    extLast < paras.length - 1 &&
    extLast - region.last < reach &&
    !otherCopy.has(extLast + 1)
  ) {
    extLast++;
  }
  while (
    extLast < paras.length - 1 &&
    extLast - region.last < 12 &&
    !otherCopy.has(extLast + 1) &&
    partOfClause(paras[extLast + 1])
  ) {
    extLast++;
  }
  return paras
    .slice(extFirst, extLast + 1)
    .filter(
      (para) => (para.index >= region.first && para.index <= region.last) || partOfClause(para),
    )
    .map((para) => para.index);
}
