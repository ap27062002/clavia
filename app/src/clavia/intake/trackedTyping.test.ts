import { describe, expect, it } from 'vitest'
import { spaceBeside } from './trackedTyping'

// Backspace one at a time through a person's own tracked insertion " ab cd": once "d" goes, the
// space before "c" is at the end of the line and not drawn, so the browser's own one-character
// step passed over it. The page takes such a space itself (QA browser test of PR #506, test 13).
describe('spaceBeside', () => {
  it('sees the space before the caret for Backspace', () => {
    expect(spaceBeside(' ab c', 4, true)).toBe(true)
    expect(spaceBeside(' ab ', 4, true)).toBe(true)
    expect(spaceBeside(' ', 1, true)).toBe(true)
  })

  it('sees the space after the caret for Delete', () => {
    expect(spaceBeside(' ab cd', 3, false)).toBe(true)
    expect(spaceBeside(' ab', 0, false)).toBe(true)
  })

  it('counts a no-break space and a tab as space', () => {
    expect(spaceBeside('ab ', 3, true)).toBe(true)
    expect(spaceBeside('ab\t', 3, true)).toBe(true)
  })

  it('leaves a letter, and the edges of the text, to the browser', () => {
    expect(spaceBeside(' ab cd', 6, true)).toBe(false)
    expect(spaceBeside(' ab cd', 1, false)).toBe(false)
    expect(spaceBeside('ab', 0, true)).toBe(false)
    expect(spaceBeside('ab', 2, false)).toBe(false)
    expect(spaceBeside('', 0, true)).toBe(false)
  })
})
