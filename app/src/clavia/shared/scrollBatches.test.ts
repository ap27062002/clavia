// A list read in batches as you scroll.
//
// Every failure here shows on screen without breaking a build: a row twice, rows out of
// order, a "more" while a batch is still out, or a failed later batch wiping the rows above.
import { describe, expect, it } from 'vitest'
import { mergeBatches, type BatchRead } from './scrollBatches'

type Row = { id: string }
const rows = (...ids: string[]): Row[] => ids.map((id) => ({ id }))
const done = (r: Row[], more: boolean, total?: number): BatchRead<Row> => ({ rows: r, loading: false, hasMore: more, total, refetch: () => {} })
const out = (): BatchRead<Row> => ({ loading: true, refetch: () => {} })
const failed = (refetch = () => {}): BatchRead<Row> => ({ loading: false, error: new Error('no'), refetch })
const idOf = (r: Row) => r.id

describe('mergeBatches', () => {
  it('joins the batches in order', () => {
    const m = mergeBatches([done(rows('a', 'b'), true, 4), done(rows('c', 'd'), false, 4)], idOf)
    expect(m.rows.map(idOf)).toEqual(['a', 'b', 'c', 'd'])
    expect(m.hasMore).toBe(false)
    expect(m.total).toBe(4)
  })

  it('shows a row once when it moved between two batches while they were read', () => {
    const m = mergeBatches([done(rows('a', 'b'), true), done(rows('b', 'c'), false)], idOf)
    expect(m.rows.map(idOf)).toEqual(['a', 'b', 'c'])
  })

  it('stops at the first batch that has not answered', () => {
    // batch 2 answered before batch 1: its rows would land above rows they come after
    const m = mergeBatches([done(rows('a'), true), out(), done(rows('c'), false)], idOf)
    expect(m.rows.map(idOf)).toEqual(['a'])
    expect(m.loadingMore).toBe(true)
    expect(m.hasMore).toBe(false)
  })

  it('is loading, with nothing to show, until the first batch answers', () => {
    const m = mergeBatches<Row>([out()], idOf)
    expect(m.loading).toBe(true)
    expect(m.rows).toEqual([])
    expect(m.loadingMore).toBe(false)
  })

  it('fails the list only when the first batch fails', () => {
    expect(mergeBatches<Row>([failed()], idOf).failed).toBe(true)
    const later = mergeBatches([done(rows('a'), true), failed()], idOf)
    expect(later.failed).toBe(false)
    expect(later.moreFailed).toBe(true)
    // the rows above a failed batch stay
    expect(later.rows.map(idOf)).toEqual(['a'])
    expect(later.hasMore).toBe(false)
  })

  it('asks every failed batch again on retry', () => {
    let asked = 0
    const m = mergeBatches([done(rows('a'), true), failed(() => (asked += 1))], idOf)
    m.retry()
    expect(asked).toBe(1)
  })

  it('takes "more" only from the last batch asked for', () => {
    expect(mergeBatches([done(rows('a'), true)], idOf).hasMore).toBe(true)
    expect(mergeBatches([done(rows('a'), true), done(rows('b'), false)], idOf).hasMore).toBe(false)
  })
})
