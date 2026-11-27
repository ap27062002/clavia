import { describe, expect, it } from 'vitest'
import type { ClauseRecord } from '@/word/engine/types'
import { APPLY_MODE_NOTE, APPLY_MODES } from '../labels'
import { acceptedInDocument, appliedWithoutTracking, offersUndo } from './wordRecords'

// LB-636: each Apply choice says whether it can be undone, and an apply without tracking offers no Undo.

const record = (tracked: boolean | undefined): ClauseRecord => ({
  status: 'applied',
  level: 'success',
  code: 'ok',
  reason: '',
  diag: '',
  ...(tracked === undefined ? {} : { tracked }),
})

describe('appliedWithoutTracking', () => {
  it('is true only for an apply Word recorded as untracked', () => {
    expect(appliedWithoutTracking({ c1: record(false) }, 'c1')).toBe(true)
    expect(appliedWithoutTracking({ c1: record(true) }, 'c1')).toBe(false)
  })

  it('keeps Undo for a record that does not say, and for a clause with no record', () => {
    expect(appliedWithoutTracking({ c1: record(undefined) }, 'c1')).toBe(false)
    expect(appliedWithoutTracking({}, 'c1')).toBe(false)
  })
})

describe('acceptedInDocument', () => {
  it('reads only its own flag, never tracked: an accepted suggestion stays a tracked apply', () => {
    const accepted = { ...record(true), acceptedInDocument: true }
    expect(acceptedInDocument({ c1: accepted }, 'c1')).toBe(true)
    expect(appliedWithoutTracking({ c1: accepted }, 'c1')).toBe(false)
    expect(acceptedInDocument({ c1: record(false) }, 'c1')).toBe(false)
    expect(acceptedInDocument({}, 'c1')).toBe(false)
  })

  it('hides Undo on the card once accepted, as after an apply without tracking', () => {
    expect(offersUndo({ c1: record(true) }, 'c1')).toBe(true)
    expect(offersUndo({ c1: { ...record(true), acceptedInDocument: true } }, 'c1')).toBe(false)
    expect(offersUndo({ c1: record(false) }, 'c1')).toBe(false)
  })
})

describe('APPLY_MODE_NOTE', () => {
  it('tells every Apply choice whether it can be undone, in the ticket words', () => {
    for (const mode of APPLY_MODES) expect(APPLY_MODE_NOTE[mode]).toMatch(/undone/)
    expect(APPLY_MODE_NOTE.tracked).toBe('Edits appear as tracked changes and can be undone.')
    expect(APPLY_MODE_NOTE.untracked).toBe("Edits are applied permanently and can't be undone.")
  })
})
