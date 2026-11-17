// Review of #770: one landscape page must not shrink every portrait page. The scale comes from the
// most common page width; a wider page is drawn wider and scrolls sideways inside the frame.
import { describe, expect, it } from 'vitest'
import { fitFrame } from './useFitToWidth'

describe('fitFrame: the scale and width of the frame', () => {
  it('scales from the most common page width, not the widest (portrait stays at its scale)', () => {
    // portrait 818px, one landscape page 1147px, a 900px panel: no shrink at all
    expect(fitFrame(818, 1147, 900)).toEqual({ scale: 1, width: 900 })
    // a 400px phone: the portrait scale (400/818), the frame as wide as the portrait page
    const phone = fitFrame(818, 1147, 400)
    expect(phone.scale).toBeCloseTo(400 / 818)
    expect(phone.width).toBe(818)
  })

  it('a panel wide enough for the widest page shows it whole, with no wider frame than that', () => {
    expect(fitFrame(818, 1147, 1400)).toEqual({ scale: 1, width: 1147 })
  })

  it('a document of one page width is fitted as before', () => {
    expect(fitFrame(818, 818, 1400)).toEqual({ scale: 1, width: 818 })
    expect(fitFrame(818, undefined, 600).width).toBe(818)
  })
})
