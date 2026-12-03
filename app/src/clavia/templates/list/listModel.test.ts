// Area A — how the list lays out the server's answer: filter choices from facets, grouping under the server's
// headings, the Last updated ticks as the read's one range, dates, empty states and the address.
// Since LB-1544 the server narrows, searches, sorts and counts (listRead.test.ts sends and reads it); nothing here
// counts a row. Each test is named after the proof row it stands for (prd/proofs.md), where one exists.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  type ListState,
  type Row,
  EMPTY_STATE,
  choicesFrom,
  dropEmptyAdded,
  emptyFor,
  viewChoices,
  filterButtonLabel,
  fromSearch,
  groupRows,
  listDate,
  nextSort,
  placeUnder,
  rangeLabel,
  rangeValue,
  tickSpan,
  toSearch,
  updatedRange,
} from './listModel'

const NOW = new Date('2026-11-29T12:00:00').getTime()
const DAY = 86_400_000
const NAMES: Record<string, string> = { 'u-me': 'Roger Hale', 'u-a': 'Ana Ruiz', 'u-z': 'Zoe Lin' }
const nameOf = (id: string) => NAMES[id] ?? 'Unknown user'

let n = 0
const row = (p: Partial<Row>): Row => {
  n += 1
  return {
    id: `t${n}`,
    key: `k${n}`,
    name: `Template ${n}`,
    status: 'published',
    type: 'mutual_nda' as never,
    typeName: 'Mutual NDA',
    language: 'English',
    jurisdiction: 'England and Wales',
    fields: 3,
    ownerId: 'u-a',
    ownerName: 'Ana Ruiz',
    version: 1,
    lastUpdated: '2026-11-28T10:00:00',
    rights: { seeDraft: true, change: true, manage: true, comment: true, readOnly: false, clone: true, share: true },
    ...p,
  }
}
const st = (p: Partial<ListState>): ListState => ({ ...EMPTY_STATE, ...p })

let rows: Row[]
beforeEach(() => {
  n = 0
  rows = [
    row({ name: 'Mutual NDA', status: 'published', ownerId: 'u-me', ownerName: 'Roger Hale' }),
    row({ name: 'Vendor MSA', status: 'draft', type: 'msa' as never, typeName: 'MSA', language: 'German', ownerId: 'u-z' }),
    row({ name: 'Order Form', status: 'draft', type: 'order_form' as never, language: 'French' }),
    row({ name: 'Old NDA', status: 'archived', jurisdiction: '' }),
  ]
})

describe('the list lays out what the server counted (feat.templates-list)', () => {
  it('proof.list-a-filter-offers-only-values-in-use-in-order: the facet values with the server counts, (You) first, English first', () => {
    const facets = {
      owner: [
        { value: 'u-z', count: 1 },
        { value: 'u-a', count: 2 },
        { value: 'u-me', count: 1 },
      ],
      language: [
        { value: 'German', count: 1 },
        { value: 'French', count: 1 },
        { value: 'English', count: 2 },
      ],
    }
    expect(choicesFrom('owner', facets, st({}), 'u-me', nameOf).map((c) => [c.label, c.count])).toEqual([
      ['Roger Hale (You)', 1],
      ['Ana Ruiz', 2],
      ['Zoe Lin', 1],
    ])
    expect(choicesFrom('language', facets, st({}), 'u-me', nameOf).map((c) => c.label)).toEqual(['English', 'French', 'German'])
    // a ticked value the facet no longer has stays, at 0, so it can be unticked
    const ticked = choicesFrom('language', facets, st({ filters: { language: ['Spanish'] } }), 'u-me', nameOf)
    expect(ticked.find((c) => c.value === 'Spanish')).toMatchObject({ count: 0, on: true })
    // a blank is no value: no None among the choices (6.1 F.11)
    expect(choicesFrom('language', { language: [{ value: '', count: 3 }] }, st({}), 'u-me', nameOf)).toEqual([])
    // no facets yet: nothing offered
    expect(choicesFrom('type', undefined, st({}), 'u-me', nameOf)).toEqual([])
  })

  it('an owner the users lookup gives no name reads Unknown user, never the id', () => {
    const c = choicesFrom('owner', { owner: [{ value: '518514', count: 1 }] }, st({}), 'u-me', nameOf)
    expect(c[0]).toMatchObject({ value: '518514', label: 'Unknown user' })
  })

  it('proof.list-filters-tick-at-once-and-join-with-and: the filter reads its ticks', () => {
    expect(filterButtonLabel('type', ['mutual_nda', 'msa'], 'u-me', nameOf)).toBe('Type: Mutual Non-Disclosure Agreement +1')
    expect(filterButtonLabel('owner', ['u-me'], 'u-me', nameOf)).toBe('Owner: Roger Hale (You)')
    expect(filterButtonLabel('type', undefined, 'u-me', nameOf)).toBe('Type')
  })

  it('Last updated offers its four windows and a set range, with no count: the server does not count them', () => {
    const c = choicesFrom('updated', undefined, st({ filters: { updated: ['This week', rangeValue('2026-11-03', '2026-11-17')] } }), 'u-me', nameOf)
    expect(c.map((x) => [x.label, x.on, x.count])).toEqual([
      ['This week', true, undefined],
      ['This month', false, undefined],
      ['Past 3 months', false, undefined],
      ['Older', false, undefined],
      ['3–17 Nov', true, undefined],
    ])
  })

  it('proof.list-grouping-headings-in-order: the headings carry the server counts, not the loaded rows', () => {
    const counted = [
      { value: 'archived', count: 7 },
      { value: 'published', count: 30 },
      { value: 'draft', count: 12 },
    ]
    expect(groupRows(rows, 'status', counted, 'u-me', nameOf).map((g) => [g.label, g.count, g.rows.length])).toEqual([
      ['Draft', 12, 2],
      ['Published', 30, 1],
      ['Archived', 7, 1],
    ])
    expect(groupRows(rows, 'language', undefined, 'u-me', nameOf).map((g) => g.label)).toEqual(['English', 'French', 'German'])
    expect(groupRows(rows, 'jurisdiction', undefined, 'u-me', nameOf).map((g) => g.label)).toEqual(['England and Wales', 'None'])
    // a heading the server counts with no row loaded under it yet still shows
    expect(groupRows([], 'status', [{ value: 'draft', count: 4 }], 'u-me', nameOf)).toEqual([{ value: 'draft', label: 'Draft', count: 4, rows: [] }])
  })

  it('proof.list-sorts-newest-updated-first-and-a-header-click-turns-it', () => {
    expect(EMPTY_STATE.sort).toEqual({ key: 'updated', dir: -1 })
    const byName = nextSort(EMPTY_STATE.sort, 'name')
    expect(byName).toEqual({ key: 'name', dir: 1 })
    expect(nextSort(byName, 'name')).toEqual({ key: 'name', dir: -1 })
    // dates and numbers start newest or biggest first
    expect(nextSort(byName, 'fields')).toEqual({ key: 'fields', dir: -1 })
  })

  it('proof.list-dates-read-today-yesterday-day-month-and-the-year-when-not-this-one', () => {
    const now = new Date(NOW)
    expect(listDate('2026-11-29T09:05:00', now)).toBe('Today, 09:05')
    expect(listDate('2026-11-28T14:30:00', now)).toBe('Yesterday, 14:30')
    expect(listDate('2026-09-24T09:00:00', now)).toBe('24 Sep')
    expect(listDate('2025-03-02T09:00:00', now)).toBe('2 Mar 2025')
  })

  it('proof.list-empty-states-say-why-and-offer-the-way-out, from the server counts', () => {
    expect(emptyFor(0, { all: 0 }, st({}))).toEqual({ kind: 'none-yet' })
    expect(emptyFor(0, { all: 0 }, st({ search: 'zzz' }))).toEqual({ kind: 'no-match-search', text: 'zzz' })
    expect(emptyFor(0, { all: 0 }, st({ filters: { language: ['Spanish'] } }))).toEqual({ kind: 'no-match-filters' })
    // counts.all counts every status: something is left once the view is All Status
    expect(emptyFor(0, { all: 5 }, st({ view: 'archived' }))).toEqual({ kind: 'nothing-under', label: 'Archived' })
    expect(emptyFor(3, { all: 3 }, st({}))).toBeNull()
  })

  it('the address keeps the view, filters, search, grouping and sort, and reads them back', () => {
    const s = st({
      view: 'draft',
      filters: { type: ['NDA', 'MSA'], updated: [rangeValue('2026-11-03', '2026-11-17')] },
      extra: ['updated'],
      search: 'nda',
      group: 'owner',
      sort: { key: 'name', dir: 1 },
    })
    expect(fromSearch(toSearch(s))).toEqual(s)
    expect(toSearch(EMPTY_STATE)).toBe('')
    expect(fromSearch('')).toEqual(EMPTY_STATE)
  })

  it('a new copy shows right under the template it came from, matched by key', () => {
    const copy = row({ name: 'Old NDA (copy)' })
    const placed = placeUnder([copy, ...rows], { [copy.key]: rows[3]!.key })
    expect(placed.map((r) => r.name).slice(-2)).toEqual(['Old NDA', 'Old NDA (copy)'])
  })
})

describe('Last updated as the one range the read takes (legal-template.r.the-custom-range-calendar)', () => {
  it('a window counts back from now; a custom range takes both end days whole, in local time', () => {
    expect(tickSpan('This week', NOW)).toEqual({ from: NOW - 7 * DAY, to: NOW })
    expect(tickSpan('Older', NOW)).toEqual({ from: 0, to: NOW - 92 * DAY })
    expect(tickSpan(rangeValue('2026-11-03', '2026-11-17'), NOW)).toEqual({
      from: new Date(2026, 10, 3, 0, 0, 0, 0).getTime(),
      to: new Date(2026, 10, 17, 23, 59, 59, 999).getTime(),
    })
    expect(tickSpan('Someday', NOW)).toBeNull()
  })

  it('a one-day range reads its single day; two or more days keep the form (legal-template.r.the-custom-range-calendar)', () => {
    expect(rangeLabel(rangeValue('2026-12-01', '2026-12-01'))).toBe('1 Dec')
    expect(rangeLabel(rangeValue('2026-12-01', '2026-12-05'))).toBe('1–5 Dec')
    expect(rangeLabel(rangeValue('2026-11-28', '2026-12-02'))).toBe('28 Nov – 2 Dec')
  })

  it('ticks that touch make one exact range; ticks with a gap make the range that holds them, marked not exact', () => {
    expect(updatedRange(undefined, NOW)).toBeUndefined()
    expect(updatedRange(['This week', 'This month'], NOW)).toEqual({ from: NOW - 31 * DAY, to: NOW, exact: true })
    expect(updatedRange(['This week', 'Older'], NOW)).toEqual({ from: 0, to: NOW, exact: false })
  })
})

describe('an added filter whose menu closes empty comes off the bar (legal-template.r.an-added-filter-left-empty-goes)', () => {
  const withDate: ListState = { ...EMPTY_STATE, extra: ['updated'] }

  it('goes when its menu closes with nothing ticked: outside click or Escape (now null)', () => {
    expect(dropEmptyAdded(withDate, 'filter:updated', null).extra).toEqual([])
  })

  it('goes when another menu opens over it, or its own button is pressed again', () => {
    expect(dropEmptyAdded(withDate, 'filter:updated', 'filter:type').extra).toEqual([])
    expect(dropEmptyAdded(withDate, 'filter:updated', 'columns').extra).toEqual([])
  })

  it('stays while its menu is still the open one', () => {
    expect(dropEmptyAdded(withDate, 'filter:updated', 'filter:updated')).toBe(withDate)
  })

  it('stays when something is ticked in it', () => {
    const ticked: ListState = { ...withDate, filters: { updated: ['last-7'] } }
    expect(dropEmptyAdded(ticked, 'filter:updated', null)).toBe(ticked)
  })

  it('never takes a fixed filter (Type, Owner, Language) or a non-filter menu off', () => {
    expect(dropEmptyAdded(withDate, 'filter:type', null)).toBe(withDate)
    expect(dropEmptyAdded(withDate, 'columns', null)).toBe(withDate)
    expect(dropEmptyAdded(withDate, null, null)).toBe(withDate)
  })

  it('leaves the other added filter where it is', () => {
    const both: ListState = { ...EMPTY_STATE, extra: ['jurisdiction', 'updated'] }
    expect(dropEmptyAdded(both, 'filter:jurisdiction', null).extra).toEqual(['updated'])
  })
})

// LB-1781: which status views the menu offers (legal-template.r.the-status-view-counts; the PM's Q4 for an
// unanswered or failed may-see read, prd-work/pm/request-2026-12-02-lb-1781-status-view-questions.md)
describe('viewChoices', () => {
  it('offers a Legal person all four rows', () => {
    expect(viewChoices(true, undefined)).toEqual(['all', 'draft', 'published', 'archived'])
  })
  it('offers a Non-legal person every row while their may-see read has not answered or failed', () => {
    expect(viewChoices(false, undefined)).toEqual(['all', 'draft', 'published', 'archived'])
  })
  it('offers a Non-legal person with nothing shared only All Status and Published', () => {
    expect(viewChoices(false, { all: 32, draft: 0, published: 32, archived: 0 })).toEqual(['all', 'published'])
  })
  it('keeps Draft for a Non-legal person with a shared draft', () => {
    expect(viewChoices(false, { all: 33, draft: 1, published: 32, archived: 0 })).toEqual(['all', 'draft', 'published'])
  })
})
