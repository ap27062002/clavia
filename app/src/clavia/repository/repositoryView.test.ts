import { describe, expect, it } from 'vitest'
import {
  columnsFor,
  documentsWord,
  firstScreenGroups,
  firstScreenReady,
  gridOf,
  groupsLoading,
  inRange,
  listBody,
  nextSort,
  pickDay,
  rangeLine,
} from './repositoryView'

describe('the columns (feat.repository-list.scope.table)', () => {
  it('are Name, Counterparty, Type, Status, End date and Source', () => {
    expect(columnsFor('').map((c) => c.label)).toEqual(['Name', 'Counterparty', 'Type', 'Status', 'End date', 'Source'])
  })
  // legal-repository-document.r.one-level-of-grouping
  it('the grouped column leaves the table', () => {
    expect(columnsFor('counterparty').map((c) => c.key)).not.toContain('counterparty')
    expect(columnsFor('type').map((c) => c.key)).not.toContain('type')
    expect(gridOf(columnsFor('type')).split(') ').length).toBe(6) // five tracks and the ⋯
  })
})

describe('a heading sorts (legal-repository-document.r.every-heading-sorts-and-blanks-go-last)', () => {
  it('a new column A to Z, the same again turned round, never off', () => {
    const a = nextSort({ field: 'createdOn', dir: 'desc' }, 'name')
    expect(a).toEqual({ field: 'name', dir: 'asc' })
    const b = nextSort(a, 'name')
    expect(b).toEqual({ field: 'name', dir: 'desc' })
    expect(nextSort(b, 'name')).toEqual({ field: 'name', dir: 'asc' })
  })
})

describe('what shows in place of the rows (legal-repository-document.r.nothing-matches-says-why)', () => {
  const base = { available: true, forbidden: false, error: false, loading: false, shown: 0, all: 0, filtersOn: false, query: '' }
  it('says the Repository is not connected while there is no data source', () => {
    expect(listBody({ ...base, available: false })).toBe('not-connected')
  })
  it('forbidden, then an error, then loading come before anything else', () => {
    expect(listBody({ ...base, forbidden: true, error: true })).toBe('forbidden')
    expect(listBody({ ...base, error: true, loading: true })).toBe('error')
    expect(listBody({ ...base, loading: true })).toBe('loading')
  })
  it('an empty Repository says "No documents yet."', () => {
    expect(listBody(base)).toBe('none-yet')
  })
  it('filters that leave nothing say so; a search that finds nothing says so', () => {
    expect(listBody({ ...base, all: 5, filtersOn: true })).toBe('no-match-filters')
    expect(listBody({ ...base, all: 5, query: 'acme' })).toBe('no-match-search')
    expect(listBody({ ...base, all: 5, query: 'acme', filtersOn: true })).toBe('no-match-search')
    expect(listBody({ ...base, all: 5, query: '   ' })).toBe('none-yet')
  })
  it('rows are rows', () => {
    expect(listBody({ ...base, shown: 3, filtersOn: true, query: 'x' })).toBe('rows')
  })
})

describe('the grouped view never flashes the empty state while it loads (feature-repository-list item 1)', () => {
  it('not grouped: never the groups loading state, whatever else is true', () => {
    expect(groupsLoading('', false, true)).toBe(false)
    expect(groupsLoading('', true, false)).toBe(false)
  })
  it('grouped, with no answer yet for THIS ask: loading, even if an old answer is held', () => {
    expect(groupsLoading('type', false, false)).toBe(true)
    expect(groupsLoading('type', false, true)).toBe(true)
  })
  it('grouped, still reading: loading, even once an answer for this ask exists', () => {
    expect(groupsLoading('counterparty', true, true)).toBe(true)
  })
  it('grouped, answered and settled: not loading', () => {
    expect(groupsLoading('type', true, false)).toBe(false)
  })
  // the first-screen groups' own first batches hold the page's loading state open too
  it('grouped, answered and settled, but the first-screen groups are still reading: loading', () => {
    expect(groupsLoading('type', true, false, false)).toBe(true)
  })
  it('grouped, answered and settled, and the first-screen groups are all back: not loading', () => {
    expect(groupsLoading('type', true, false, true)).toBe(false)
  })
})

describe('the first screen of a grouped list appears at once (PR 646 follow-up)', () => {
  it('the first N open groups, in order, are the first-screen groups', () => {
    const keys = ['a', 'b', 'c', 'd']
    expect(firstScreenGroups(keys, {}, 2)).toEqual(['a', 'b'])
    expect(firstScreenGroups(keys, {}, 10)).toEqual(keys)
  })
  it('a closed group is skipped, so the next open one takes its place', () => {
    expect(firstScreenGroups(['a', 'b', 'c', 'd'], { b: true }, 2)).toEqual(['a', 'c'])
  })
  it('the default N comfortably covers a first screen', () => {
    expect(firstScreenGroups(Array.from({ length: 20 }, (_, i) => String(i)), {}).length).toBe(12)
  })

  it('not ready until every first-screen key has reported something other than loading', () => {
    expect(firstScreenReady(['a', 'b'], {})).toBe(false)
    expect(firstScreenReady(['a', 'b'], { a: 'ready' })).toBe(false)
    expect(firstScreenReady(['a', 'b'], { a: 'ready', b: 'loading' })).toBe(false)
  })
  it('ready once every first-screen key is back, with rows or with an error', () => {
    expect(firstScreenReady(['a', 'b'], { a: 'ready', b: 'ready' })).toBe(true)
    expect(firstScreenReady(['a', 'b'], { a: 'ready', b: 'error' })).toBe(true)
  })
  it('vacuously ready with no first-screen groups (ungrouped, or no groups yet)', () => {
    expect(firstScreenReady([], {})).toBe(true)
  })
})

describe('a group header says its count in words (legal-repository-document.r.a-group-header-says-its-name-and-count)', () => {
  it('one document, two documents', () => {
    expect(documentsWord(1)).toBe('1 document')
    expect(documentsWord(2)).toBe('2 documents')
  })
})

describe('the custom range (legal-repository-document.r.a-custom-range-includes-both-ends)', () => {
  it('first click the start, second the end, a third starts over', () => {
    const a = pickDay({ start: '', end: '' }, '2026-03-10')
    expect(a).toEqual({ start: '2026-03-10', end: '' })
    const b = pickDay(a, '2026-03-20')
    expect(b).toEqual({ start: '2026-03-10', end: '2026-03-20' })
    expect(pickDay(b, '2026-04-01')).toEqual({ start: '2026-04-01', end: '' })
  })
  it('swaps an end picked before the start', () => {
    expect(pickDay({ start: '2026-03-10', end: '' }, '2026-03-01')).toEqual({ start: '2026-03-01', end: '2026-03-10' })
  })
  it('the line under the calendar', () => {
    expect(rangeLine({ start: '', end: '' })).toBe('Pick a start date')
    expect(rangeLine({ start: '2025-01-02', end: '' })).toBe('2 Jan 2025 – pick an end')
    expect(rangeLine({ start: '2025-01-02', end: '2025-02-05' })).toBe('2 Jan 2025 – 5 Feb 2025')
  })
  it('includes both end days', () => {
    const p = { start: '2026-03-10', end: '2026-03-20' }
    expect(inRange(p, '2026-03-10')).toBe(true)
    expect(inRange(p, '2026-03-20')).toBe(true)
    expect(inRange(p, '2026-03-21')).toBe(false)
  })
})
