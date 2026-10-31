import { fold } from '../../text/normalize';
import { type Token, tokenize } from '../../text/tokens';

export interface AlignToken extends Token {
  /** A paragraph or line break, kept as its own token so the alignment sees it crossed. */
  br?: boolean;
}

export const MAX_ALIGN_CELLS = 8e6;

/** Tokens without spaces; a line break becomes its own '\n' token. */
export function noSpace(text: string): AlignToken[] {
  return tokenize(text)
    .filter((token) => !token.ws || token.t.includes('\n'))
    .map((token) => (token.ws ? { ...token, t: '\n', br: true } : token));
}

/** The comparison key: blanks of any length are equal. */
export function alignKey(token: Token): string {
  return token.filler ? `_${token.t[0]}` : fold(token.t).toLowerCase();
}

// word match +2, punctuation or break match +1, mismatch -1
export function matchScore(query: AlignToken, doc: AlignToken): number {
  if (alignKey(query) !== alignKey(doc)) return -1;
  if (query.br || query.filler) return 1;
  return /^[A-Za-z0-9À-ɏ]/.test(query.t) ? 2 : 1;
}

// crossing a document paragraph break the clause lacks costs -3, so a lone '.' in the NEXT
// paragraph is never worth absorbing; blanks cost nothing to skip
export function skipDoc(doc: AlignToken): number {
  if (doc.br) return -3;
  return doc.filler ? 0 : -1;
}

export function skipQuery(query: AlignToken): number {
  return query.filler ? 0 : -1;
}

export interface Alignment {
  /** The best local score. */
  best: number;
  /** Matched (query, doc) token index pairs in order, line breaks excluded. */
  queryIdx: number[];
  docIdx: number[];
}

interface AlignArgs {
  query: AlignToken[];
  doc: AlignToken[];
  /** Ties go to the copy inside the paragraph STEP 6 chose. */
  inAnchor: (docEnd: number) => boolean;
}

/**
 * Smith-Waterman local alignment: the tightest stretch of the document that matches the query, so
 * a one-sentence clause inside a long paragraph maps to that sentence only.
 */
export function localAlign({ query, doc, inAnchor }: AlignArgs): Alignment {
  const width = doc.length + 1;
  const table = new Int32Array((query.length + 1) * width);
  let best = 0;
  let bestRow = 0;
  let bestCol = 0;
  for (let row = 1; row <= query.length; row++) {
    for (let col = 1; col <= doc.length; col++) {
      const value = Math.max(
        0,
        table[(row - 1) * width + col - 1] + matchScore(query[row - 1], doc[col - 1]),
        table[(row - 1) * width + col] + skipQuery(query[row - 1]),
        table[row * width + col - 1] + skipDoc(doc[col - 1]),
      );
      table[row * width + col] = value;
      if (value > best || (value === best && value > 0 && inAnchor(col) && !inAnchor(bestCol))) {
        best = value;
        bestRow = row;
        bestCol = col;
      }
    }
  }
  return { best, ...traceBack({ table, width, query, doc, row: bestRow, col: bestCol }) };
}

interface TraceArgs {
  table: Int32Array;
  width: number;
  query: AlignToken[];
  doc: AlignToken[];
  row: number;
  col: number;
}

function traceBack({ table, width, query, doc, row, col }: TraceArgs) {
  const queryIdx: number[] = [];
  const docIdx: number[] = [];
  let atRow = row;
  let atCol = col;
  while (atRow > 0 && atCol > 0 && table[atRow * width + atCol] > 0) {
    const here = table[atRow * width + atCol];
    const queryToken = query[atRow - 1];
    const docToken = doc[atCol - 1];
    if (here === table[(atRow - 1) * width + atCol - 1] + matchScore(queryToken, docToken)) {
      if (alignKey(queryToken) === alignKey(docToken) && !docToken.br) {
        queryIdx.unshift(atRow - 1);
        docIdx.unshift(atCol - 1);
      }
      atRow--;
      atCol--;
    } else if (here === table[(atRow - 1) * width + atCol] + skipQuery(queryToken)) atRow--;
    else atCol--;
  }
  return { queryIdx, docIdx };
}
