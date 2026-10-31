import { invisible, oneLine } from '../../text/normalize';

/** One space-separated Word word: its displayed text, and its clean text when it has redlines. */
export interface WordText {
  displayed: string;
  reviewed?: string;
}

/** A Word word placed in BEFORE. `clean` = it carries no pending redline. */
export interface MappedWord {
  from: number;
  to: number;
  wordIndex: number;
  clean: boolean;
}

/** A stretch of BEFORE no word could be matched to; phantom when no Word word covers it. */
export interface Gap {
  from: number;
  to: number;
  words: number[];
  phantom: boolean;
}

export interface ParagraphLayout {
  /** Where each region paragraph starts in BEFORE, and its clean length. */
  starts: number[];
  lengths: number[];
}

interface MapArgs {
  before: string;
  layout: ParagraphLayout;
  /** Per region paragraph, its words in order. */
  words: WordText[][];
}

export interface WordMap {
  /** Per paragraph; null when no word matched at all (that paragraph is rewritten whole). */
  words: (MappedWord[] | null)[];
  gaps: Gap[][];
}

const cleanOf = (value: string) => invisible(oneLine(value.replace(/\r/g, ' ')));

function mapParagraph(before: string, start: number, length: number, texts: WordText[]) {
  const words: MappedWord[] = [];
  const gaps: Gap[] = [];
  const end = start + length;
  let cursor = start;
  let pending: number[] = [];
  let pendingLen = 0; // their displayed length bounds how far a match may skip
  texts.forEach((word, wordIndex) => {
    const text = cleanOf(word.reviewed ?? word.displayed);
    if (!text) return; // entirely struck through
    const at = before.indexOf(text, cursor);
    const skipped = at < 0 ? '' : before.slice(cursor, at);
    // only spaces skipped, or unmatched words / a short leading label explain what was
    const okSkip =
      at >= 0 &&
      at + text.length <= end &&
      (skipped.trim() === '' ||
        (pending.length > 0 && skipped.length <= pendingLen + 2) ||
        (words.length === 0 && skipped.length <= 12));
    if (!okSkip) {
      pending.push(wordIndex);
      pendingLen += word.displayed.length + 1;
      return;
    }
    if (skipped.trim() !== '') {
      gaps.push({ from: cursor, to: at, words: pending, phantom: pending.length === 0 });
    }
    pending = [];
    pendingLen = 0;
    words.push({
      from: at,
      to: at + text.length,
      wordIndex,
      clean: invisible(oneLine(word.displayed)) === text,
    });
    cursor = at + text.length;
  });
  if (before.slice(cursor, end).trim() !== '') {
    gaps.push({ from: cursor, to: end, words: pending, phantom: pending.length === 0 });
  }
  return { words: words.length ? words : null, gaps };
}

/**
 * STEP 9: every Word word of the region placed in BEFORE. Word counts struck-through text as
 * part of the word ('Albertathe'), so the clean text places it: law@0-3, of@4-6, the@7-10.
 */
export function mapWords({ before, layout, words }: MapArgs): WordMap {
  const mapped = words.map((texts, para) =>
    mapParagraph(before, layout.starts[para], layout.lengths[para], texts),
  );
  return { words: mapped.map((entry) => entry.words), gaps: mapped.map((entry) => entry.gaps) };
}

/** The 'map' trace: words matched per paragraph, then each gap as count@offset (P = phantom). */
export function mapTrace(map: WordMap, layout: ParagraphLayout): string {
  return map.words
    .map((words, para) => {
      const gaps = map.gaps[para];
      const gapText = gaps.length
        ? `/gap${gaps.map((gap) => `${gap.phantom ? 'P' : String(gap.words.length)}@${String(gap.from - layout.starts[para])}`).join(',')}`
        : '';
      return `${words ? String(words.length) : 'x'}${gapText}`;
    })
    .join(' ');
}
