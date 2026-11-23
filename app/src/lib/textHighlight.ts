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
const DASH_GLYPHS = /[‐‑‒–—−]/g

interface SourceLoc {
  spanIndex: number
  charIndex: number
}

/** Lowercases, folds dash glyphs to "-", and collapses any run of whitespace (including
 * across span boundaries) to a single space, trimming the ends — or, with `dropSpaces`, drops
 * every whitespace character and span boundary altogether. Returns the normalised text
 * together with a map from each of ITS characters back to where that character came from in
 * the original spans — the only way to later wrap the original, un-normalised text. */
function buildNormalizedMap(spans: string[], dropSpaces = false): { text: string; map: SourceLoc[] } {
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
    const folded = raw.replace(DASH_GLYPHS, '-')
    for (let charIndex = 0; charIndex < folded.length; charIndex += 1) {
      const ch = folded[charIndex]
      if (/\s/.test(ch)) {
        if (lastWasSpace || dropSpaces) continue
        text += ' '
        map.push({ spanIndex, charIndex })
        lastWasSpace = true
      } else {
        text += ch.toLowerCase()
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

/** Where `needle` sits in `spans` once both are normalised the same way, or null. */
function locate(spans: string[], needle: string, dropSpaces: boolean): SourceLoc[] | null {
  const needleNorm = buildNormalizedMap([needle], dropSpaces).text
  if (!needleNorm) return null
  const { text, map } = buildNormalizedMap(spans, dropSpaces)
  const at = text.indexOf(needleNorm)
  if (at === -1) return null
  return map.slice(at, at + needleNorm.length)
}

/** Finds `needle` across `spans`, tolerating different whitespace, case and dash glyphs on
 * either side. Returns one `MatchRange` per span the match touches (in order), or `null` when
 * `needle` is empty or not found anywhere in `spans`. Words are matched space-for-space first;
 * only when that finds nothing are spaces ignored entirely (LB-905), so a passage whose lines
 * the file joins with no space is still found — and the first, stricter match always wins. */
export function findSentenceAcrossSpans(spans: string[], needle: string): MatchRange[] | null {
  const touched = locate(spans, needle, false) ?? locate(spans, needle, true)
  if (!touched) return null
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
 * Returns one `MatchRange` per span the match touches, in order, or `null`. */
export function findSentenceApprox(spans: string[], needle: string): MatchRange[] | null {
  const exact = findSentenceAcrossSpans(spans, needle)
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
    if (cost[m] < best.errors) best = { errors: cost[m], start: from[m], end: j }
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
 * (in document order) and wraps the matched characters in `<mark class="fv-hl …">`, scrolling
 * the first mark into view (`block: 'center'`). A falsy `target` only clears. Returns whether a
 * match was found and marked. */
export function applyHighlightToContainer(container: HTMLElement | null | undefined, target: string): boolean {
  clearHighlight(container)
  if (!container || !target) return false
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) nodes.push(node as Text)
  const texts = nodes.map((n) => n.textContent ?? '')
  const ranges = findSentenceAcrossSpans(texts, target)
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
  first?.scrollIntoView({ block: 'center' })
  return first !== null
}
