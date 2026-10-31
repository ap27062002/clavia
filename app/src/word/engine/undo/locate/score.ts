import { wordKeys } from '../../text/tokens';
import type { ParaKeys } from '../types';
import { lcsLenCapped } from '../undoText';

/** Where one ORIGINAL line (or piece) could sit: a paragraph, or a window starting there. */
export interface Candidate {
  index: number;
  cov: number;
  fit: number;
  hits: number;
  plen: number;
  winEnd?: number;
}

export interface LineInfo {
  n: number;
  line: string;
  keys: string[];
  cands: Candidate[];
}

/** Start paragraph -> furthest paragraph a matching window reaches; shared by every piece scored. */
export type WindowEnds = Map<number, number>;

export const rank = (left: Candidate, right: Candidate) =>
  right.cov - left.cov || right.fit - left.fit;

function scoreKeys(keys: string[], keysC: string[], keysD: string[]) {
  const present = new Set(keysD.concat(keysC));
  const hit = keys.filter((key) => present.has(key)).length;
  if (hit < keys.length * 0.4) return undefined;
  const inCurrent = lcsLenCapped(keys, keysC);
  const inDisplay = lcsLenCapped(keys, keysD);
  const best = Math.max(inCurrent, inDisplay);
  const plen = inCurrent >= inDisplay ? keysC.length : keysD.length;
  return { cov: best / keys.length, fit: best / Math.max(1, plen), hits: best, plen };
}

const isEmpty = (para: ParaKeys) => !para.keysC.length && !para.keysD.length;

/** Single paragraphs holding at least half of the line's words, best first. */
export function lineCandidates(paras: ParaKeys[], keys: string[]): Candidate[] {
  const found: Candidate[] = [];
  for (const para of paras) {
    const score =
      keys.length && !isEmpty(para) ? scoreKeys(keys, para.keysC, para.keysD) : undefined;
    if (score && score.cov >= 0.5) found.push({ index: para.index, ...score });
  }
  return found.sort(rank);
}

// [P14] A clause the document splits over several paragraphs arrives as ONE line, so no single
// paragraph holds half of it. Windows of 2-4 consecutive NON-EMPTY paragraphs (max 8 physical).
function windowsFrom(paras: ParaKeys[], keys: string[], start: number): Candidate[] {
  const found: Candidate[] = [];
  let keysC: string[] = [];
  let keysD: string[] = [];
  let used = 0;
  for (let end = start; end < paras.length && end - start < 8 && used < 4; end++) {
    const para = paras[end];
    if (isEmpty(para)) continue;
    keysC = keysC.concat(para.keysC);
    keysD = keysD.concat(para.keysD);
    used++;
    const score = used < 2 ? undefined : scoreKeys(keys, keysC, keysD);
    if (score && score.cov >= 0.5) found.push({ index: start, ...score, winEnd: end });
  }
  return found;
}

// [P14c] A window is nested in another when it starts no earlier and ends no later, and is smaller.
const inside = (inner: Candidate, outer: Candidate) =>
  inner !== outer &&
  inner.index <= outer.index &&
  (inner.winEnd ?? 0) >= (outer.winEnd ?? 0) &&
  (inner.index < outer.index || (inner.winEnd ?? 0) > (outer.winEnd ?? 0));

export function windowCandidates(
  paras: ParaKeys[],
  keys: string[],
  winEnds: WindowEnds,
): Candidate[] {
  const bestPerStart = new Map<number, Candidate>();
  for (let start = 0; start < paras.length; start++) {
    if (isEmpty(paras[start])) continue;
    for (const cand of windowsFrom(paras, keys, start)) {
      const best = bestPerStart.get(cand.index);
      if (!best || rank(cand, best) < 0) bestPerStart.set(cand.index, cand);
    }
  }
  const all = [...bestPerStart.values()];
  // drop a window that only adds an unrelated neighbour to a tighter one with the same matched
  // words, and one that is only PART of a bigger window with more matched words - either would
  // otherwise count as a second copy of the clause
  const kept = all
    .filter(
      (cand) =>
        !all.some(
          (other) =>
            (inside(cand, other) && other.hits >= cand.hits) ||
            (inside(other, cand) && other.hits > cand.hits),
        ),
    )
    .sort(rank);
  kept.forEach((cand) => {
    winEnds.set(cand.index, Math.max(winEnds.get(cand.index) ?? cand.index, cand.winEnd ?? 0));
  });
  return kept;
}

/** Sentence-sized pieces of a line; a piece under 6 words is glued to its neighbour. */
export function pieceSplit(line: string): string[] {
  const parts = line.split(/(?<=[.;:])\s+(?=[([A-Z0-9"\u201c\u2018'])/);
  const out: string[] = [];
  for (const part of parts) {
    if (out.length && wordKeys(out[out.length - 1]).length < 6) out[out.length - 1] += ` ${part}`;
    else out.push(part);
  }
  if (out.length > 1 && wordKeys(out[out.length - 1]).length < 6) {
    const last = out.pop();
    out[out.length - 1] += ` ${last ?? ''}`;
  }
  return out;
}

export function scorePieces(paras: ParaKeys[], pieces: string[], winEnds: WindowEnds): LineInfo[] {
  return pieces.map((line, index) => {
    const keys = wordKeys(line);
    let cands = keys.length ? lineCandidates(paras, keys) : [];
    if (!cands.length && keys.length >= 3) cands = windowCandidates(paras, keys, winEnds);
    return { n: index, line, keys, cands };
  });
}
