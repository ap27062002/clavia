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
  if (!quote) return null
  const text = chunks.join('')
  const at = text.indexOf(quote)
  if (at < 0) return null
  const starts: number[] = []
  let total = 0
  for (const chunk of chunks) {
    starts.push(total)
    total += chunk.length
  }
  const start = chunkAt(starts, at)
  const end = chunkAt(starts, at + quote.length)
  if (!start || !end) return null
  // Clamped to the chunk's own length so the answer is always a usable offset. It can only
  // bite at the very end of the text, where `at + quote.length` is one past the last
  // character — `setEnd` would throw on an offset past the node, and a throw inside the paint
  // that marks the words would take the whole pane down with it.
  const clamp = ([k, offset]: [number, number]): [number, number] => [
    k,
    Math.min(offset, chunks[k]?.length ?? 0),
  ]
  return { start: clamp(start), end: clamp(end) }
}
