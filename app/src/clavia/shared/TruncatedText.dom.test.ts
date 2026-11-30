// @vitest-environment happy-dom
// TruncatedText: the whole text shows in a tooltip only when the words are cut by their box.
import { describe, expect, it } from 'vitest'
import { isCut } from './TruncatedText'

const box = (scrollWidth: number, clientWidth: number, scrollHeight = 20, clientHeight = 20) => {
  const el = document.createElement('span')
  Object.defineProperties(el, {
    scrollWidth: { value: scrollWidth },
    clientWidth: { value: clientWidth },
    scrollHeight: { value: scrollHeight },
    clientHeight: { value: clientHeight },
  })
  return el
}

describe('isCut', () => {
  it('words wider than their box are cut', () => expect(isCut(box(320, 240))).toBe(true))
  it('words that fit are not cut, so no tooltip', () => expect(isCut(box(180, 240))).toBe(false))
  it('half a pixel of rounding is not a cut', () => expect(isCut(box(240.4, 240))).toBe(false))
  it('a clamp that hides a line is a cut', () => expect(isCut(box(200, 240, 63, 42))).toBe(true))
  it('no element, no tooltip', () => expect(isCut(null)).toBe(false))
})
