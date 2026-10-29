import { describe, expect, it } from 'vitest'
import { ANCHOR_ATTR, anchoredScrollTop, captureAnchor, pickAnchor, restoreAnchor } from './scrollAnchor'

describe('pickAnchor', () => {
  const rows = [
    { key: 'a', top: -120, bottom: -40 },
    { key: 'b', top: -40, bottom: 30 },
    { key: 'c', top: 30, bottom: 90 },
  ]

  it('takes the row cut by the top edge, since its lower part is what is being read', () => {
    expect(pickAnchor(rows, 0)).toEqual({ key: 'b', offset: -40 })
  })

  it('takes the first row fully below the edge when none is cut', () => {
    expect(pickAnchor(rows, 30)).toEqual({ key: 'c', offset: 0 })
  })

  it('is null when no row is on screen', () => {
    expect(pickAnchor(rows, 500)).toBeNull()
    expect(pickAnchor([], 0)).toBeNull()
  })
})

describe('anchoredScrollTop', () => {
  it('moves the scroll by however far the row was pushed down', () => {
    // 6 older rows of 70px landed above the reader's row
    expect(anchoredScrollTop(200, { key: 'b', offset: -40 }, 380)).toBe(620)
  })

  it('leaves the scroll alone when the row did not move (rows landed below it)', () => {
    expect(anchoredScrollTop(200, { key: 'b', offset: -40 }, -40)).toBe(200)
  })

  it('never goes above the top of the box', () => {
    expect(anchoredScrollTop(10, { key: 'b', offset: 50 }, 0)).toBe(0)
  })
})

/** Just enough of an element for the two DOM wrappers: a rect, scrollTop and row lookups. */
function fakeBox(viewTop: number, rows: { key: string; top: number; h: number }[], scrollTop = 0) {
  const els = rows.map((r) => ({
    getAttribute: (a: string) => (a === ANCHOR_ATTR ? r.key : null),
    getBoundingClientRect: () => ({ top: r.top, bottom: r.top + r.h }),
  }))
  return {
    rows,
    scrollTop,
    getBoundingClientRect: () => ({ top: viewTop }),
    querySelectorAll: () => els,
  } as unknown as HTMLElement & { rows: typeof rows }
}

describe('captureAnchor and restoreAnchor', () => {
  it('puts the same row back where it was after rows are added above it', () => {
    const box = fakeBox(100, [
      { key: 'r1', top: 60, h: 50 },
      { key: 'r2', top: 110, h: 50 },
    ], 300)
    const anchor = captureAnchor(box)
    expect(anchor).toEqual({ key: 'r1', offset: -40 })
    // 200px of older rows arrive above r1, at the same scroll
    for (const r of box.rows) r.top += 200
    restoreAnchor(box, anchor)
    expect(box.scrollTop).toBe(500)
  })

  it('does nothing when the anchored row is gone', () => {
    const box = fakeBox(0, [{ key: 'x', top: 10, h: 20 }], 40)
    restoreAnchor(box, { key: 'missing', offset: 0 })
    expect(box.scrollTop).toBe(40)
  })

  it('does nothing without a box or an anchor', () => {
    expect(captureAnchor(null)).toBeNull()
    expect(() => restoreAnchor(null, { key: 'a', offset: 0 })).not.toThrow()
  })
})
