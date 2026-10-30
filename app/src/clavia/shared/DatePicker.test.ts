// The month grid.
//
// Calendar arithmetic is where date code goes wrong, and none of the ways show up as a
// crash: a month that begins on a Sunday, a leap February, a month that needs six rows, and
// the off-by-one between `getDay()`'s Sunday-first week and the Monday-first week this app
// reads in. Each of those is a silently wrong calendar, so each has a test.
import { describe, expect, it } from 'vitest'
import { monthGrid, sameDay, WEEKDAYS } from './DatePicker'

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

describe('monthGrid', () => {
  it('is always six weeks, so the popover never changes height', () => {
    // a short February, a 31-day month, and one that genuinely spills into six rows
    expect(monthGrid(2026, 1)).toHaveLength(42)
    expect(monthGrid(2026, 0)).toHaveLength(42)
    expect(monthGrid(2026, 7)).toHaveLength(42)
  })

  it('starts on a Monday, whatever day the month starts on', () => {
    for (const month of [0, 1, 6, 10]) {
      const first = monthGrid(2026, month)[0]!.date
      // 1 is Monday in `getDay()`'s Sunday-first week
      expect(first.getDay()).toBe(1)
    }
    expect(WEEKDAYS[0]).toBe('Mo')
  })

  // The off-by-one that Monday-first weeks invite: `getDay()` calls Sunday 0, so a month
  // beginning on a Sunday needs SIX leading days, not none.
  it('gives a month that begins on a Sunday a full leading week', () => {
    // 1 Nov 2026 is a Sunday
    const start = new Date(2026, 10, 1)
    expect(start.getDay()).toBe(0)
    const grid = monthGrid(2026, 10)
    expect(iso(grid[0]!.date)).toBe('2026-10-26')
    expect(grid.slice(0, 6).every((d) => !d.inMonth)).toBe(true)
    expect(iso(grid[6]!.date)).toBe('2026-11-01')
  })

  it('marks the neighbouring months’ days as out, and they are real dates', () => {
    const grid = monthGrid(2026, 10)
    // leading days belong to October and are still pickable
    expect(grid[0]!.inMonth).toBe(false)
    expect(grid[0]!.date.getMonth()).toBe(9)
    expect(grid.filter((d) => d.inMonth)).toHaveLength(30)
  })

  it('handles a leap February', () => {
    const feb = monthGrid(2028, 1).filter((d) => d.inMonth)
    expect(feb).toHaveLength(29)
    expect(iso(feb[28]!.date)).toBe('2028-02-29')
  })

  it('crosses a year boundary without losing a day', () => {
    const dec = monthGrid(2026, 11)
    const jan = monthGrid(2027, 0)
    // December's trailing days are January's, and January's leading days are December's
    expect(dec.at(-1)!.date.getFullYear()).toBe(2027)
    expect(jan[0]!.date.getFullYear()).toBe(2026)
  })

  it('never repeats or skips a day', () => {
    const grid = monthGrid(2026, 7)
    const days = grid.map((d) => iso(d.date))
    expect(new Set(days).size).toBe(42)
    for (let i = 1; i < grid.length; i++) {
      const gap = grid[i]!.date.getTime() - grid[i - 1]!.date.getTime()
      // whole days apart — tolerant of a DST shift, which moves the clock but not the date
      expect(Math.round(gap / 864e5)).toBe(1)
    }
  })
})

describe('sameDay', () => {
  it('ignores the time of day, which is the whole point', () => {
    expect(sameDay(new Date(2026, 10, 2, 9), new Date(2026, 10, 2, 17))).toBe(true)
  })

  it('is false for a different day, month or year, and for nothing at all', () => {
    expect(sameDay(new Date(2026, 10, 2), new Date(2026, 10, 3))).toBe(false)
    expect(sameDay(new Date(2026, 10, 2), new Date(2026, 9, 2))).toBe(false)
    expect(sameDay(new Date(2026, 10, 2), new Date(2025, 10, 2))).toBe(false)
    expect(sameDay(undefined, new Date())).toBe(false)
    expect(sameDay(new Date(), undefined)).toBe(false)
    expect(sameDay(undefined, undefined)).toBe(false)
  })
})
