import { lcsPairs } from '../../text/lcs';
import { tokenize, wordKeys } from '../../text/tokens';
import { type AlignToken, alignKey } from '../locate/align';
import type { ClauseSpan } from '../locate/span';

// where the clause starts in the agent's lead: the agent words matching, in order, the document
// words STEP 7 absorbed ('WHEREAS : 8 . Counterparty is' with 'is' absorbed -> clause from 'is')
function leadBoundary(leadIdx: number[], absorbed: AlignToken[], oTok: AlignToken[]): number {
  if (!absorbed.length) return leadIdx.length;
  let want = absorbed.length - 1;
  let first = -1;
  for (let at = leadIdx.length - 1; at >= 0 && want >= 0; at--) {
    if (alignKey(oTok[leadIdx[at]]) === alignKey(absorbed[want])) {
      first = at;
      want--;
    }
  }
  return want < 0 ? first : Math.max(0, leadIdx.length - absorbed.length); // no clean match: count
}

function tailBoundary(tailIdx: number[], absorbed: AlignToken[], oTok: AlignToken[]): number {
  if (!absorbed.length) return 0;
  let want = 0;
  let last = -1;
  for (let at = 0; at < tailIdx.length && want < absorbed.length; at++) {
    if (alignKey(oTok[tailIdx[at]]) === alignKey(absorbed[want])) {
      last = at;
      want++;
    }
  }
  return want >= absorbed.length ? last + 1 : Math.min(tailIdx.length, absorbed.length);
}

function contextTokens(span: ClauseSpan): number[] {
  const { oTok, eTok, matchedO } = span;
  const nonBr = oTok.map((_token, index) => index).filter((index) => !oTok[index].br);
  const leadIdx = nonBr.filter((index) => index < matchedO[0]);
  const tailIdx = nonBr.filter((index) => index > matchedO[matchedO.length - 1]);
  const absorbedLead = eTok.slice(span.firstE, span.swFirstE).filter((token) => !token.br);
  const absorbedTail = eTok.slice(span.swLastE + 1, span.lastE + 1).filter((token) => !token.br);
  const shownWords = new Set(
    wordKeys(span.region.map((paragraph) => `${paragraph.display} ${paragraph.current}`).join(' ')),
  );
  const isForeign = (index: number) =>
    wordKeys(oTok[index].t).every((word) => !shownWords.has(word));
  const leadCtx = leadIdx.slice(0, leadBoundary(leadIdx, absorbedLead, oTok));
  const tailCtx = tailIdx.slice(tailBoundary(tailIdx, absorbedTail, oTok));
  // outside in, stopping at the first word these paragraphs show or strike through
  const leadRun: number[] = [];
  for (const index of leadCtx) {
    if (!isForeign(index)) break;
    leadRun.push(index);
  }
  const tailRun: number[] = [];
  for (let at = tailCtx.length - 1; at >= 0; at--) {
    if (!isForeign(tailCtx[at])) break;
    tailRun.push(tailCtx[at]);
  }
  // a punctuation-only run (a lone '.' or ')"') is the clause's own punctuation, never context
  const hasWord = (run: number[]) => run.some((index) => /[A-Za-z0-9À-ɏ]/.test(oTok[index].t));
  return [...(hasWord(leadRun) ? leadRun : []), ...(hasWord(tailRun) ? tailRun : [])];
}

/**
 * Words the agent included from OUTSIDE the clause ('WHEREAS:8. Counterparty...' where the
 * clause starts at 'Counterparty') are dropped from the updated wording, so they are never typed.
 * Only an unbroken run at the very start or end goes: a stray ')' of the old ending could pair
 * with the ')' inside a new '(30) days'.
 */
export function trimContext(upd: string, span: ClauseSpan): { upd: string; dropped: string } {
  const ctx = contextTokens(span);
  if (!ctx.length) return { upd, dropped: '' };
  const { oTok } = span;
  const uTok = tokenize(upd).filter((token) => !token.ws);
  const nonBr = oTok.map((token, index) => ({ token, index })).filter((entry) => !entry.token.br);
  const pairs = lcsPairs(
    nonBr.map((entry) => alignKey(entry.token)),
    uTok.map(alignKey),
    (left, right) => left === right,
  );
  const origFor = new Map(pairs.map(([origAt, updAt]) => [updAt, nonBr[origAt].index]));
  const origAt = (updAt: number) => origFor.get(updAt) ?? -1;
  const leadSet = new Set(ctx.filter((index) => index < span.matchedO[0]));
  const tailSet = new Set(ctx.filter((index) => index > span.matchedO[span.matchedO.length - 1]));
  const dropU: number[] = [];
  for (let at = 0; at < uTok.length && leadSet.has(origAt(at)); at++) dropU.push(at);
  for (let at = uTok.length - 1; at >= 0 && tailSet.has(origAt(at)) && !dropU.includes(at); at--) {
    dropU.push(at);
  }
  let trimmed = upd;
  const drops = dropU.map((at) => uTok[at]).sort((left, right) => right.s - left.s);
  for (const token of drops) trimmed = trimmed.slice(0, token.s) + trimmed.slice(token.e);
  trimmed = trimmed.replace(/[ \t]{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
  return {
    upd: trimmed,
    dropped: drops.length
      ? ctx
          .map((index) => oTok[index].t)
          .join('')
          .slice(0, 40)
      : '',
  };
}
