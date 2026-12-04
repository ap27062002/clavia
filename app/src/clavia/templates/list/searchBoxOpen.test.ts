// LB-2123: Search templates' box stays open while it holds words, also when the search comes back on return to the list
import { describe, expect, it } from 'vitest'
import { searchBoxOpen } from '@/clavia/templates/list/listUi'

describe('searchBoxOpen', () => {
  it('is open when the person opened it, even empty', () => {
    expect(searchBoxOpen(true, '')).toBe(true)
  })
  it('is open while it holds words, though nobody opened it on this draw (the search came back)', () => {
    expect(searchBoxOpen(false, 'DPA')).toBe(true)
  })
  it('is closed when it was not opened and holds nothing, or only spaces', () => {
    expect(searchBoxOpen(false, '')).toBe(false)
    expect(searchBoxOpen(false, '  ')).toBe(false)
  })
})
