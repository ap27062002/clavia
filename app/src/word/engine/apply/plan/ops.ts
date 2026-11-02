import { lcsPairs } from '../../text/lcs';
import { fold, squash } from '../../text/normalize';
import { type Token, tokenize } from '../../text/tokens';
import type { Op } from '../types';
import { LABEL_RE } from './labels';

/** Inserted text follows the document's quote style, so "" never mixes with “”. */
export function matchQuoteStyle(before: string, upd: string): string {
  const docCurly = /[“”’]/.test(before);
  const docStraight = /["']/.test(before.replace(/\b'\b/g, ''));
  if (docCurly && !docStraight) {
    return upd
      .replace(/(^|[\s([{—–-])"/g, '$1“')
      .replace(/"/g, '”')
      .replace(/(^|[\s([{—–-])'/g, '$1‘')
      .replace(/'/g, '’');
  }
  if (docStraight && !docCurly) return fold(upd);
  return upd;
}

// any whitespace equals any whitespace and quote style is ignored: only wording becomes an edit
function diffKey(token: Token): string {
  if (token.ws) return token.t.includes('\n') ? '\n' : ' ';
  return token.filler ? `_${token.t[0]}` : fold(token.t);
}

function rawOps(before: string, after: string): Op[] {
  const beforeTokens = tokenize(before);
  const afterTokens = tokenize(after);
  const pairs = lcsPairs(
    beforeTokens,
    afterTokens,
    (left, right) => diffKey(left) === diffKey(right),
  );
  const ops: Op[] = [];
  let nextBefore = 0;
  let nextAfter = 0;
  for (const [beforeAt, afterAt] of [...pairs, [beforeTokens.length, afterTokens.length]]) {
    if (beforeAt > nextBefore || afterAt > nextAfter) {
      const from = nextBefore < beforeTokens.length ? beforeTokens[nextBefore].s : before.length;
      const to = beforeAt > nextBefore ? beforeTokens[beforeAt - 1].e : from;
      const text =
        afterAt > nextAfter
          ? after.slice(afterTokens[nextAfter].s, afterTokens[afterAt - 1].e)
          : '';
      ops.push({ from, to, text });
    }
    nextBefore = beforeAt + 1;
    nextAfter = afterAt + 1;
  }
  return ops;
}

// two ops separated by punctuation or one short word become ONE readable redline:
// 'one (1) year' -> 'two (2) years'
function mergeClose(ops: Op[], before: string): Op[] {
  const merged: Op[] = [];
  for (const op of ops) {
    const prev = merged.length ? merged[merged.length - 1] : undefined;
    const gap = prev ? before.slice(prev.to, op.from) : '';
    const words = gap.match(/[A-Za-z0-9]+/g) ?? [];
    const isSmallGap =
      !gap.includes('\n') &&
      gap.length <= 6 &&
      (words.length === 0 || (words.length === 1 && words[0].length <= 3));
    if (prev && isSmallGap) {
      prev.text = prev.text + gap + op.text;
      prev.to = op.to;
    } else merged.push({ ...op });
  }
  return merged;
}

// full-width pairs too: contracts drafted in CJK locales write "ten（10）"
const CLOSER: Record<string, string> = { '(': ')', '[': ']', '{': '}', '（': '）', '［': '］', '｛': '｝' };
const OPENER: Record<string, string> = Object.fromEntries(Object.entries(CLOSER).map(([open, close]) => [close, open]));

// the brackets an edit's struck text opens and does not close, innermost last, and the closers
// it has with no opener before them, in order
function openBrackets(text: string): { opens: string[]; strayClosers: string[] } {
  const opens: string[] = [];
  const strayClosers: string[] = [];
  for (const char of text) {
    if (CLOSER[char]) opens.push(char);
    else if (OPENER[char]) {
      if (opens.length && opens[opens.length - 1] === OPENER[char]) opens.pop();
      else strayClosers.push(char);
    }
  }
  return { opens, strayClosers };
}

/**
 * A bracket pair is one unit: an edit that strikes '(' and stops at the ')' right after it takes
 * the ')' in too, on both sides, so 'ten (10' -> 'three (3' with the ')' left standing becomes
 * 'ten (10)' -> 'three (3)'. The same at the start for a ')' whose '(' sits just before the edit.
 * Only brackets the before text has right at the edit's edge are taken; the clause reads the same.
 */
function closeBrackets(ops: Op[], before: string): Op[] {
  return ops.map((op) => {
    if (op.from === op.to) return op;
    const { opens, strayClosers } = openBrackets(before.slice(op.from, op.to));
    let { from, to, text } = op;
    while (opens.length && before[to] === CLOSER[opens[opens.length - 1]]) {
      text += before[to];
      to += 1;
      opens.pop();
    }
    while (strayClosers.length && from > 0 && before[from - 1] === OPENER[strayClosers[0]]) {
      text = before[from - 1] + text;
      from -= 1;
      strayClosers.shift();
    }
    return { from, to, text };
  });
}

export interface DiffArgs {
  before: string;
  after: string;
  originalText: string;
}

/**
 * STEP 8: the smallest set of changes from BEFORE to AFTER, and the exact text the clause will
 * read once they are written (what STEP 12 checks against).
 */
export function diffOps({ before, after, originalText }: DiffArgs): {
  ops: Op[];
  expectedAfter: string;
} {
  // whitespace-only ops (the agent laid the clause out in other lines) change no wording
  let ops = rawOps(before, after).filter(
    (op) => !(before.slice(op.from, op.to).trim() === '' && op.text.trim() === ''),
  );
  // a bracket the merged edit opens is closed inside it; an edit it now touches joins it
  ops = mergeClose(closeBrackets(mergeClose(ops, before), before), before);
  // never TYPE a bare label ('21.', '(b)') the agent's original already had: Word numbers it
  const origSquash = squash(originalText);
  ops = ops.filter((op) => {
    const bare = op.text.trim().replace(/\s+/g, '');
    return !(
      before.slice(op.from, op.to).trim() === '' &&
      bare &&
      LABEL_RE.test(bare) &&
      origSquash.includes(bare)
    );
  });
  // new paragraphs only when AFTER really has more lines than BEFORE
  const addsParagraphs = (after.match(/\n/g) ?? []).length > (before.match(/\n/g) ?? []).length;
  if (!addsParagraphs) ops = ops.map((op) => ({ ...op, text: op.text.replace(/\n+/g, ' ') }));
  const expectedAfter = [...ops]
    .sort((left, right) => right.from - left.from)
    .reduce((text, op) => text.slice(0, op.from) + op.text + text.slice(op.to), before);
  return { ops, expectedAfter };
}
