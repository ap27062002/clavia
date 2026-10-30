// The composer's one-line test.
//
// The failure this guards is cosmetic but constant: a 999px radius on a box three lines tall
// draws the balloon ends the user reported. The threshold is the only thing here that can be
// wrong, so it is what the tests pin.
import { describe, expect, it } from 'vitest'
import { isTall, TALL_AT } from './composerHeight'

describe('isTall', () => {
  const LH = 20

  it('is false for one line, including a little slack for descenders', () => {
    expect(isTall(LH, LH)).toBe(false)
    expect(isTall(LH * 1.2, LH)).toBe(false)
    // right up to the threshold
    expect(isTall(LH * TALL_AT, LH)).toBe(false)
  })

  it('is true once a second line is genuinely there', () => {
    expect(isTall(LH * 2, LH)).toBe(true)
    expect(isTall(LH * 5, LH)).toBe(true)
  })

  it('scales with the line-height rather than assuming pixels', () => {
    // the same two lines at a larger type scale must still read as tall
    expect(isTall(64, 32)).toBe(true)
    // and one line at that scale must not
    expect(isTall(32, 32)).toBe(false)
  })

  it('falls back to not-tall when the line-height cannot be read', () => {
    // `getComputedStyle(...).lineHeight` is 'normal' on some elements, and parseFloat gives NaN
    expect(isTall(100, NaN)).toBe(false)
    expect(isTall(100, 0)).toBe(false)
    expect(isTall(100, -5)).toBe(false)
    expect(isTall(NaN, 20)).toBe(false)
  })

  it('is false for an empty box, which reports no scroll height', () => {
    expect(isTall(0, 20)).toBe(false)
  })
})
