import { describe, expect, it } from 'vitest'
import { LEAD_FLOOR, MIN_GAP, TIGHT_GAP, fitColumns, tracksWidth } from '@/clavia/shared/fitColumns'

const px = (t: string) => parseFloat(t.replace('minmax(0, ', ''))
const total = (r: { tracks: string[]; gap: number }) => r.tracks.reduce((a, t) => a + px(t), 0) + r.gap * (r.tracks.length - 1)

describe('fitColumns (pbFit)', () => {
  // the Playbooks list: Name, Status, Clauses, Version, Owner, Last updated, the ⋯ column
  const yours = [151, 78, 62, 63, 129, 110, 28]

  it('LB-215: never asks for more room than there is, so the lead name is not cut', () => {
    // a gap that rounds UP at one decimal (… .x5 and over) used to overflow the row
    for (const avail of [900.4, 913.37, 1000.95, 1234.56, 777.77, 1440]) {
      const r = fitColumns(yours, avail)
      expect(total(r)).toBeLessThanOrEqual(avail + 1e-9)
      // the lead keeps its whole measured width
      expect(r.tracks[0]).toBe('minmax(0, 151px)')
    }
  })

  it('shares the spare room as the gap, to the tenth below', () => {
    const r = fitColumns([100, 100, 100], 400.29)
    expect(r.gap).toBe(50.1)
    expect(r.tracks).toEqual(['minmax(0, 100px)', '100px', '100px'])
  })

  it('the widest column but the last is the lead', () => {
    const r = fitColumns([80, 200, 90, 300], 1000)
    expect(r.tracks[1]).toBe('minmax(0, 200px)')
    expect(r.tracks[3]).toBe('300px')
  })

  it('when space is short, the lead gives way to its floor and the gap holds at the minimum', () => {
    const r = fitColumns([400, 100, 100, 28], 600)
    expect(r.gap).toBe(MIN_GAP)
    expect(r.tracks[0]).toBe(`${600 - 100 - 100 - 28 - 3 * MIN_GAP}px`)
    const floor = fitColumns([400, 300, 300, 28], 600)
    expect(floor.tracks[0]).toBe(`${LEAD_FLOOR}px`)
  })

  it('LB-273: with the lead at its floor, the gaps close before the last column is cut', () => {
    // Settings › Routing rules: #, Rule, When, Assign to, Handled by, Due in, On, the ⋯ column
    const rules = [58, 130, 219, 132, 177, 63, 44, 12]
    const r = fitColumns(rules, 862)
    expect(r.tracks[2]).toBe(`${LEAD_FLOOR}px`)
    expect(r.gap).toBeLessThan(MIN_GAP)
    expect(r.gap).toBeGreaterThanOrEqual(TIGHT_GAP)
    expect(total(r)).toBeLessThanOrEqual(862 + 1e-9)
    // past what even the closed gaps can hold, the gap stops at TIGHT_GAP and the table scrolls
    expect(fitColumns(rules, 700).gap).toBe(TIGHT_GAP)
  })

  it('LB-273: with shrinkTo, the widest other columns narrow together so the last stays in sight', () => {
    const rules = [58, 130, 219, 132, 177, 63, 44, 12]
    // Settings in a 1400px window gives the table 792px: the closed gaps alone are not enough
    const r = fitColumns(rules, 792, 96)
    expect(total(r)).toBeLessThanOrEqual(792 + 1e-9)
    expect(r.tracks[2]).toBe(`${LEAD_FLOOR}px`)
    // #, Due in, On and the menu column keep their widths
    expect([r.tracks[0], r.tracks[5], r.tracks[6], r.tracks[7]]).toEqual(['58px', '63px', '44px', '12px'])
    // never below shrinkTo: past that the table scrolls
    const narrow = fitColumns(rules, 401, 96)
    expect(narrow.tracks.map(px).every((x, i) => x >= Math.min(rules[i]!, 96))).toBe(true)
    // left out, nothing narrows but the lead
    expect(fitColumns(rules, 792).tracks[4]).toBe('177px')
  })
})


describe('tracksWidth', () => {
  it('adds the tracks and the gaps, so a fit wider than the room scrolls (LB-358)', () => {
    const fits = fitColumns([100, 200, 28], 600)
    expect(tracksWidth(fits.tracks, fits.gap)).toBeLessThanOrEqual(600)
    // the lead at its floor and still too wide for 300px: wider than the room
    const wide = fitColumns([300, 400, 300, 28], 300, 130)
    expect(tracksWidth(wide.tracks, wide.gap)).toBeGreaterThan(300)
  })
})
