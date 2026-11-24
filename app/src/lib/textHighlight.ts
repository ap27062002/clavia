// Finds a sentence of text (as the server read it from a signed file) across an ordered list
// of rendered text fragments ("spans" — a PDF text-layer `<span>`'s own text, or a DOCX
// render's text nodes, one entry per fragment, in reading order) and marks it in the DOM.
// Used by FileViewer (legal-repository-field.r.a-click-highlights-the-source-passage): a
// sentence may be split across several spans and lines, and the stored text may differ from
// the rendered text in whitespace, case or hyphen glyph, so matching is tolerant of all three —
// including a space one side has and the other lacks (LB-905: a PDF text layer can join two
// lines with no space, "information" + "received" → "informationreceived").

/** One contiguous run of a match inside a single span, as character offsets into THAT span's
 * own (un-normalised) text — so a caller can wrap exactly the matched characters. */
export interface MatchRange {
  /** index into the `spans` array passed to `findSentenceAcrossSpans` */
  index: number
  start: number
  end: number
}

// Unicode dash/hyphen glyphs a PDF or DOCX render may use in place of a plain "-".
const DASH_GLYPHS = /[‐‑‒–—−]/
// Curly and other quote glyphs: a file says "Party’s" where the server stored "Party's" (LB-905).
const SINGLE_QUOTES = /[‘’‚‛′`´]/
const DOUBLE_QUOTES = /[“”„‟″«»]/
// Characters a PDF text layer carries but nobody reads: soft hyphens and zero-width marks.
const INVISIBLE = /[\u00AD\u200B-\u200D\u2060\uFEFF]/

/** What one character of a file or a stored sentence counts as when matching: dashes as "-",
 * quote glyphs as ' or ", an ellipsis as "...", a ligature such as "ﬁ" as its letters, and an
 * invisible mark as nothing. Never changes a letter's case; the caller lowercases. */
function foldChar(ch: string): string {
  if (INVISIBLE.test(ch)) return ''
  if (DASH_GLYPHS.test(ch)) return '-'
  if (SINGLE_QUOTES.test(ch)) return "'"
  if (DOUBLE_QUOTES.test(ch)) return '"'
  if (ch === '…') return '...'
  // ligatures and other compatibility forms (ﬁ ﬂ ﬀ ﬃ ﬄ ﬅ ﬆ, full-width letters) spell out
  const code = ch.charCodeAt(0)
  if (code >= 0xfb00 && code <= 0xfb06) return ch.normalize('NFKC')
  return ch
}

/** How strictly `buildNormalizedMap` keeps the text: words space-for-space; with no spaces at
 * all (a line the file joins with none); or with no spaces and no hyphens either (a word the
 * file breaks at a line end, "confiden-" + "tiality", stored whole). */
type Strictness = 'spaced' | 'no-spaces' | 'no-hyphens'

interface SourceLoc {
  spanIndex: number
  charIndex: number
}

/** Lowercases, folds dash glyphs to "-", and collapses any run of whitespace (including
 * across span boundaries) to a single space, trimming the ends — or, with `dropSpaces`, drops
 * every whitespace character and span boundary altogether. Returns the normalised text
 * together with a map from each of ITS characters back to where that character came from in
 * the original spans — the only way to later wrap the original, un-normalised text. */
function buildNormalizedMap(spans: string[], strictness: Strictness = 'spaced'): { text: string; map: SourceLoc[] } {
  const dropSpaces = strictness !== 'spaced'
  const dropHyphens = strictness === 'no-hyphens'
  let text = ''
  const map: SourceLoc[] = []
  let lastWasSpace = true // collapses leading whitespace too
  spans.forEach((raw, spanIndex) => {
    // A PDF's text content (react-pdf/pdf.js) often splits a sentence across spans at a line
    // break with NO whitespace character at all on either side — two spans ending "...during
    // the" and starting "twelve months..." would otherwise glue into "...during thetwelve...",
    // never matching a needle that has a space there. Treat every span boundary as a potential
    // word break: skipped (via `lastWasSpace`) when the previous span already ended on one, so
    // this never adds a second space where a real one is already there.
    if (spanIndex > 0 && !lastWasSpace && !dropSpaces) {
      text += ' '
      map.push({ spanIndex, charIndex: 0 })
      lastWasSpace = true
    }
    // by UTF-16 index, so `charIndex` agrees with the span's own offsets; a character that
    // folds to several (an ellipsis, a ligature) maps each of them back to itself
    for (let charIndex = 0; charIndex < raw.length; charIndex += 1) {
      const ch = raw[charIndex]
      if (/\s/.test(ch)) {
        if (lastWasSpace || dropSpaces) continue
        text += ' '
        map.push({ spanIndex, charIndex })
        lastWasSpace = true
        continue
      }
      for (const f of foldChar(ch)) {
        if (dropHyphens && f === '-') continue
        text += f.toLowerCase()
        map.push({ spanIndex, charIndex })
        lastWasSpace = false
      }
    }
  })
  while (text.endsWith(' ')) {
    text = text.slice(0, -1)
    map.pop()
  }
  return { text, map }
}

/** Where `needle` sits in `spans` once both are normalised the same way, or null — its first
 * place, or with `last` its last one. */
function locate(spans: string[], needle: string, strictness: Strictness, last = false): SourceLoc[] | null {
  const needleNorm = buildNormalizedMap([needle], strictness).text
  if (!needleNorm) return null
  const { text, map } = buildNormalizedMap(spans, strictness)
  const at = last ? text.lastIndexOf(needleNorm) : text.indexOf(needleNorm)
  if (at === -1) return null
  return map.slice(at, at + needleNorm.length)
}

/** Finds `needle` across `spans`, tolerating different whitespace, case and dash glyphs on
 * either side. Returns one `MatchRange` per span the match touches (in order), or `null` when
 * `needle` is empty or not found anywhere in `spans`. Words are matched space-for-space first;
 * only when that finds nothing are spaces ignored entirely (LB-905), so a passage whose lines
 * the file joins with no space is still found — and the first, stricter match always wins. */
export function findSentenceAcrossSpans(spans: string[], needle: string, opts: { last?: boolean } = {}): MatchRange[] | null {
  const last = opts.last ?? false
  const touched =
    locate(spans, needle, 'spaced', last) ?? locate(spans, needle, 'no-spaces', last) ?? locate(spans, needle, 'no-hyphens', last)
  if (!touched) return null
  return toRanges(touched)
}

/** One `MatchRange` per span the located characters touch, in order. */
function toRanges(touched: SourceLoc[]): MatchRange[] {
  const ranges: MatchRange[] = []
  for (const loc of touched) {
    const last = ranges[ranges.length - 1]
    // Collapsed runs of whitespace leave gaps in `charIndex` between two normalised characters
    // that came from the SAME span (the skipped characters are themselves just more
    // whitespace) — stay on one range for that span rather than splitting on every such gap.
    if (last && last.index === loc.spanIndex) {
      last.end = loc.charIndex + 1
    } else {
      ranges.push({ index: loc.spanIndex, start: loc.charIndex, end: loc.charIndex + 1 })
    }
  }
  return ranges
}

// A needle shorter than this (letters and digits) is never matched loosely: a few characters
// can be "found" almost anywhere once some may differ.
const APPROX_MIN_LENGTH = 12
// How many of the needle's letters and digits may be misread, left out or added, as a share of
// its length, for a loose match to still count.
const APPROX_MAX_ERRORS = 0.15

const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u

/** Like `findSentenceAcrossSpans`, but also accepts a passage where some characters differ —
 * for words read off a scan (LB-905), where the browser's reading of the page and the server's
 * own reading rarely agree to the letter ("1" for "l", a quote mark dropped, "rn" for "m").
 * Tries the exact match first; only then compares letters and digits alone (no spaces,
 * punctuation or case) and takes the closest stretch of `spans` within `APPROX_MAX_ERRORS` of
 * the needle's length in edits (Sellers' approximate search; the earliest one on a tie).
 * With `last`, the latest stretch of the fewest edits instead. Returns one `MatchRange` per span
 * the match touches, in order, or `null`. */
export function findSentenceApprox(spans: string[], needle: string, opts: { last?: boolean } = {}): MatchRange[] | null {
  const exact = findSentenceAcrossSpans(spans, needle, opts)
  if (exact) return exact
  const pattern = [...needle.toLowerCase()].filter((ch) => LETTER_OR_DIGIT.test(ch))
  if (pattern.length < APPROX_MIN_LENGTH) return null
  const text: string[] = []
  const map: SourceLoc[] = []
  spans.forEach((raw, spanIndex) => {
    // by UTF-16 index, not by code point, so `charIndex` agrees with the span's own offsets
    for (let charIndex = 0; charIndex < raw.length; charIndex += 1) {
      const ch = raw[charIndex].toLowerCase()
      if (!LETTER_OR_DIGIT.test(ch)) continue
      text.push(ch)
      map.push({ spanIndex, charIndex })
    }
  })
  const m = pattern.length
  const maxErrors = Math.floor(m * APPROX_MAX_ERRORS)
  // cost[i]: fewest edits to match pattern[0..i) ending at the current text position;
  // from[i]: where in `text` that match starts. A match may start anywhere, so row 0 costs 0.
  let cost = Array.from({ length: m + 1 }, (_, i) => i)
  let from = new Array<number>(m + 1).fill(0)
  let best = { errors: maxErrors + 1, start: -1, end: -1 }
  for (let j = 1; j <= text.length; j += 1) {
    const nextCost = [0]
    const nextFrom = [j]
    for (let i = 1; i <= m; i += 1) {
      const swap = cost[i - 1] + (pattern[i - 1] === text[j - 1] ? 0 : 1)
      const skipText = cost[i] + 1
      const skipPattern = nextCost[i - 1] + 1
      if (swap <= skipText && swap <= skipPattern) {
        nextCost.push(swap)
        nextFrom.push(from[i - 1])
      } else if (skipText <= skipPattern) {
        nextCost.push(skipText)
        nextFrom.push(from[i])
      } else {
        nextCost.push(skipPattern)
        nextFrom.push(nextFrom[i - 1])
      }
    }
    cost = nextCost
    from = nextFrom
    // the earliest closest stretch, or with `last` the latest one
    if (opts.last ? cost[m] <= best.errors : cost[m] < best.errors) best = { errors: cost[m], start: from[m], end: j }
  }
  if (best.start < 0 || best.end <= best.start) return null
  const ranges: MatchRange[] = []
  for (const loc of map.slice(best.start, best.end)) {
    const last = ranges[ranges.length - 1]
    if (last && last.index === loc.spanIndex) last.end = loc.charIndex + 1
    else ranges.push({ index: loc.spanIndex, start: loc.charIndex, end: loc.charIndex + 1 })
  }
  return ranges
}

/** The spans' own characters a match covers, one span's part after another with a space
 * between — the words to mark on a page as the file itself spells them, so a page found by a
 * loose or split match is marked by an exact search for its own text. */
export function textOfRanges(spans: string[], ranges: MatchRange[]): string {
  return ranges.map((r) => (spans[r.index] ?? '').slice(r.start, r.end)).join(' ').replace(/\s+/g, ' ').trim()
}

// How near a page's end a split passage's first part must end, and how near the next page's
// start its second part must begin, in text fragments — room for a page number, a footer or a
// running head between them, never a match from the middle of a page.
const PAGE_EDGE_SPANS = 8

/** A passage that starts at the end of one page and ends at the start of the next (LB-905:
 * "Late amounts carry / interest at two percent..."): the longest first part of `needle`, cut
 * between two words, that `find` places near the end of `head`, with the rest near the start of
 * `tail`. Returns each part's ranges in its own page's spans, or null. */
export function findAcrossPageBreak(
  head: string[],
  tail: string[],
  needle: string,
  find: (spans: string[], needle: string, opts?: { last?: boolean }) => MatchRange[] | null = findSentenceAcrossSpans,
): { head: MatchRange[]; tail: MatchRange[] } | null {
  const words = needle.trim().split(/\s+/)
  if (words.length < 2 || !head.length || !tail.length) return null
  // every cut that works, keeping the one whose second part starts earliest on the next page: a
  // loose match can stretch the first part over a word that really sits on the next page, and
  // the earliest start puts that word back where it is; on a tie, the longer first part
  let best: { head: MatchRange[]; tail: MatchRange[]; at: number } | null = null
  for (let i = words.length - 1; i >= 1; i -= 1) {
    const headHit = find(head, words.slice(0, i).join(' '), { last: true })
    if (!headHit || headHit[headHit.length - 1]!.index < head.length - PAGE_EDGE_SPANS) continue
    const tailHit = find(tail, words.slice(i).join(' '))
    if (!tailHit || tailHit[0]!.index >= PAGE_EDGE_SPANS) continue
    const at = tailHit[0]!.index * 1e6 + tailHit[0]!.start
    if (!best || at < best.at) best = { head: headHit, tail: tailHit, at }
  }
  return best && { head: best.head, tail: best.tail }
}

const MARK_CLASS = 'fv-hl bg-warning-subtle text-warning-subtle-foreground rounded-[2px]'

/** Removes every mark this module added inside `container`, restoring plain text nodes. */
export function clearHighlight(container: HTMLElement | null | undefined): void {
  if (!container) return
  container.querySelectorAll('mark.fv-hl').forEach((mark) => {
    const parent = mark.parentNode
    if (!parent) return
    parent.replaceChild(document.createTextNode(mark.textContent ?? ''), mark)
  })
  container.normalize()
}

/** Clears any previous highlight inside `container`, then finds `target` among its text nodes
 * (in document order; its last place with `last`) and wraps the matched characters in
 * `<mark class="fv-hl …">`, scrolling the first mark into view (`block: 'center'`) unless
 * `scroll` is false. A falsy `target` only clears. Returns whether a match was found and marked. */
export function applyHighlightToContainer(
  container: HTMLElement | null | undefined,
  target: string,
  opts: { last?: boolean; scroll?: boolean } = {},
): boolean {
  clearHighlight(container)
  if (!container || !target) return false
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) nodes.push(node as Text)
  const texts = nodes.map((n) => n.textContent ?? '')
  const ranges = findSentenceAcrossSpans(texts, target, { last: opts.last })
  if (!ranges) return false
  let first: HTMLElement | null = null
  for (const range of ranges) {
    const textNode = nodes[range.index]
    const parent = textNode?.parentNode
    if (!textNode || !parent) continue
    const full = textNode.textContent ?? ''
    const before = full.slice(0, range.start)
    const matched = full.slice(range.start, range.end)
    const after = full.slice(range.end)
    const mark = document.createElement('mark')
    mark.className = MARK_CLASS
    mark.textContent = matched
    const frag = document.createDocumentFragment()
    if (before) frag.appendChild(document.createTextNode(before))
    frag.appendChild(mark)
    if (after) frag.appendChild(document.createTextNode(after))
    parent.replaceChild(frag, textNode)
    if (!first) first = mark
  }
  if (opts.scroll !== false) first?.scrollIntoView({ block: 'center' })
  return first !== null
}
