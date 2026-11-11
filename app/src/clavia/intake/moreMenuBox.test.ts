import { describe, expect, it } from 'vitest'
import { moreMenuBox } from './LiveDocEditor'

// LB-583: the document toolbar's ⋯ menu stays whole inside the window
describe('moreMenuBox', () => {
  it('opens under the button, its right edge on the button', () => {
    expect(moreMenuBox({ top: 100, bottom: 132, right: 1200 }, 1440, 900)).toEqual({ top: 136, left: 940, maxHeight: 756 })
  })
  it('moves left when the button sits at the window edge', () => {
    const box = moreMenuBox({ top: 100, bottom: 132, right: 1440 }, 1440, 900)
    expect(box.left + 260).toBeLessThanOrEqual(1440 - 8)
  })
  it('keeps 8px from the left in a narrow window', () => {
    expect(moreMenuBox({ top: 100, bottom: 132, right: 200 }, 240, 900).left).toBe(8)
  })
  it('opens above the button when there is little room below', () => {
    expect(moreMenuBox({ top: 700, bottom: 732, right: 1200 }, 1440, 800)).toEqual({ bottom: 104, left: 940, maxHeight: 688 })
  })
  it('scrolls, never past the window, when the window is short', () => {
    const box = moreMenuBox({ top: 60, bottom: 92, right: 1200 }, 1440, 300)
    expect(box).toMatchObject({ top: 96, maxHeight: 196 })
  })
  it('is never taller than the room left in a very short window', () => {
    const box = moreMenuBox({ top: 60, bottom: 92, right: 1200 }, 1440, 200)
    expect(box).toMatchObject({ top: 96, maxHeight: 96 })
    expect(96 + box.maxHeight).toBeLessThanOrEqual(200 - 8)
  })
})
