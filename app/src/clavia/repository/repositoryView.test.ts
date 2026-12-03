import { describe, expect, it } from 'vitest'
import type { RepositoryRow } from '@/data/repository'
import {
  columnsFor,
  documentsWord,
  firstScreenGroups,
  firstScreenReady,
  foldMarks,
  GROUP_REACH_MARGIN,
  gridOf,
  groupName,
  groupPicture,
  groupsLoading,
  inRange,
  keepHeldGroups,
  listBody,
  monthTitle,
  newestCount,
  nextSort,
  pickDay,
  rangeLine,
  seedsByKey,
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

  // LB-921: a group the page-level `firstGroups` read seeded counts as "ready" the moment the
  // seed is fed in — the page never has to wait on a call that was never made.
  it('a seeded group counts as ready, with no call of its own', () => {
    expect(firstScreenReady(['a', 'b'], { a: 'ready', b: 'ready' })).toBe(true)
  })
})

describe('groupRows seeds a group\'s first batch, by key (LB-921)', () => {
  const row = (id: string): RepositoryRow => ({
    id,
    name: id,
    counterparty: '',
    counterparties: [],
    type: 'other',
    typeLabel: 'Other',
    status: 'active',
    statusLabel: 'Active',
    endDate: '',
    source: 'device-upload',
    sourceLabel: 'Device upload',
    fileFormat: 'pdf',
    access: 'editor',
    canEdit: true,
    canShare: false,
  })

  it('keys each group by its value, "~none" for a blank one (as groupKey does)', () => {
    const seeds = seedsByKey([
      { value: 'acme', rows: [row('d1')], hasMore: true },
      { value: '', rows: [row('d2')], hasMore: false },
    ])
    expect(Object.keys(seeds).sort()).toEqual(['acme', '~none'])
    expect(seeds.acme).toEqual({ rows: [row('d1')], hasMore: true })
    expect(seeds['~none']).toEqual({ rows: [row('d2')], hasMore: false })
  })

  it('is empty with no groupRows at all (an unseeded answer)', () => {
    expect(seedsByKey(undefined)).toEqual({})
  })
})

describe('how far ahead of the screen a group reads its own rows (LB-921)', () => {
  it('is small, so scrolling a long grouped list never fires every group at once', () => {
    // an 800px margin is what made one grouped load cost 22 calls on QA (LB-921); this must
    // stay well under it, whatever exact number is chosen
    expect(Number(GROUP_REACH_MARGIN.replace('px', ''))).toBeLessThan(800)
    expect(Number(GROUP_REACH_MARGIN.replace('px', ''))).toBeGreaterThan(0)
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

describe('LB-850: a new read keeps what is on screen', () => {
  const base = { group: 'counterparty' as const, heldGroup: 'counterparty' as const, waiting: true, failed: false, forbidden: false }
  it('grouped, a new filter, search or sort keeps the groups last shown while its read is out', () => {
    expect(keepHeldGroups(base)).toBe(true)
  })
  it('lets the new groups show once they are back', () => {
    expect(keepHeldGroups({ ...base, waiting: false })).toBe(false)
  })
  it('a switch to a DIFFERENT grouping keeps the old one held too, faded, until the new one answers (LB-881)', () => {
    expect(keepHeldGroups({ ...base, heldGroup: 'type' })).toBe(true)
  })
  it('a failure, a refusal or nothing held shows its own state', () => {
    expect(keepHeldGroups({ ...base, heldGroup: '' })).toBe(false)
    expect(keepHeldGroups({ ...base, failed: true })).toBe(false)
    expect(keepHeldGroups({ ...base, forbidden: true })).toBe(false)
    expect(keepHeldGroups({ ...base, group: '' })).toBe(false)
  })
})

describe('LB-850: "All N" stays steady', () => {
  it('keeps the last N while a read is out', () => {
    const seen = newestCount({ at: 0 }, 12, 1000)
    expect(newestCount(seen, undefined, undefined)).toBe(seen)
    expect(seen.n).toBe(12)
  })
  it('an older answer from the cache never puts back an older N', () => {
    const seen = newestCount({ at: 0 }, 12, 2000)
    expect(newestCount(seen, 11, 1000).n).toBe(12)
  })
  it('a newer answer moves it', () => {
    const seen = newestCount({ at: 0 }, 11, 1000)
    expect(newestCount(seen, 12, 2000)).toEqual({ n: 12, at: 2000 })
  })
  it('knows nothing before the first answer', () => {
    expect(newestCount({ at: 0 }, undefined, undefined).n).toBeUndefined()
  })
})

describe('the range calendar looks as the design draws it (LB-855)', () => {
  it('titles the month in full', () => {
    expect(monthTitle(new Date(2026, 10, 1))).toBe('November 2026')
  })
  // LB-886: the range calendar used its own one-letter weekday heads ("M T W T F S S"); the book
  // says it is built like the app's own date picker (screen.repository-end-date-calendar: "make
  // sure this calendar picker and all is same as it is for the intake fields"), so it now reuses
  // DatePicker.tsx's own WEEKDAYS rather than a row of its own.
  it('heads the weeks with DatePicker.tsx\'s own two-letter weekdays, Monday first', async () => {
    const { WEEKDAYS } = await import('@/components/ui/calendar')
    expect(WEEKDAYS.join(' ')).toBe('Mo Tu We Th Fr Sa Su')
  })
})

describe('a group header\'s name (legal-repository-document.r.one-level-of-grouping, LB-848)', () => {
  it('a Counterparty group with no name, or a stored "-", is "No counterparty"', () => {
    expect(groupName('counterparty', { value: '', name: '', count: 2 })).toBe('No counterparty')
    expect(groupName('counterparty', { value: '', name: 'No counterparty', count: 2 })).toBe('No counterparty')
    expect(groupName('counterparty', { value: '-', name: '-', count: 3 })).toBe('No counterparty')
  })
  it('any other group keeps its own name; a Type group reads the full type name (LB-1654)', () => {
    expect(groupName('counterparty', { value: 'Acme Corp', name: 'Acme Corp', count: 1 })).toBe('Acme Corp')
    expect(groupName('type', { value: 'msa', name: 'MSA', count: 1 })).toBe('Master Services Agreement')
    expect(groupName('type', { value: 'other', name: '', count: 1 })).toBe('Other')
    expect(groupName('type', { value: 'lease', name: 'Lease', count: 1 })).toBe('Lease')
  })
})

describe('the group look (LB-851, LB-852, LB-853)', () => {
  // each V mark is "m7 <y1> 5 <dy> 5 <-dy>": its tip is at y1 + dy
  const tips = (d: string) => [...d.matchAll(/[mM]7 ?(\d+)(?:l| )5 ?(-?\d+)/g)].map(([, y, dy]) => Number(y) + Number(dy))
  it('Collapse all points both V marks in to the middle; Expand all points them out', () => {
    expect(tips(foldMarks(true))).toEqual([9, 15]) // top V tip down at 9, bottom V tip up at 15: inward
    expect(tips(foldMarks(false))).toEqual([4, 20]) // top tip up at 4, bottom tip down at 20: outward
  })
  it('a counterparty group shows a building, a type group shows layers', () => {
    expect(groupPicture('counterparty')).toBe('building')
    expect(groupPicture('type')).toBe('layers')
  })
})
