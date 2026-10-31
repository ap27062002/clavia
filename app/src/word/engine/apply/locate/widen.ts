import { type AlignToken, alignKey } from './align';

interface WidenArgs {
  eTok: AlignToken[];
  oTok: AlignToken[];
  matchedO: number[];
  matchedE: number[];
}

const isStopper = (token: AlignToken) => Boolean(token.br) || /^[.;:!?]$/.test(token.t);

/** Every token of `small` appears, in order, in `big`. */
function isSubsequence(small: AlignToken[], big: AlignToken[]): boolean {
  let matched = 0;
  for (const token of big) {
    if (matched < small.length && alignKey(small[matched]) === alignKey(token)) matched++;
  }
  return matched === small.length;
}

/**
 * The aligned stretch widened to the clause's real edges. The agent's first or last word can be a
 * fused "deleted+inserted" token ("TheThis") that never matches: that many document tokens are
 * absorbed, never across a sentence end or a paragraph break.
 */
export function widenSpan({ eTok, oTok, matchedO, matchedE }: WidenArgs) {
  let firstE = matchedE[0];
  let lastE = matchedE[matchedE.length - 1];
  const origLead = oTok.slice(0, matchedO[0]).filter((token) => !token.br);
  const origTail = oTok.slice(matchedO[matchedO.length - 1] + 1).filter((token) => !token.br);
  for (let step = 0; step < origLead.length && firstE > 0; step++) {
    if (isStopper(eTok[firstE - 1])) break;
    firstE--;
  }
  for (let step = 0; step < origTail.length && lastE < eTok.length - 1; step++) {
    const next = eTok[lastE + 1];
    if (next.br) break;
    lastE++;
    if (isStopper(next)) break;
  }
  // document words between the paragraph edge and the stretch that ALL appear among the agent's
  // edge words put the clause at the paragraph edge (a typed '7.' dropped by the alignment)
  let paraStart = firstE;
  while (paraStart > 0 && !eTok[paraStart - 1].br) paraStart--;
  const docLead = eTok.slice(paraStart, firstE);
  if (docLead.length && docLead.length <= 6 && isSubsequence(docLead, origLead)) firstE = paraStart;
  let paraEnd = lastE;
  while (paraEnd < eTok.length - 1 && !eTok[paraEnd + 1].br) paraEnd++;
  const docTail = eTok.slice(lastE + 1, paraEnd + 1);
  if (docTail.length && docTail.length <= 6 && isSubsequence(docTail, origTail)) lastE = paraEnd;
  return { firstE, lastE };
}
