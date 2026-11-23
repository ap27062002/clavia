import { describe, expect, it } from 'vitest'
import { withoutDeleted } from './deletedDocs'

describe('withoutDeleted', () => {
  const rows = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]

  it('drops a document whose delete answered, even when the list still has it (R-20)', () => {
    expect(withoutDeleted(rows, new Set(['b']))).toEqual([{ id: 'a' }, { id: 'c' }])
  })

  it('keeps the same list when nothing was deleted, so nothing redraws', () => {
    expect(withoutDeleted(rows, new Set())).toBe(rows)
    expect(withoutDeleted(rows, new Set(['z']))).toBe(rows)
  })

  it('leaves a list that is not read yet alone', () => {
    expect(withoutDeleted(undefined, new Set(['a']))).toBeUndefined()
  })
})
