// The editor's pure rules, testable without rendering it.
import { describe, expect, it } from 'vitest'

import { editedSince } from '@/clavia/playbooks/playbookModel'

describe('editedSince', () => {
  const was = { clause_key: 'k', starting_position: 'A', fallback_1: 'B', clause_order: 1 }
  it('keeps only the fields edited here, so a change made elsewhere to the others stands', () => {
    expect(editedSince({ ...was, fallback_1: 'B2' }, was)).toEqual({ fallback_1: 'B2' })
  })
  it('is empty when nothing was edited here', () => {
    expect(editedSince({ ...was }, was)).toEqual({})
  })
  it('counts every field of a clause that is new here', () => {
    expect(editedSince(was, undefined)).toEqual(was)
  })
})
