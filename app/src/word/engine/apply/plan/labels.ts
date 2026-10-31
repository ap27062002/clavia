import { lcsPairs } from '../../text/lcs';
import { tokenize } from '../../text/tokens';
import { alignKey } from '../locate/align';
import type { ClauseSpan } from '../locate/span';

export const LABEL_RE =
  /^(?:\(?\d{1,3}(?:\.\d{1,3})*[.)]?|\(?[a-zA-Z]{1,2}\)|\(?[ivxlcIVXLC]{1,6}\)|Section\d+(?:\.\d+)*\.?|Article[0-9IVX]+\.?)$/;

type Run = [number, number];

// unmatched labels that follow a sentence end, a line break, the start, or are glued straight
// onto a heading word ('OBLIGATIONS20.')
function findLabelRuns(span: ClauseSpan): Run[] {
  const { oTok } = span;
  const matched = new Set(span.matchedO);
  const runs: Run[] = [];
  for (let index = 0; index < oTok.length; index++) {
    if (matched.has(index) || oTok[index].br) continue;
    const prev = index > 0 ? oTok[index - 1] : undefined;
    const glued =
      prev !== undefined &&
      prev.e === oTok[index].s &&
      /^[A-Za-z]/.test(prev.t) &&
      /^\d/.test(oTok[index].t);
    if (prev && !(prev.br || /^[.;:]$/.test(prev.t) || glued)) continue;
    let best = -1;
    let text = '';
    for (
      let at = index;
      at < oTok.length && at - index < 4 && !oTok[at].br && !matched.has(at);
      at++
    ) {
      text += oTok[at].t;
      if (LABEL_RE.test(text)) best = at;
    }
    if (best >= 0) {
      runs.push([index, best]);
      index = best;
    }
  }
  return runs;
}

/**
 * Word's own numbering only when the next matched word starts a document paragraph that neither
 * types the label nor shows it struck through: a counterparty deletion the proposal wants back is
 * real text and must be restored.
 */
function isAutoNumbered([from, to]: Run, span: ClauseSpan): boolean {
  const { oTok, eTok, matchedO, matchedE, ext, extStart } = span;
  const label = oTok
    .slice(from, to + 1)
    .map((token) => token.t)
    .join('');
  const nextPos = matchedO.findIndex((origAt) => origAt > to);
  if (nextPos < 0) return false;
  const paraAt = extStart.indexOf(eTok[matchedE[nextPos]].s);
  if (paraAt < 0) return false;
  const paragraph = ext[paraAt];
  return (
    !paragraph.current.replace(/\s+/g, '').startsWith(label) &&
    !paragraph.display.replace(/\s+/g, '').startsWith(label)
  );
}

/**
 * The agent sometimes runs two sections together ('...under this Agreement.8. Return/Destruction.').
 * A label Word numbers itself, that the agent did not change, becomes a paragraph break in the
 * updated wording, so '8.' is never typed: 'DESTRUCTION8. Recipient' -> 'DESTRUCTION\nRecipient'.
 */
export function dropAutoLabels(upd: string, span: ClauseSpan): { upd: string; removed: string[] } {
  const autoRuns = findLabelRuns(span).filter((run) => isAutoNumbered(run, span));
  if (!autoRuns.length) return { upd, removed: [] };
  const { oTok } = span;
  const uTok = tokenize(upd).filter((token) => !token.ws);
  const nonBr = oTok.map((token, index) => ({ token, index })).filter((entry) => !entry.token.br);
  const pairs = lcsPairs(
    nonBr.map((entry) => alignKey(entry.token)),
    uTok.map(alignKey),
    (left, right) => left === right,
  );
  const updFor = new Map(pairs.map(([origAt, updAt]) => [nonBr[origAt].index, updAt]));
  const cuts: { from: number; to: number }[] = [];
  const removed: string[] = [];
  for (const [from, to] of autoRuns) {
    const indices = Array.from({ length: to - from + 1 }, (_value, offset) => from + offset);
    const startAt = updFor.get(from);
    const endAt = updFor.get(to);
    // the agent changed or removed it: leave it to the diff
    if (
      startAt === undefined ||
      endAt === undefined ||
      !indices.every((index) => updFor.has(index))
    ) {
      continue;
    }
    cuts.push({ from: uTok[startAt].s, to: uTok[endAt].e });
    removed.push(indices.map((index) => oTok[index].t).join(''));
  }
  cuts.sort((left, right) => right.from - left.from);
  let next = upd;
  for (const cut of cuts) {
    const endCut = /\s/.test(next[cut.to] ?? '') ? cut.to + 1 : cut.to;
    const startCut = cut.from > 0 && next[cut.from - 1] === ' ' ? cut.from - 1 : cut.from;
    next = `${next.slice(0, startCut)}\n${next.slice(endCut)}`;
  }
  return { upd: next, removed };
}
