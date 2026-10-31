import { type AlignToken, alignKey, localAlign, MAX_ALIGN_CELLS, noSpace } from '../locate/align';
import type { ClauseSpan } from '../locate/span';

// a section label the agent glued in ('...Agreement.8. Return...') that Word numbers by itself
const LABEL_IN = /^(?:\(?\d{1,3}(?:\.\d{1,3})*[.)]?|\(?[a-zA-Z]{1,2}\)|\(?[ivxlcIVXLC]{1,6}\))$/;

// agent-only tokens (context, typed labels) the OLD wording could not place either
function spareTokens(span: ClauseSpan): Map<string, number> {
  const spare = new Map<string, number>();
  span.oTok.forEach((token, index) => {
    if (token.br || token.filler || span.matchedO.includes(index)) return;
    spare.set(alignKey(token), (spare.get(alignKey(token)) ?? 0) + 1);
  });
  return spare;
}

function countMissing(uTok: AlignToken[], placed: number[], spare: Map<string, number>): number {
  const placedSet = new Set(placed);
  const low = Math.min(...placed);
  const high = Math.max(...placed);
  const takeSpare = (token: AlignToken) => {
    const left = spare.get(alignKey(token));
    if (!left) return false;
    spare.set(alignKey(token), left - 1);
    return true;
  };
  let missing = 0;
  for (let index = 0; index < uTok.length; index++) {
    const token = uTok[index];
    if (token.br || token.filler || placedSet.has(index)) continue;
    // spare tokens may be missing only at the OUTER edges: anything unplaced inside is a real
    // change not in the document yet (a new comma in 'laws of, Delaware')
    if (index < low || index > high) {
      if (!takeSpare(token)) missing++;
      continue;
    }
    let runEnd = index;
    while (runEnd + 1 < high && !placedSet.has(runEnd + 1) && !uTok[runEnd + 1].br) runEnd++;
    const run = uTok.slice(index, runEnd + 1).filter((runToken) => !runToken.filler);
    const prev = uTok[index - 1];
    const isLabel =
      LABEL_IN.test(run.map((runToken) => runToken.t).join('')) &&
      (prev.br || /^[.;:]$/.test(prev.t));
    if (!(isLabel && run.every(takeSpare))) missing += run.length;
    index = runEnd;
  }
  return missing;
}

/**
 * [C-06] The clause is FOUND by its old wording, so on a second click the words added last time
 * sit just outside that match and would be added AGAIN. The new wording is already applied when
 * ALL of it is present in one unbroken stretch overlapping the clause, with no document word left
 * over, fitting better than the old wording.
 */
export function isAlreadyApplied(updLines: string[], span: ClauseSpan): boolean {
  if (!updLines.length) return false;
  const uTok = noSpace(updLines.join('\n'));
  if (uTok.length * span.eTok.length > MAX_ALIGN_CELLS) return false;
  const alignment = localAlign({ query: uTok, doc: span.eTok, inAnchor: span.inAnchor });
  if (!alignment.docIdx.length) return false;
  const docMatched = alignment.docIdx;
  const fromDoc = docMatched[0];
  const toDoc = docMatched[docMatched.length - 1];
  const missing = countMissing(uTok, alignment.queryIdx, spareTokens(span));
  const docSet = new Set(docMatched);
  let extra = 0;
  // no document word left over: not inside the new stretch, and not in the part of the old clause
  // it does not cover (a word the proposal DELETES, '95008' in '...Campbell, CA 95008')
  for (let at = Math.min(fromDoc, span.firstE); at <= Math.max(toDoc, span.lastE); at++) {
    const token = span.eTok[at];
    if (!docSet.has(at) && !token.br && !token.filler) extra++;
  }
  const overlaps = fromDoc <= span.lastE && toDoc >= span.firstE;
  return missing === 0 && extra === 0 && overlaps && alignment.best > span.bestScore;
}
