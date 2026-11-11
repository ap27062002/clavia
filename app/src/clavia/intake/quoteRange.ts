// Where a comment's quoted words sit in the rendered document (LB-162).
//
// A comment anchors on `documentId` + `version` + `quote`, and the quote is FOUND IN THE
// TEXT at paint time rather than stored as a position — the prototype's `markFocus`. So
// marking the words means walking the page's text nodes, concatenating what they hold,
// finding the quote in that string, and turning the string offset back into a (node, offset)
// pair at each end.
//
// THAT LAST STEP IS THE ARITHMETIC, and it is why this module is separate from the component
// that calls it. It runs on every focus change, it is off by one or off by a whole node when
// it is wrong, and when it is wrong the page highlights the wrong words — which looks like
// working software. Here it is a pure function over chunk lengths, so the tests beside it
// exercise every boundary without a DOM.
//
// `src/clavia/intake/composerHeight.ts` and `scrollAnchor.ts` are the same shape, for the
// same reason: the measurement is pure and tested, the element handling is not.

/**
 * Where a quote starts and ends, as a chunk index and an offset inside that chunk.
 *
 * Both ends are expressed the same way, and `end` may name a LATER chunk than `start` — a
 * quote that spans a bold word, a link, or two paragraphs crosses text nodes, which is the
 * normal case in a contract and not an edge one.
 */
export interface QuoteSpan {
  start: [chunk: number, offset: number]
  end: [chunk: number, offset: number]
}

/**
 * The chunk an offset falls in, searching BACKWARDS.
 *
 * Backwards, not forwards, and the direction decides the answer at a boundary. Chunk starts
 * are non-decreasing, so at an offset that is exactly where chunk k+1 begins, both k (ending
 * there) and k+1 (beginning there) satisfy `start <= at`. Taking the last match puts the
 * boundary at the FRONT of the following chunk, which is what a Range wants for a `start`
 * and is equally valid for an `end`. It also skips past any zero-length chunk sitting on the
 * boundary — a DOM text node can be empty, and a Range anchored inside one marks nothing.
 */
function chunkAt(starts: readonly number[], at: number): [number, number] | null {
  for (let k = starts.length - 1; k >= 0; k--) {
    const from = starts[k]!
    if (from <= at) return [k, at - from]
  }
  return null
}

const SPACE = /\s/

/**
 * Where `quote` sits in `text`, as [start, end) offsets — the words a thread was made on (LB-591).
 *
 * The words as written first: an exact match is the answer whenever there is one. Failing that,
 * the same words with the spacing between them left out of the comparison, on both sides. The
 * spacing is the one part of a quote that is not the same in every place it is taken from:
 *
 *   * a quote from a Word comment carries a line break between paragraphs (Word's file has one),
 *     while the page's text runs one paragraph straight into the next, with nothing between;
 *   * Word's file holds a tab as a tab, which its quote leaves out, while the page draws a tab as
 *     a row of spaces;
 *   * a no-break space in one, a plain space in the other.
 *
 * Only spacing is forgiven. A letter or a mark that differs is a different quote, and a quote
 * whose words were edited away is still not found: `null` is a real answer (the thread stays on
 * its version, it is never re-anchored to other words).
 */
export function findQuote(text: string, quote: string | undefined): [number, number] | null {
  if (!quote) return null
  const at = text.indexOf(quote)
  if (at >= 0) return [at, at + quote.length]
  const want = quote.replace(/\s+/g, '')
  if (!want) return null
  // the page's text without its spacing, and where each character kept stands in the original
  let bare = ''
  const from: number[] = []
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!
    if (SPACE.test(ch)) continue
    bare += ch
    from.push(i)
  }
  const hit = bare.indexOf(want)
  if (hit < 0) return null
  return [from[hit]!, from[hit + want.length - 1]! + 1]
}

/**
 * Find `quote` across `chunks` and answer where it begins and ends.
 *
 * The chunks ARE the text — it is joined here rather than passed in beside them, so the
 * string searched and the lengths measured can never disagree. They did in the shape this
 * replaced, and a disagreement is silent: the offsets land in the wrong nodes and the page
 * marks words nobody wrote about.
 *
 * `null` for a quote that is not there, which is a real and expected answer rather than a
 * failure: the version was edited under the comment, or the reader is on a different version
 * — a comment stays bound to the version it was made on and is never re-anchored to another.
 * An empty quote is also `null`: a comment on the version as a whole has no words to mark,
 * and `''` is found at offset 0 of every document, so treating it as a hit would highlight
 * the first character of the page.
 */
export function quoteSpan(chunks: readonly string[], quote: string | undefined): QuoteSpan | null {
  const text = chunks.join('')
  const found = findQuote(text, quote)
  if (!found) return null
  const [at, to] = found
  const starts: number[] = []
  let total = 0
  for (const chunk of chunks) {
    starts.push(total)
    total += chunk.length
  }
  const start = chunkAt(starts, at)
  const end = chunkAt(starts, to)
  if (!start || !end) return null
  // Clamped to the chunk's own length so the answer is always a usable offset. It can only
  // bite at the very end of the text, where the quote's end is one past the last
  // character — `setEnd` would throw on an offset past the node, and a throw inside the paint
  // that marks the words would take the whole pane down with it.
  const clamp = ([k, offset]: [number, number]): [number, number] => [
    k,
    Math.min(offset, chunks[k]?.length ?? 0),
  ]
  return { start: clamp(start), end: clamp(end) }
}
