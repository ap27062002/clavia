import { fold, invisible, squash } from '../text/normalize';

// The undo's own text helpers. They differ from the shared ones on purpose and must not be
// swapped for them: the undo's whitespace class includes U+00A0 and always yields a plain space.

const UNDO_SPACES = /[\u00a0\u2000-\u200b\u202f\u205f\t\v\f ]+/g;
const COLLAPSE_SPACES = /[\s\u00a0\u2000-\u200b\u202f\u205f]+/g;

export function cleanSpacesUndo(value: unknown): string {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(UNDO_SPACES, ' ')
    .split('\n')
    .map((line) => line.trim())
    .join('\n');
}

export function oneLineUndo(value: unknown): string {
  return cleanSpacesUndo(value).replace(/\n+/g, ' ').trim();
}

/** Whitespace-, quote- and case-insensitive key for "is this the same text?". */
export function squashKey(value: string | undefined): string {
  return squash(String(value || '')).toLowerCase();
}

export function collapse(value: unknown): string {
  return invisible(String(value ?? ''))
    .replace(/\r/g, ' ')
    .replace(COLLAPSE_SPACES, ' ')
    .trim();
}

/** A placeholder ('null', 'none', ...) reads as empty; anything else has its whitespace collapsed. */
export function cleanValue(value: unknown): string {
  if (
    value === null ||
    value === undefined ||
    /^(null|undefined|none)$/i.test(String(value).trim())
  ) {
    return '';
  }
  return String(value).replace(/\s+/g, ' ').trim();
}

/** Words AND punctuation marks: 'misuse, prompt' -> misuse , prompt. */
export function marks(value: string): string[] {
  return (
    fold(String(value))
      .toLowerCase()
      .match(/[a-z0-9]+|[^\sa-z0-9]/g) ?? []
  );
}

const MAX_CELLS = 8e6;

/**
 * LCS length that answers the shared head + tail only when the middle is too large, where the
 * shared `lcsLen` throws. The undo scores every paragraph with it and must never throw.
 */
export function lcsLenCapped(left: string[], right: string[]): number {
  let prefix = 0;
  while (prefix < left.length && prefix < right.length && left[prefix] === right[prefix]) prefix++;
  let suffix = 0;
  while (
    suffix < left.length - prefix &&
    suffix < right.length - prefix &&
    left[left.length - 1 - suffix] === right[right.length - 1 - suffix]
  ) {
    suffix++;
  }
  const rows = left.length - prefix - suffix;
  const columns = right.length - prefix - suffix;
  const shared = prefix + suffix;
  if (rows <= 0 || columns <= 0 || rows * columns > MAX_CELLS) return shared;
  const width = columns + 1;
  const table = new Uint16Array((rows + 1) * width);
  for (let row = rows - 1; row >= 0; row--) {
    for (let column = columns - 1; column >= 0; column--) {
      table[row * width + column] =
        left[prefix + row] === right[prefix + column]
          ? table[(row + 1) * width + column + 1] + 1
          : Math.max(table[(row + 1) * width + column], table[row * width + column + 1]);
    }
  }
  return shared + table[0];
}
