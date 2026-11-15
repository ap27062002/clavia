// The Gathering edits count (LB-842): N is the clauses whose run has finished, not an estimate.
import { describe, expect, it } from 'vitest'

import type { ClausePosition } from '../../types'
import { countFinished, nextShownFinished } from '../runProgress'

const rows = (...positions: ClausePosition[]) => positions.map((position) => ({ position }))

describe('countFinished', () => {
  it('counts only the rows that hold a verdict', () => {
    expect(countFinished(rows('unscored', 'unscored', 'unscored'))).toBe(0)
    expect(countFinished(rows('unacceptable', 'unscored', 'preferred', 'unscored'))).toBe(2)
  })

  it('counts a missing or not-covered verdict as finished', () => {
    expect(countFinished(rows('missing', 'none', 'unscored'))).toBe(2)
  })

  it('is 0 for an empty list', () => {
    expect(countFinished([])).toBe(0)
  })
})

describe('nextShownFinished', () => {
  it('shows the clauses finished as they land', () => {
    expect(nextShownFinished(0, 0, 20)).toBe(0)
    expect(nextShownFinished(0, 4, 20)).toBe(4)
    expect(nextShownFinished(4, 9, 20)).toBe(9)
  })

  it('never goes down within a run when a look reads fewer rows', () => {
    expect(nextShownFinished(9, 3, 20)).toBe(9)
    expect(nextShownFinished(9, 0, 20)).toBe(9)
  })

  it('never passes the total', () => {
    expect(nextShownFinished(0, 25, 20)).toBe(20)
    expect(nextShownFinished(20, 20, 20)).toBe(20)
    expect(nextShownFinished(18, 3, 12)).toBe(12)
  })

  it('is 0 when there are no clauses', () => {
    expect(nextShownFinished(5, 5, 0)).toBe(0)
    expect(nextShownFinished(0, -1, 10)).toBe(0)
  })
})
