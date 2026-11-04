import { describe, expect, it } from 'vitest'
import { isImeKey } from './ime'

describe('isImeKey (LB-133: Enter that picks a word is not a send)', () => {
  it('is the input method while a word is being composed (Chrome, Firefox)', () => {
    expect(isImeKey({ keyCode: 13, nativeEvent: { isComposing: true, keyCode: 13 } })).toBe(true)
  })

  it("is the input method on Safari's Enter right after the word is picked", () => {
    // Safari has already ended the composition, so only keyCode 229 says whose key it is
    expect(isImeKey({ keyCode: 229, nativeEvent: { isComposing: false, keyCode: 229 } })).toBe(true)
  })

  it('is the box when a plain Enter is pressed', () => {
    expect(isImeKey({ keyCode: 13, nativeEvent: { isComposing: false, keyCode: 13 } })).toBe(false)
  })
})
