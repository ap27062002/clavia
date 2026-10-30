// What the template picker may offer, and what it says about each choice (LB-166).
//
// Both are pure, so the rules that matter are testable without rendering the dialog: an
// archived playbook must never be offered, and a published playbook must be named by the
// version reviews use rather than by its own.
import { describe, expect, it } from 'vitest'

import type { PlaybookRow } from '@/data'
import { editedSince, templateChoices, templateNote } from '@/clavia/playbooks/playbookModel'

const row = (p: Partial<PlaybookRow>): PlaybookRow =>
  ({ id: `e_${p.playbook_key}`, playbook_key: 'pb', ...p }) as PlaybookRow

describe('templateChoices', () => {
  it('offers published and draft playbooks and leaves archived out', () => {
    const rows = [
      row({ playbook_key: 'live', status: 'live' }),
      row({ playbook_key: 'gone', status: 'archived' }),
      row({ playbook_key: 'draft', status: 'draft' }),
    ]
    expect(templateChoices(rows).map((p) => p.playbook_key)).toEqual(['live', 'draft'])
  })

  it('keeps a row with no stored status, which the app reads as a draft', () => {
    expect(templateChoices([row({ playbook_key: 'bare' })])).toHaveLength(1)
  })

  it('keeps the read order, newest change first', () => {
    const rows = [
      row({ playbook_key: 'new', status: 'draft', updated_at: 2 }),
      row({ playbook_key: 'old', status: 'live', updated_at: 1 }),
    ]
    expect(templateChoices(rows).map((p) => p.playbook_key)).toEqual(['new', 'old'])
  })
})

describe('templateNote', () => {
  it('names a published playbook by the version reviews use', () => {
    expect(templateNote(row({ status: 'live', version: 4, published_version: 3 }))).toBe(
      'Published v3',
    )
  })

  it('claims no version number for a live playbook that has none', () => {
    expect(templateNote(row({ status: 'live', version: 2 }))).toBe('Published')
  })

  it('names a draft by its own version, and v1 when it carries none', () => {
    expect(templateNote(row({ status: 'draft', version: 2 }))).toBe('Draft v2')
    expect(templateNote(row({ status: 'draft' }))).toBe('Draft v1')
  })
})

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
