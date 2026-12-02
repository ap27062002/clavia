import { describe, expect, it } from 'vitest'

import { atMayOpen } from './tagWait'

// dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy
describe('atMayOpen', () => {
  it('opens no menu while the box is busy, and that @ stays plain text after', () => {
    const dead = new Set<number>()
    expect(atMayOpen(true, 4, dead)).toBe(false)
    expect(atMayOpen(false, 4, dead)).toBe(false)
  })

  it('a new @ typed once the box is free opens the menu', () => {
    const dead = new Set<number>([4])
    expect(atMayOpen(false, 9, dead)).toBe(true)
    expect(atMayOpen(false, 0, new Set())).toBe(true)
  })
})
