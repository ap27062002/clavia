import { describe, expect, it } from 'vitest'
import { earlierControl, earlierPressFailed, shownRequestLines } from './contractThread'

// legal-activity.r.the-thread-must-page-to-its-end on the contract page (LB-328)
describe('the contract page pages back through the request thread', () => {
  const base = { hasMore: false, loading: false, pages: 1, failed: false, held: true }

  it('offers Show earlier activity when older lines exist', () => {
    expect(earlierControl({ ...base, hasMore: true })).toEqual({ label: 'Show earlier activity', disabled: false })
  })

  it('stays silent when nothing older exists', () => {
    expect(earlierControl(base)).toBeNull()
    expect(earlierControl({ ...base, hasMore: undefined })).toBeNull()
  })

  it('says it is loading while a bigger page is read, even before the read says more exist', () => {
    expect(earlierControl({ ...base, loading: true, pages: 2 })).toEqual({ label: 'Loading earlier activity…', disabled: true })
  })

  it('does not show a loading control for the first read', () => {
    expect(earlierControl({ ...base, loading: true, pages: 1 })).toBeNull()
    expect(earlierControl({ ...base, loading: true, pages: 2, held: false })).toBeNull()
  })

  it('reads Try again after a press failed', () => {
    expect(earlierControl({ ...base, failed: true })).toEqual({ label: 'Try again', disabled: false })
  })

  it('a failed bigger page is a failed press; a failed refresh of the same pages is not', () => {
    expect(earlierPressFailed({ error: new Error('x'), held: true, pages: 3, keptPages: 2 })).toBe(true)
    expect(earlierPressFailed({ error: new Error('x'), held: true, pages: 2, keptPages: 2 })).toBe(false)
    expect(earlierPressFailed({ error: new Error('x'), held: false, pages: 3, keptPages: 2 })).toBe(false)
    expect(earlierPressFailed({ error: undefined, held: true, pages: 3, keptPages: 2 })).toBe(false)
  })

  it('keeps the lines already drawn while a bigger page loads or after it fails', () => {
    const kept = ['a', 'b']
    expect(shownRequestLines({ fresh: undefined, kept, held: true, loading: true, error: undefined })).toBe(kept)
    expect(shownRequestLines({ fresh: undefined, kept, held: true, loading: false, error: new Error('x') })).toBe(kept)
    expect(shownRequestLines({ fresh: ['c'], kept, held: true, loading: false, error: undefined })).toEqual(['c'])
    expect(shownRequestLines({ fresh: undefined, kept, held: false, loading: true, error: undefined })).toEqual([])
  })
})
