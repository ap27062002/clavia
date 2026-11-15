import { describe, expect, it } from 'vitest'
import type { RepositoryField } from '@/data/repository'
import { dateToDay, dayToDate, highlightTargetFor } from './RepositoryDocumentPage'

const field = (sourceSentence: string, value: string): RepositoryField => ({
  key: 'Term',
  kind: 'text',
  value,
  read: value,
  sourceSentence,
  highlight: true,
})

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

// legal-repository-field.r.a-click-highlights-the-source-passage, item 7: a clicked field
// highlights its own source sentence when the server gave one — and, rather than highlight
// nothing, falls back to the field's plain value when it did not.
describe('what a clicked field marks in the document (highlightTargetFor)', () => {
  it('no field clicked (nothing, or a Document Field, which never sets one): nothing', () => {
    expect(highlightTargetFor(undefined)).toBe('')
  })
  it('a source sentence: that sentence, not the bare value', () => {
    expect(highlightTargetFor(field('This Agreement applies during the twelve months after the Effective date.', 'twelve months after the Effective date'))).toBe(
      'This Agreement applies during the twelve months after the Effective date.',
    )
  })
  it('no source sentence: falls back to the field’s own value', () => {
    expect(highlightTargetFor(field('', 'twelve months after the Effective date'))).toBe('twelve months after the Effective date')
  })
  it('the server says the value moved too far from what was read (70% rule): nothing', () => {
    expect(highlightTargetFor({ ...field('This Agreement applies during the twelve months.', 'five years'), highlight: false })).toBe('')
  })
  it('a source sentence of only whitespace counts as none: falls back to the value too', () => {
    expect(highlightTargetFor(field('   ', 'twelve months after the Effective date'))).toBe('twelve months after the Effective date')
  })
})
