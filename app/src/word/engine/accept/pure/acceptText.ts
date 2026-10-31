// The accept script's own text helpers. They differ from ../../text on purpose: this fold also
// turns odd spaces into plain ones, words keep an apostrophe suffix, and the LCS has no prefix
// shortcut, so the matched pairs (and every window built from them) stay exactly as before.

const INVISIBLE_CHAR = /[\u00ad\u200b-\u200f\u2060\ufeff]/;
const WORD_RE = /[a-z0-9\u00c0-\uffff]+(?:'[a-z]+)?/gi;
const MAX_PAIR_CELLS = 4e6;

/** Curly quotes, dashes and odd spaces to plain ones; the output has the input's length. */
export function foldForAccept(value: unknown): string {
  return String(value ?? '')
    .replace(/[\u2018\u2019\u201a\u201b\u2032\u02bc]/g, "'")
    .replace(/[\u201c\u201d\u201e\u201f\u2033]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/[\u00a0\u2000-\u200a\u202f\u205f\t]/g, ' ');
}

/** What "reads the same" means when two Word texts are compared. */
export function normForAccept(value: unknown): string {
  return (
    foldForAccept(String(value ?? '').replace(/[\u00ad\u200b-\u200f\u2060\ufeff]/g, ''))
      // \u0007 is Word's table-cell mark
      // oxlint-disable-next-line no-control-regex
      .replace(/[\r\n\v\f\u0007]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export interface WordAt {
  word: string;
  start: number;
  end: number;
}

/**
 * The words of a string with their raw offsets. `cuts` are offsets where a word must break even
 * without a space: Word shows a deletion glued to the insertion after it ("Albertathe State").
 */
export function tokensAt(raw: unknown, cuts?: number[]): WordAt[] {
  const source = String(raw ?? '');
  const cutSet = cuts?.length ? new Set(cuts) : null;
  let clean = '';
  const offsets: number[] = [];
  for (let index = 0; index < source.length; index++) {
    if (cutSet?.has(index)) {
      clean += ' ';
      offsets.push(index);
    }
    if (INVISIBLE_CHAR.test(source[index])) continue;
    clean += source[index];
    offsets.push(index);
  }
  return [...foldForAccept(clean).matchAll(WORD_RE)].map((match) => ({
    word: match[0].toLowerCase(),
    start: offsets[match.index],
    end: offsets[match.index + match[0].length - 1] + 1,
  }));
}

export function wordsOf(value: unknown): string[] {
  return tokensAt(value).map((token) => token.word);
}

export function lcsLength(left: string[], right: string[]): number {
  if (!left.length || !right.length) return 0;
  let previous = new Uint16Array(right.length + 1);
  let row = new Uint16Array(right.length + 1);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex++) {
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex++) {
      row[rightIndex] =
        left[leftIndex - 1] === right[rightIndex - 1]
          ? previous[rightIndex - 1] + 1
          : Math.max(previous[rightIndex], row[rightIndex - 1]);
    }
    [previous, row] = [row, previous];
  }
  return previous[right.length];
}

/** The matched index pairs of the longest common subsequence; none for an oversized pair. */
export function lcsMatches(left: string[], right: string[]): [number, number][] {
  const rows = left.length;
  const columns = right.length;
  if (!rows || !columns || rows * columns > MAX_PAIR_CELLS) return [];
  const width = columns + 1;
  const table = new Uint16Array((rows + 1) * width);
  for (let row = rows - 1; row >= 0; row--) {
    for (let column = columns - 1; column >= 0; column--) {
      table[row * width + column] =
        left[row] === right[column]
          ? table[(row + 1) * width + column + 1] + 1
          : Math.max(table[(row + 1) * width + column], table[row * width + column + 1]);
    }
  }
  const pairs: [number, number][] = [];
  let row = 0;
  let column = 0;
  while (row < rows && column < columns) {
    if (left[row] === right[column]) {
      pairs.push([row, column]);
      row++;
      column++;
    } else if (table[(row + 1) * width + column] >= table[row * width + column + 1]) row++;
    else column++;
  }
  return pairs;
}

/** A short, stable fingerprint: the storage key carries it instead of the document URL. */
export function hashText(value: unknown): string {
  const text = String(value ?? '');
  let hash = 0;
  // the exact 32-bit hash the page script keyed its stored copies with, so those copies still load
  for (let index = 0; index < text.length; index++) {
    // oxlint-disable-next-line no-bitwise
    hash = (hash * 31 + text.charCodeAt(index)) | 0;
  }
  // oxlint-disable-next-line no-bitwise
  return `${String(text.length)}:${(hash >>> 0).toString(36)}`;
}

/** Counts of each string, compared as multisets. */
export function sameBag(
  left: string[] | null | undefined,
  right: string[] | null | undefined,
): boolean {
  const count = (list: string[] | null | undefined) => {
    const counts = new Map<string, number>();
    (list ?? []).forEach((item) => {
      counts.set(item, (counts.get(item) ?? 0) + 1);
    });
    return counts;
  };
  const leftCounts = count(left);
  const rightCounts = count(right);
  if (leftCounts.size !== rightCounts.size) return false;
  return [...leftCounts].every(([item, total]) => rightCounts.get(item) === total);
}

/** A change key `type|author|text` without its author. */
export function withoutAuthor(list: string[] | null | undefined): string[] {
  return (list ?? []).map((entry) => {
    const parts = String(entry).split('|');
    return `${parts[0]}|${parts.slice(2).join('|')}`;
  });
}

/** "1 change" / "2 changes", for the reasons kept in the trace. */
export const countOf = (count: number, one: string, many?: string) =>
  `${String(count)} ${count === 1 ? one : (many ?? `${one}s`)}`;
