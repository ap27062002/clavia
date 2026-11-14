import { describe, expect, it } from 'vitest'
import { dateToDay, dayToDate } from './RepositoryDocumentPage'

// hp.date-shape-for-field-save: the custom date field and End date field must save a
// YYYY-MM-DD string, never an epoch timestamp — `Legal Repository | Update`'s `endDate` and
// `field` ops refuse anything else with "Pick a day on the calendar." (n_plan's `day()`).
describe('a picked day saves as YYYY-MM-DD, never an epoch timestamp (hp.date-shape-for-field-save)', () => {
  it('dateToDay: a Date at local midnight becomes its own YYYY-MM-DD, zero-padded', () => {
    expect(dateToDay(new Date(2027, 0, 31))).toBe('2027-01-31')
    expect(dateToDay(new Date(2026, 10, 4))).toBe('2026-11-04')
  })
  it('dateToDay never carries the day into UTC: a late-evening local date keeps its own day', () => {
    // 23:59 local on 4 Nov must read as 4 Nov, not shift a day east under UTC
    expect(dateToDay(new Date(2026, 10, 4, 23, 59))).toBe('2026-11-04')
  })
  it('dayToDate: round-trips a stored day back to a Date on that same day', () => {
    const d = dayToDate('2027-01-31')
    expect(d).toBeDefined()
    expect(dateToDay(d!)).toBe('2027-01-31')
  })
  it('dayToDate: a blank or unreadable value has no chosen day', () => {
    expect(dayToDate('')).toBeUndefined()
    expect(dayToDate('not a date')).toBeUndefined()
  })
  it('a full round trip through both directions is the identity', () => {
    for (const iso of ['2025-01-02', '2026-12-31', '2027-02-28']) {
      expect(dateToDay(dayToDate(iso)!)).toBe(iso)
    }
  })
})
