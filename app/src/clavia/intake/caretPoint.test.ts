// The arithmetic that puts the @ picker under the caret (LB-162).
//
// `measureCaret` is not tested here and cannot usefully be: it is a DOM measurement whose whole
// job is to ask a real layout engine where a character landed, and a jsdom that lays nothing out
// would only ever confirm that zero equals zero. What IS testable, and is where the bugs are, is
// what the measurement is turned into: the scroll offsets, and the clamp that keeps a caret
// scrolled out of sight from throwing the list off the composer.

import { describe, expect, it } from 'vitest'
import { caretAnchor, type CaretGeometry } from '@/clavia/intake/caretPoint'

/** A plain composer: 300×80 at (100, 200) on screen, 1px border, nothing scrolled. */
const box = (over: Partial<CaretGeometry> = {}): CaretGeometry => ({
  spanLeft: 0,
  spanTop: 0,
  borderLeft: 1,
  borderTop: 1,
  lineHeight: 18,
  box: { left: 100, top: 200, right: 400, bottom: 280 },
  scrollLeft: 0,
  scrollTop: 0,
  ...over,
})

describe('caretAnchor (LB-162)', () => {
  it('puts the point at the caret, measured from inside the border', () => {
    // 12px of padding and 40px of text along, on the second line
    const at = caretAnchor(box({ spanLeft: 52, spanTop: 20 }))
    expect(at.left).toBe(100 + 1 + 52)
    expect(at.top).toBe(200 + 1 + 20)
  })

  it('the bottom is one line below the top, so the list clears the text it is about', () => {
    const at = caretAnchor(box({ spanTop: 0, lineHeight: 18 }))
    expect(at.bottom - at.top).toBe(18)
  })

  it('takes the box’s own scroll off, so a scrolled composer does not drag the list down', () => {
    // The caret is on the fourth line (spanTop 54) of a box scrolled down by three (54px), so it
    // is drawn on the FIRST visible line — the point has to follow what is on screen, not the
    // offset into the text.
    const at = caretAnchor(box({ spanTop: 54, scrollTop: 54 }))
    expect(at.top).toBe(200 + 1)
  })

  it('takes a sideways scroll off too', () => {
    const at = caretAnchor(box({ spanLeft: 120, scrollLeft: 40 }))
    expect(at.left).toBe(100 + 1 + 120 - 40)
  })

  describe('a caret that has scrolled out of sight', () => {
    it('parks at the bottom edge when the caret is below the box', () => {
      // ten lines down in a box that shows four, nothing scrolled
      const at = caretAnchor(box({ spanTop: 180 }))
      expect(at.top).toBe(280)
      expect(at.bottom).toBe(280)
    })

    it('parks at the top edge when the caret is above the box', () => {
      // scrolled past the caret's line
      const at = caretAnchor(box({ spanTop: 0, scrollTop: 120 }))
      expect(at.top).toBe(200)
      expect(at.bottom).toBe(200)
    })

    it('never reports a point outside the box, whatever the numbers say', () => {
      for (const spanTop of [-500, -1, 0, 40, 500, 5000]) {
        for (const scrollTop of [0, 20, 400]) {
          const at = caretAnchor(box({ spanTop, scrollTop }))
          expect(at.top).toBeGreaterThanOrEqual(200)
          expect(at.top).toBeLessThanOrEqual(280)
          expect(at.bottom).toBeGreaterThanOrEqual(200)
          expect(at.bottom).toBeLessThanOrEqual(280)
        }
      }
    })
  })

  describe('the caret near an edge', () => {
    it('holds the point inside the box at the right-hand end of a long line', () => {
      // A caret cannot really be past the box's own right edge, but a stale measurement taken
      // before a re-wrap can say so. Clamped, the list opens at the edge and `usePopover` flips
      // it in from the window; unclamped it would be placed off the composer entirely.
      const at = caretAnchor(box({ spanLeft: 900 }))
      expect(at.left).toBe(400)
    })

    it('holds the point inside the box at the left-hand end', () => {
      const at = caretAnchor(box({ spanLeft: 0, scrollLeft: 300 }))
      expect(at.left).toBe(100)
    })

    it('leaves keeping the card on SCREEN to the popover, clamping only to the box', () => {
      // The box runs to x=400; the point is at 390 and stays there. Pulling it in further here
      // would fight `usePopover`, which already holds the card 12px inside the window.
      const at = caretAnchor(box({ spanLeft: 289 }))
      expect(at.left).toBe(390)
    })
  })

  it('survives a zero-height box without inverting the clamp', () => {
    // A composer measured while hidden: top and bottom are equal, so there is one legal answer.
    const at = caretAnchor(box({ box: { left: 100, top: 200, right: 400, bottom: 200 }, spanTop: 40 }))
    expect(at.top).toBe(200)
    expect(at.bottom).toBe(200)
  })
})
