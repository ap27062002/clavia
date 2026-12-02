import type { Bullet, List, NestingLevel } from '../docsApi';

// Google gives each list level its pattern ('%0.%1.') and glyph type, never the number it draws:
// the number is counted here, paragraph by paragraph, as Word's `listItem.listString` answers it.

const ROMAN: [number, string][] = [
  [1000, 'm'],
  [900, 'cm'],
  [500, 'd'],
  [400, 'cd'],
  [100, 'c'],
  [90, 'xc'],
  [50, 'l'],
  [40, 'xl'],
  [10, 'x'],
  [9, 'ix'],
  [5, 'v'],
  [4, 'iv'],
  [1, 'i'],
];

function roman(value: number): string {
  let rest = value;
  let out = '';
  for (const [size, letters] of ROMAN) {
    while (rest >= size) {
      out += letters;
      rest -= size;
    }
  }
  return out;
}

// 1 a, 26 z, 27 aa: Google's and Word's lettered lists both repeat the letter past z
function alpha(value: number): string {
  const letter = String.fromCharCode(97 + ((value - 1) % 26));
  return letter.repeat(Math.floor((value - 1) / 26) + 1);
}

/** One level's counter as its glyph type writes it. */
export function glyph(value: number, type: string | undefined): string {
  switch (type) {
    case 'DECIMAL':
      return String(value);
    case 'ZERO_DECIMAL':
      return value < 10 ? `0${String(value)}` : String(value);
    case 'ALPHA':
      return alpha(value);
    case 'UPPER_ALPHA':
      return alpha(value).toUpperCase();
    case 'ROMAN':
      return roman(value);
    case 'UPPER_ROMAN':
      return roman(value).toUpperCase();
    default:
      return '';
  }
}

const isNumbered = (level: NestingLevel | undefined) =>
  Boolean(level?.glyphType) && level?.glyphType !== 'NONE' && level?.glyphType !== 'GLYPH_TYPE_UNSPECIFIED';

/** A level's pattern filled in with every level's counter: '%0.%1.' with [2, 1] is '2.1.'. */
export function fillPattern(levels: NestingLevel[], counters: number[], level: number): string {
  const own = levels[level];
  if (!isNumbered(own)) return own?.glyphSymbol ?? '';
  const pattern = own?.glyphFormat ?? `%${String(level)}.`;
  return pattern.replace(/%(\d+)/g, (_match, at: string) => {
    const index = Number(at);
    return glyph(counters[index] ?? levels[index]?.startNumber ?? 1, levels[index]?.glyphType);
  });
}

interface Numbered {
  tabId: string;
  bullet?: Bullet;
}

/**
 * The number drawn before each paragraph, '' for one in no list. A list counts on across the
 * paragraphs between its items, as Google draws it; a deeper level starts again under each new
 * item above it.
 */
export function sectionNumbers(
  paragraphs: Numbered[],
  lists: Map<string, Record<string, List>>,
): string[] {
  const counters = new Map<string, number[]>();
  return paragraphs.map((paragraph) => {
    const listId = paragraph.bullet?.listId;
    if (!listId) return '';
    const levels = lists.get(paragraph.tabId)?.[listId]?.listProperties?.nestingLevels ?? [];
    const level = paragraph.bullet?.nestingLevel ?? 0;
    const key = `${paragraph.tabId}\u0000${listId}`;
    const count = counters.get(key) ?? [];
    const start = levels[level]?.startNumber ?? 1;
    count[level] = count[level] === undefined ? start : count[level] + 1;
    count.length = level + 1;
    for (let above = 0; above < level; above++) {
      if (count[above] === undefined) count[above] = levels[above]?.startNumber ?? 1;
    }
    counters.set(key, count);
    return fillPattern(levels, count, level);
  });
}
