// A contract's activity is two reads merged into one list. The book orders a thread by
// time, then by row id (legal-activity.r.ordered-by-time-then-row-id), so two entries
// in the same millisecond read the same way on every load, whichever read returned first.

import { describe, expect, it } from 'vitest'
import { mergeActivity } from './contracts'
import type { RequestActivityRow } from './intakeRecords'

const row = (id: string, at: number): RequestActivityRow => ({ id, activity_key: id, at })

describe('mergeActivity', () => {
  it('orders by time, oldest first', () => {
    const merged = mergeActivity([row('late', 300)], [row('early', 100), row('mid', 200)])
    expect(merged.map((r) => r.id)).toEqual(['early', 'mid', 'late'])
  })

  it('breaks a tie in the same millisecond by row id, whatever order the reads came in', () => {
    const one = mergeActivity([row('b', 100)], [row('a', 100)])
    const other = mergeActivity([row('a', 100)], [row('b', 100)])
    expect(one.map((r) => r.id)).toEqual(['a', 'b'])
    expect(other.map((r) => r.id)).toEqual(['a', 'b'])
  })

  it('shows a row both reads returned once', () => {
    const merged = mergeActivity([row('a', 100)], [row('a', 100), row('b', 200)])
    expect(merged.map((r) => r.id)).toEqual(['a', 'b'])
  })
})
