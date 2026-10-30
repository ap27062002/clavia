// The anchoring arithmetic (LB-162).
//
// Every case here is a (node, offset) pair that a browser would accept without complaint and
// that would mark the WRONG WORDS — the failure this module exists to make impossible. The
// paragraph boundary is the one that matters most: the document pane renders one text node
// per paragraph, so almost every quote longer than a sentence crosses one.

import { describe, expect, it } from 'vitest'
import { quoteSpan } from '@/clavia/intake/quoteRange'

describe('quoteSpan', () => {
  it('finds a quote inside one chunk', () => {
    expect(quoteSpan(['The term is five years.'], 'five years')).toEqual({
      start: [0, 12],
      end: [0, 22],
    })
  })

  it('finds a quote at the very start', () => {
    expect(quoteSpan(['Indemnity. '], 'Indemnity')).toEqual({ start: [0, 0], end: [0, 9] })
  })

  // One past the last character is where `setEnd` throws, and the throw would happen inside
  // the paint that marks the words — taking the pane with it.
  it('clamps a quote that runs to the end of the text', () => {
    expect(quoteSpan(['abcdef'], 'def')).toEqual({ start: [0, 3], end: [0, 6] })
    expect(quoteSpan(['abc', 'def'], 'def')).toEqual({ start: [1, 0], end: [1, 3] })
  })

  // The ordinary case in a contract: the pane makes one text node per paragraph.
  it('spans two chunks', () => {
    expect(quoteSpan(['Alpha beta ', 'gamma delta'], 'beta gamma')).toEqual({
      start: [0, 6],
      end: [1, 5],
    })
  })

  it('spans three chunks, naming the chunk each end falls in', () => {
    expect(quoteSpan(['one ', 'two ', 'three'], 'ne two th')).toEqual({
      start: [0, 1],
      end: [2, 2],
    })
  })

  // At a boundary both the chunk ending there and the chunk starting there satisfy the search.
  // Taking the LATER one is what skips a zero-length node, which marks nothing.
  it('puts a boundary at the front of the following chunk', () => {
    expect(quoteSpan(['abc', 'def'], 'c')).toEqual({ start: [0, 2], end: [1, 0] })
  })

  it('steps over an empty chunk on the boundary', () => {
    const span = quoteSpan(['abc', '', 'def'], 'cd')
    expect(span).toEqual({ start: [0, 2], end: [2, 1] })
  })

  it('steps over an empty chunk at the start', () => {
    expect(quoteSpan(['', 'abc'], 'ab')).toEqual({ start: [1, 0], end: [1, 2] })
  })

  // Not a failure. The version was edited under the comment, or the reader is on a different
  // version — a comment is never re-anchored to another version.
  it('answers nothing for a quote the text no longer holds', () => {
    expect(quoteSpan(['Alpha beta.'], 'gamma')).toBeNull()
  })

  // `''` is at offset 0 of every string, so a blank quote read as a hit would mark the first
  // character of the page. A comment on the version as a whole has no words to mark.
  it('answers nothing for a blank or absent quote', () => {
    expect(quoteSpan(['Alpha beta.'], '')).toBeNull()
    expect(quoteSpan(['Alpha beta.'], undefined)).toBeNull()
  })

  it('answers nothing when there is no text at all — the PDF-only pane', () => {
    expect(quoteSpan([], 'anything')).toBeNull()
    expect(quoteSpan([''], 'anything')).toBeNull()
  })

  it('takes the first occurrence when the words repeat', () => {
    expect(quoteSpan(['pay ', 'pay ', 'pay'], 'pay')).toEqual({ start: [0, 0], end: [0, 3] })
  })

  it('matches exactly, not case-insensitively — the stored quote is what was selected', () => {
    expect(quoteSpan(['Indemnity'], 'indemnity')).toBeNull()
  })
})
