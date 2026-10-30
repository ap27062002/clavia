// The list footer's range.
//
// Every failure here is a number a reader can check against the rows on screen, and none of
// them break a build: a range starting at 0, a last index past the total, or a confident
// count the server never stated.
import { describe, expect, it } from 'vitest'
import { pageSay } from './pageSay'

describe('pageSay', () => {
  it('counts from one, not from the offset', () => {
    expect(pageSay(0, 25, 143)).toBe('1–25 of 143')
    expect(pageSay(25, 25, 143)).toBe('26–50 of 143')
  })

  it('shows a short last page as it really is', () => {
    // 143 rows, 25 a page: the sixth page holds 18
    expect(pageSay(125, 18, 143)).toBe('126–143 of 143')
  })

  it('says only the range when the server stated no total', () => {
    // inventing one from the page size is the mistake `pageHasMore` exists to avoid
    expect(pageSay(0, 25)).toBe('1–25')
    expect(pageSay(50, 25)).toBe('51–75')
  })

  it('says 0 for an empty page, and keeps a total if there is one', () => {
    expect(pageSay(0, 0)).toBe('0')
    expect(pageSay(0, 0, 0)).toBe('0')
    // filtered to nothing on a later page, but the set is not empty
    expect(pageSay(50, 0, 143)).toBe('0 of 143')
  })

  it('does not clamp a range that disagrees with the total', () => {
    // a disagreement is the server's to settle; hiding it would make a wrong count look right
    expect(pageSay(0, 25, 10)).toBe('1–25 of 10')
  })

  it('handles a single row and a single page', () => {
    expect(pageSay(0, 1, 1)).toBe('1–1 of 1')
    expect(pageSay(0, 25, 25)).toBe('1–25 of 25')
  })
})
