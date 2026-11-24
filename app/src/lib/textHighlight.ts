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
  // plain ASCII is never folded, save a backtick or an acute accent (the hot path of a long file)
  const c = ch.charCodeAt(0)
  if (c < 0x80 && c !== 0x60) return ch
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
      const ch = raw[charIndex]!
      const code = ch.charCodeAt(0)
      if (code === 32 || (code >= 9 && code <= 13) || (code > 127 && /\s/.test(ch))) {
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

// An ellipsis a reader puts where it left words out of a long passage ("The Borrower shall
// repay ... before or after judgment."): three dots or the one glyph, with a space on a side.
const LEFT_OUT = /\s*(?:\.\.\.|…)\s*/
// How far apart, in normalised characters, the parts around a left-out stretch may be.
const LEFT_OUT_MAX_GAP = 3000

/** A passage with words left out at an ellipsis: each part found in order on `spans`, each
 * within `LEFT_OUT_MAX_GAP` of the one before, and everything from the first part's start to
 * the last part's end matched (LB-905 round 4). Null when the needle has no ellipsis between
 * two parts, or a part is not found. */
export function findWithLeftOut(spans: string[], needle: string): MatchRange[] | null {
  const parts = needle.split(LEFT_OUT).map((p) => p.trim()).filter(Boolean)
  if (parts.length < 2) return null
  for (const strictness of ['spaced', 'no-spaces', 'no-hyphens'] as Strictness[]) {
    const { text, map } = buildNormalizedMap(spans, strictness)
    let start = -1
    let end = -1
    for (const part of parts) {
      const norm = buildNormalizedMap([part], strictness).text
      if (!norm) continue
      const at = text.indexOf(norm, end < 0 ? 0 : end)
      if (at === -1 || (end >= 0 && at - end > LEFT_OUT_MAX_GAP)) {
        start = -1
        break
      }
      if (start < 0) start = at
      end = at + norm.length
    }
    if (start >= 0) return toRanges(map.slice(start, end))
  }
  return null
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
/** The stretches of `text` a loose match of `pattern` with at most `maxErrors` edits can lie in,
 * so the edit search runs on them alone, not the whole file (LB-905 round 5: a long Word file
 * took over half a second a click). Cut into `maxErrors + 1` pieces, the pattern keeps at least
 * one piece intact in any such match, so every match lies around an exact place of a piece.
 * Overlapping stretches are joined; pieces too short to narrow anything give the whole text. */
function approxWindows(text: string, pattern: string, maxErrors: number): [number, number][] {
  const m = pattern.length
  const k = maxErrors + 1
  const len = Math.floor(m / k)
  if (len < 4) return [[0, text.length]]
  const spans: [number, number][] = []
  for (let p = 0; p < k; p += 1) {
    const off = p * len
    const piece = pattern.slice(off, p === k - 1 ? m : off + len)
    for (let at = text.indexOf(piece); at !== -1; at = text.indexOf(piece, at + 1))
      spans.push([Math.max(0, at - off - maxErrors), Math.min(text.length, at - off + m + maxErrors)])
  }
  spans.sort((a, b) => a[0] - b[0])
  const joined: [number, number][] = []
  for (const sp of spans) {
    const last = joined[joined.length - 1]
    if (last && sp[0] <= last[1]) last[1] = Math.max(last[1], sp[1])
    else joined.push([sp[0], sp[1]])
  }
  return joined
}

export function findSentenceApprox(spans: string[], needle: string, opts: { last?: boolean; exactTried?: boolean } = {}): MatchRange[] | null {
  if (!opts.exactTried) {
    const exact = findSentenceAcrossSpans(spans, needle, opts)
    if (exact) return exact
  }
  const pattern = [...needle.toLowerCase()].filter((ch) => LETTER_OR_DIGIT.test(ch))
  if (pattern.length < APPROX_MIN_LENGTH) return null
  const text: string[] = []
  const map: SourceLoc[] = []
  spans.forEach((raw, spanIndex) => {
    // by UTF-16 index, not by code point, so `charIndex` agrees with the span's own offsets
    for (let charIndex = 0; charIndex < raw.length; charIndex += 1) {
      const ch = raw[charIndex]!.toLowerCase()
      const c = ch.charCodeAt(0)
      if (c < 0x80 ? !((c >= 48 && c <= 57) || (c >= 97 && c <= 122)) : !LETTER_OR_DIGIT.test(ch)) continue
      text.push(ch)
      map.push({ spanIndex, charIndex })
    }
  })
  const m = pattern.length
  const maxErrors = Math.floor(m * APPROX_MAX_ERRORS)
  const T = text.join('')
  const P = pattern.join('')
  let best = { errors: maxErrors + 1, start: -1, end: -1 }
  // cost[i]: fewest edits to match pattern[0..i) ending at the current text position; from[i]:
  // where in `text` that match starts. A match may start anywhere, so row 0 costs 0.
  let cost = new Int32Array(m + 1)
  let next = new Int32Array(m + 1)
  let from = new Int32Array(m + 1)
  let nextFrom = new Int32Array(m + 1)
  const over = maxErrors + 1
  for (const [lo, hi] of approxWindows(T, P, maxErrors)) {
    for (let i = 0; i <= m; i += 1) {
      cost[i] = Math.min(i, over)
      from[i] = lo
    }
    // Ukkonen's cut-off: below the last row still within `maxErrors`, every cell is over it, so a
    // column is worked out only down to one row past that one
    let top = Math.min(m, maxErrors)
    for (let j = lo + 1; j <= hi; j += 1) {
      const t = T.charCodeAt(j - 1)
      next[0] = 0
      nextFrom[0] = j
      const limit = Math.min(m, top + 1)
      for (let i = 1; i <= limit; i += 1) {
        const swap = cost[i - 1]! + (P.charCodeAt(i - 1) === t ? 0 : 1)
        const skipText = Math.min(cost[i]! + 1, over)
        const skipPattern = next[i - 1]! + 1
        if (swap <= skipText && swap <= skipPattern) {
          next[i] = swap
          nextFrom[i] = from[i - 1]!
        } else if (skipText <= skipPattern) {
          next[i] = skipText
          nextFrom[i] = from[i]!
        } else {
          next[i] = skipPattern
          nextFrom[i] = nextFrom[i - 1]!
        }
      }
      if (limit < m) next[limit + 1] = over
      top = limit
      while (top > 0 && next[top]! > maxErrors) top -= 1
      ;[cost, next] = [next, cost]
      ;[from, nextFrom] = [nextFrom, from]
      // the earliest closest stretch, or with `last` the latest one
      if (limit === m && cost[m]! <= maxErrors && (opts.last ? cost[m]! <= best.errors : cost[m]! < best.errors))
        best = { errors: cost[m]!, start: from[m]!, end: j }
    }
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

/** The spans' own text from where a match starts to where it ends, every span between taken
 * whole, one after another with a space between — the words to mark on a page as the file
 * itself spells them, so a page found by a loose or split match is marked by an exact search
 * for its own text. Whole spans, not only the matched characters: a loose match counts letters
 * and digits alone, so its ranges skip the punctuation and footnote marks between them
 * ("delivery" · "2" · ", and"), and text left without them is not on the page (LB-905). */
export function textOfRanges(spans: string[], ranges: MatchRange[]): string {
  if (!ranges.length) return ''
  const first = ranges[0]!
  const last = ranges[ranges.length - 1]!
  const parts: string[] = []
  for (let i = first.index; i <= last.index; i += 1) {
    const span = spans[i] ?? ''
    const from = i === first.index ? first.start : 0
    const to = i === last.index ? last.end : span.length
    parts.push(span.slice(from, to))
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

// How much text may follow a split passage's first part on its page, and come before its second
// part on the next, in characters — room for footnotes, a footer, a page number and a running
// head between them (LB-905 round 4: six footnotes and a header came to some 600), never a
// match from the middle of a page.
const PAGE_FOOT_CHARS = 800
const PAGE_HEAD_CHARS = 300

/** Characters in `spans` after the end of `r` (to the page's end), or before its start. */
function charsAfter(spans: string[], r: MatchRange): number {
  let n = (spans[r.index] ?? '').length - r.end
  for (let i = r.index + 1; i < spans.length; i += 1) n += spans[i]!.length
  return n
}
function charsBefore(spans: string[], r: MatchRange): number {
  let n = r.start
  for (let i = 0; i < r.index; i += 1) n += spans[i]!.length
  return n
}

/** A passage that starts at the end of one page and ends at the start of the next (LB-905:
 * "Late amounts carry / interest at two percent..."): a first part of `needle`, cut between two
 * words, that `find` places near the end of `head` (within `PAGE_FOOT_CHARS`), with the rest near
 * the start of `tail` (within `PAGE_HEAD_CHARS`). Returns each part's ranges in its own page's spans, or null. */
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
    if (!headHit || charsAfter(head, headHit[headHit.length - 1]!) > PAGE_FOOT_CHARS) continue
    const tailHit = find(tail, words.slice(i).join(' '))
    if (!tailHit || charsBefore(tail, tailHit[0]!) > PAGE_HEAD_CHARS) continue
    const at = charsBefore(tail, tailHit[0]!)
    if (!best || at < best.at) best = { head: headHit, tail: tailHit, at }
  }
  return best && { head: best.head, tail: best.tail }
}

/** One page's part of a found passage, as that page's own words: an exact search for `text`
 * marks it on the page's text layer, at its last place with `last`. */
export interface PageMark {
  page: number
  text: string
  last?: boolean
}

/** Where `target` reads from among PDF pages that have text of their own (`pages[n]` is page
 * n's text pieces, 1-based; `isText(n)` false for a scan or a page not read): on one page
 * exactly; else over the break between two pages; else loosely on one page, marked by that
 * page's own words. A passage with words left out at an ellipsis is marked from its first
 * words to its last. The first part of a split scrolls into view. Null when not found. */
export function findPassageInTextPages(
  pages: (string[] | undefined)[],
  isText: (n: number) => boolean,
  target: string,
): PageMark[] | null {
  const last = pages.length - 1
  for (let n = 1; n <= last; n += 1) {
    if (isText(n) && findSentenceAcrossSpans(pages[n]!, target)) return [{ page: n, text: target }]
  }
  // a passage with words left out at an ellipsis, marked from its first words to its last; over
  // a page break, its first part and its last part, each on its own page. A loose match is never
  // tried for it: letters alone would join the parts around the gap into words that are not there.
  const parts = target.split(LEFT_OUT).map((p) => p.trim()).filter(Boolean)
  if (parts.length >= 2) {
    for (let n = 1; n <= last; n += 1) {
      if (!isText(n)) continue
      const gap = findWithLeftOut(pages[n]!, target)
      if (gap) return [{ page: n, text: textOfRanges(pages[n]!, gap) }]
    }
    const head = parts[0]!
    const tail = parts[parts.length - 1]!
    for (let n = 1; n < last; n += 1) {
      if (!isText(n) || !isText(n + 1)) continue
      const a = findSentenceAcrossSpans(pages[n]!, head, { last: true })
      const b = a && findSentenceAcrossSpans(pages[n + 1]!, tail)
      if (a && b)
        return [
          { page: n, text: textOfRanges(pages[n]!, a), last: true },
          { page: n + 1, text: textOfRanges(pages[n + 1]!, b) },
        ]
    }
    return null
  }
  // a passage that runs from the foot of one page onto the next
  for (let n = 1; n < last; n += 1) {
    if (!isText(n) || !isText(n + 1)) continue
    // exactly, or loosely when a footnote mark or a stray character sits inside a part
    const split = findAcrossPageBreak(pages[n]!, pages[n + 1]!, target) ?? findAcrossPageBreak(pages[n]!, pages[n + 1]!, target, findSentenceApprox)
    if (split)
      return [
        { page: n, text: textOfRanges(pages[n]!, split.head), last: true },
        { page: n + 1, text: textOfRanges(pages[n + 1]!, split.tail) },
      ]
  }
  // a passage the file words a little differently from the stored one (a comma for a
  // semicolon, a stray mark)
  for (let n = 1; n <= last; n += 1) {
    if (!isText(n)) continue
    const loose = findSentenceApprox(pages[n]!, target)
    if (loose) return [{ page: n, text: textOfRanges(pages[n]!, loose) }]
  }
  return null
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
 * `scroll` is false. With `loose` (a Word file, whose whole text is one container), a passage
 * with words left out at an ellipsis, or one that differs a little, is found too; and a drawn
 * page's body text is searched before its running heads, feet and footnotes. A falsy
 * `target` only clears. Returns whether a match was found and marked. */
export function applyHighlightToContainer(
  container: HTMLElement | null | undefined,
  target: string,
  opts: { last?: boolean; scroll?: boolean; loose?: boolean } = {},
): boolean {
  clearHighlight(container)
  if (!container || !target) return false
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
  const all: Text[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) all.push(node as Text)
  // A drawn Word page is its running head, its body, its footnotes and its running foot
  // (docx-preview: section.docx > header, article, ol, footer), so a passage over a page break has
  // the foot, the footnotes and the next head between its parts. The body alone is searched
  // first, so a match never runs through them, and a mark never lands in them; then everything,
  // for a passage that is itself a footnote or a heading (LB-905 round 5).
  const body = all.filter((n) => !n.parentElement?.closest('header, footer, section.docx > ol'))
  const lists = body.length < all.length ? [body, all] : [all]
  const leftOut = LEFT_OUT.test(target.trim().replace(/^\.+|\.+$/g, ''))
  let nodes: Text[] = []
  let ranges: MatchRange[] | null = null
  for (const list of lists) {
    const texts = list.map((n) => n.textContent ?? '')
    ranges = findSentenceAcrossSpans(texts, target, { last: opts.last })
    // a Word file: words left out at an ellipsis, or a footnote mark or a stray character inside
    // the passage (LB-905 round 5); a loose match never for an ellipsis passage
    if (!ranges && opts.loose) ranges = leftOut ? findWithLeftOut(texts, target) : findSentenceApprox(texts, target, { last: opts.last, exactTried: true })
    if (ranges) {
      nodes = list
      break
    }
  }
  if (!ranges || !ranges.length) return false
  // every text node from the match's start to its end, whole between them: a loose match's ranges
  // skip the punctuation and marks between its letters
  const first = ranges[0]!
  const lastRange = ranges[ranges.length - 1]!
  const whole: MatchRange[] = []
  for (let i = first.index; i <= lastRange.index; i += 1) {
    const len = (nodes[i]?.textContent ?? '').length
    whole.push({ index: i, start: i === first.index ? first.start : 0, end: i === lastRange.index ? lastRange.end : len })
  }
  let firstMark: HTMLElement | null = null
  for (const range of whole) {
    const textNode = nodes[range.index]
    const parent = textNode?.parentNode
    if (!textNode || !parent || range.end <= range.start) continue
    const full = textNode.textContent ?? ''
    const before = full.slice(0, range.start)
    const matched = full.slice(range.start, range.end)
    const after = full.slice(range.end)
    // a space between two marked words is marked too, so the mark has no gap; whitespace between
    // two paragraphs is not
    if (!matched.trim() && !(parent instanceof HTMLElement && parent.tagName === 'SPAN')) continue
    const mark = document.createElement('mark')
    mark.className = MARK_CLASS
    mark.textContent = matched
    const frag = document.createDocumentFragment()
    if (before) frag.appendChild(document.createTextNode(before))
    frag.appendChild(mark)
    if (after) frag.appendChild(document.createTextNode(after))
    parent.replaceChild(frag, textNode)
    if (!firstMark) firstMark = mark
  }
  if (opts.scroll !== false) firstMark?.scrollIntoView({ block: 'center' })
  return firstMark !== null
}
