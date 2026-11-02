import { describe, expect, it } from 'vitest'

import { mergeActivityReads, olderActivityOffsets } from './intakeRecords'

// LB-133: List Activity answers at most 100 rows a call, so a thread longer than that is read
// in more calls at real offsets, each reaching 10 rows back into the one before it.
describe('olderActivityOffsets', () => {
  it('needs no more reads while the first read covers what is asked', () => {
    expect(olderActivityOffsets(50)).toEqual([])
    expect(olderActivityOffsets(100)).toEqual([])
  })

  it('starts each further read 10 rows before the previous one ended', () => {
    expect(olderActivityOffsets(150)).toEqual([90])
    expect(olderActivityOffsets(200)).toEqual([90, 180])
    expect(olderActivityOffsets(300)).toEqual([90, 180, 270])
  })

  it('covers every row asked for', () => {
    for (const want of [101, 150, 190, 191, 250, 1000]) {
      const offsets = olderActivityOffsets(want)
      expect(offsets.at(-1)! + 100).toBeGreaterThanOrEqual(want)
    }
  })
})

describe('mergeActivityReads', () => {
  const rows = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => ({ id: `r${from + i}` }))

  it('keeps each row once where two reads overlap', () => {
    const merged = mergeActivityReads(rows(0, 100), rows(90, 190), 150)
    expect(merged).toHaveLength(150)
    expect(merged.map((r) => r.id)).toEqual(rows(0, 150).map((r) => r.id))
  })

  it('loses no row when one was written between the two reads', () => {
    // the first read ran after a new row landed on top, the older read ran before it
    const head = [{ id: 'new' }, ...rows(0, 99)]
    const merged = mergeActivityReads(head, rows(90, 190), 150)
    expect(merged.map((r) => r.id)).toEqual(['new', ...rows(0, 149).map((r) => r.id)])
  })

  it('stops at what was asked for', () => {
    expect(mergeActivityReads(rows(0, 100), rows(90, 190), 120)).toHaveLength(120)
  })
})
