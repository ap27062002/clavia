import { cleanSpaces, invisible, oneLine } from '@/word/engine/text/normalize';

import type { TextStyle } from '../docsApi';

/** One UTF-16 code unit of a paragraph, at its document index, with the suggestions on it. */
export interface Unit {
  at: number;
  ch: string;
  ins: string[];
  del: string[];
  style?: TextStyle;
  /** An image, a chip or a footnote mark: index space, no words. */
  object?: boolean;
}

/** A view's text, cleaned as the Word engine cleans a paragraph, and where each character sits. */
export interface ViewText {
  text: string;
  /** spans[k] is the document range [from, to) character k of `text` stands for. */
  spans: [number, number][];
  /**
   * The cleaned text equals the Word engine's own cleaning of the same raw text, so every offset
   * maps back. False only for a run of characters the mapping cannot follow; an edit there refuses.
   */
  exact: boolean;
}

export type Show = (unit: Unit) => boolean;

/** As the document reads now: Google's "suggestions accepted" preview, Word's reviewed "Current". */
export const showCurrent: Show = (unit) => !unit.object && unit.del.length === 0;
/** Every word, struck and inserted: Word's `paragraph.text`. */
export const showDisplay: Show = (unit) => !unit.object;
/** Before any suggestion: Google's "without suggestions" preview. */
export const showOriginal: Show = (unit) => !unit.object && unit.ins.length === 0;

/**
 * The current view with these suggestions taken back out, as it read before they were made: their
 * insertions hidden, the words they strike shown. Every other suggestion reads as in `showCurrent`.
 */
export function showWithout(ids: ReadonlySet<string>): Show {
  return (unit) =>
    !unit.object && !unit.ins.some((id) => ids.has(id)) && unit.del.every((id) => ids.has(id));
}

const spaceCache = new Map<string, boolean>();

// a character the Word engine's cleanSpaces turns into a space; asked of cleanSpaces itself, so
// the two can never disagree about which odd spaces count
function isSpace(ch: string): boolean {
  if (ch === '\n' || ch === '\r') return true;
  let known = spaceCache.get(ch);
  if (known === undefined) {
    known = cleanSpaces(`a${ch}b`) === 'a b';
    spaceCache.set(ch, known);
  }
  return known;
}

const isInvisible = (ch: string) => !isSpace(ch) && invisible(ch) === '';

interface Piece {
  ch: string;
  from: number;
  to: number;
}

/**
 * The shown units as one cleaned line, `invisible(oneLine(raw))` as the Word engine reads a
 * paragraph, keeping where each character came from. A run of spaces is one space standing for
 * the whole run; a zero-width mark is dropped and its index joins the character before it.
 */
export function viewText(units: Unit[], show: Show): ViewText {
  const shown = units.filter(show);
  const pieces: Piece[] = [];
  for (const unit of shown) {
    const last = pieces[pieces.length - 1];
    if (isSpace(unit.ch)) {
      if (last?.ch === ' ') {
        // the run's first space stands for it; only an unbroken run widens its span
        if (last.to === unit.at) last.to = unit.at + 1;
        continue;
      }
      pieces.push({ ch: ' ', from: unit.at, to: unit.at + 1 });
    } else pieces.push({ ch: unit.ch, from: unit.at, to: unit.at + 1 });
  }
  while (pieces[0]?.ch === ' ') pieces.shift();
  while (pieces[pieces.length - 1]?.ch === ' ') pieces.pop();
  const kept: Piece[] = [];
  for (const piece of pieces) {
    if (!isInvisible(piece.ch)) {
      kept.push(piece);
      continue;
    }
    const last = kept[kept.length - 1];
    if (last && last.to === piece.from) last.to = piece.to;
  }
  const text = kept.map((piece) => piece.ch).join('');
  const raw = shown.map((unit) => unit.ch).join('');
  return {
    text,
    spans: kept.map((piece) => [piece.from, piece.to]),
    exact: text === invisible(oneLine(raw)),
  };
}

/** The view's raw characters, uncleaned: what a restore writes back. */
export function rawText(units: Unit[], show: Show): string {
  return units
    .filter(show)
    .map((unit) => unit.ch)
    .join('');
}
