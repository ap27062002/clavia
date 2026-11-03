// LB-342: a gated read that answered `success: true` with no `rows` key is an empty page. The
// gated reads answer `rows` through a mapped array, which may drop the key when the list is
// empty — a request with no documents must still read as "none", never as a failed read.
import { describe, expect, it } from 'vitest'
import { gatedRowsOf } from './data'

describe('gatedRowsOf', () => {
  it('reads success with no rows key as an empty page', () => {
    expect(gatedRowsOf({ success: true, message: '' })).toEqual({ rows: [], refused: undefined })
  })
  it('reads success with rows: [] as an empty page', () => {
    expect(gatedRowsOf({ success: true, rows: [] }).rows).toEqual([])
  })
  it('keeps an answer with no status and no rows as unread', () => {
    expect(gatedRowsOf({}).rows).toBeUndefined()
  })
  it('reads "not found" as no rows and any other refusal as an error', () => {
    expect(gatedRowsOf({ success: false, message: 'Request not found' }).rows).toEqual([])
    const refused = gatedRowsOf({ success: false, message: 'Not signed in' })
    expect(refused.rows).toBeUndefined()
    expect(refused.refused?.message).toBe('Not signed in')
  })
})
