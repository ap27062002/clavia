// Area A — the list's pure logic: counts, filters, search, grouping, sort, dates, empty states and the address.
// Each test is named after the proof row it stands for (prd/proofs.md), where one exists.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template } from '@/clavia/data/templates'
import {
  type ListState,
  type Row,
  EMPTY_STATE,
  choicesFor,
  emptyFor,
  filterButtonLabel,
  fromSearch,
  groupRows,
  listDate,
  narrow,
  nextSort,
  placeUnder,
  rangeValue,
  rowsFor,
  sortRows,
  toSearch,
  viewCounts,
  whenWindow,
} from './listModel'

const NOW = new Date('2026-11-29T12:00:00').getTime()
const people = [
  { id: 'u-me', name: 'Roger Hale' },
  { id: 'u-a', name: 'Ana Ruiz' },
  { id: 'u-z', name: 'Zoe Lin' },
] as never[]

let n = 0
const row = (p: Partial<Row>): Row => {
  n += 1
  return {
    id: `t${n}`,
    t: {} as Template,
    name: `Template ${n}`,
    status: 'published',
    type: 'mutual_nda' as never,
    typeName: 'Mutual NDA',
    language: 'English',
    jurisdiction: 'England and Wales',
    fields: 3,
    ownerId: 'u-a',
    ownerName: 'Ana Ruiz',
    description: '',
    version: 1,
    lastUpdated: '2026-11-28T10:00:00',
    ...p,
  }
}
const st = (p: Partial<ListState>): ListState => ({ ...EMPTY_STATE, ...p })

let rows: Row[]
beforeEach(() => {
  n = 0
  rows = [
    row({ name: 'Mutual NDA', status: 'published', typeName: 'Mutual NDA', ownerId: 'u-me', ownerName: 'Roger Hale', lastUpdated: '2026-11-29T09:00:00' }),
    row({ name: 'Vendor MSA', status: 'draft', type: 'msa' as never, typeName: 'MSA', language: 'German', ownerId: 'u-z', ownerName: 'Zoe Lin', lastUpdated: '2026-11-20T09:00:00' }),
    row({ name: 'Order Form', status: 'draft', type: 'order_form' as never, typeName: 'Order Form', language: 'French', description: 'for hosting deals', lastUpdated: '2026-10-01T09:00:00' }),
    row({ name: 'Old NDA', status: 'archived', typeName: 'Mutual NDA', jurisdiction: '', lastUpdated: '2025-03-02T09:00:00' }),
  ]
})

describe('the list (feat.templates-list)', () => {
  it('proof.list-status-view-counts-and-all-status', () => {
    expect(viewCounts(rows, st({}), NOW)).toEqual({ all: 4, draft: 2, published: 1, archived: 1 })
    // counts follow the search and the filters
    expect(viewCounts(rows, st({ search: 'nda' }), NOW)).toEqual({ all: 2, draft: 0, published: 1, archived: 1 })
    expect(narrow(rows, st({ view: 'draft' }), NOW).map((r) => r.name)).toEqual(['Vendor MSA', 'Order Form'])
  })

  it('proof.list-filters-tick-at-once-and-join-with-and', () => {
    const s = st({ filters: { type: ['mutual_nda', 'msa'], language: ['English'] } })
    expect(narrow(rows, s, NOW).map((r) => r.name)).toEqual(['Mutual NDA', 'Old NDA'])
    expect(filterButtonLabel('type', ['mutual_nda', 'msa'], 'u-me', people)).toBe('Type: Mutual NDA +1')
    expect(filterButtonLabel('type', undefined, 'u-me', people)).toBe('Type')
  })

  it('proof.list-a-filter-offers-only-values-in-use-in-order', () => {
    const owners = choicesFor('owner', rows, st({}), 'u-me', people, NOW)
    expect(owners.map((c) => [c.label, c.count])).toEqual([
      ['Roger Hale (You)', 1],
      ['Ana Ruiz', 2],
      ['Zoe Lin', 1],
    ])
    const langs = choicesFor('language', rows, st({}), 'u-me', people, NOW).map((c) => c.label)
    expect(langs).toEqual(['English', 'French', 'German'])
    // a ticked value no template has now stays, at 0, so it can be unticked
    const ticked = choicesFor('language', rows, st({ filters: { language: ['Spanish'] } }), 'u-me', people, NOW)
    expect(ticked.find((c) => c.value === 'Spanish')).toMatchObject({ count: 0, on: true })
  })

  it('Last updated filters by window and by a custom range', () => {
    expect(whenWindow('2026-11-27T09:00:00', NOW)).toBe('This week')
    expect(whenWindow('2026-11-10T09:00:00', NOW)).toBe('This month')
    expect(whenWindow('2026-10-01T09:00:00', NOW)).toBe('Past 3 months')
    expect(whenWindow('2025-03-02T09:00:00', NOW)).toBe('Older')
    const s = st({ filters: { updated: [rangeValue('2026-11-15', '2026-11-29')] } })
    expect(narrow(rows, s, NOW).map((r) => r.name)).toEqual(['Mutual NDA', 'Vendor MSA'])
  })

  it('proof.list-search-matches-name-type-owner-and-description', () => {
    const names = (q: string) => narrow(rows, st({ search: q }), NOW).map((r) => r.name)
    expect(names('vendor')).toEqual(['Vendor MSA'])
    expect(names('msa')).toEqual(['Vendor MSA'])
    expect(names('zoe')).toEqual(['Vendor MSA'])
    expect(names('hosting')).toEqual(['Order Form'])
    expect(names('  ')).toHaveLength(4)
  })

  it('proof.list-empty-states-say-why-and-offer-the-way-out', () => {
    expect(emptyFor([], [], st({}), NOW)).toEqual({ kind: 'none-yet' })
    expect(emptyFor(rows, [], st({ search: 'zzz' }), NOW)).toEqual({ kind: 'no-match-search', text: 'zzz' })
    expect(emptyFor(rows, [], st({ filters: { language: ['Spanish'] } }), NOW)).toEqual({ kind: 'no-match-filters' })
    expect(emptyFor(rows, [], st({ view: 'archived' }), NOW)).toEqual({ kind: 'nothing-under', label: 'Archived' })
    expect(emptyFor(rows, rows, st({}), NOW)).toBeNull()
  })

  it('proof.list-grouping-headings-in-order', () => {
    expect(groupRows(rows, 'status', 'u-me', people).map((g) => [g.label, g.rows.length])).toEqual([
      ['Draft', 2],
      ['Published', 1],
      ['Archived', 1],
    ])
    expect(groupRows(rows, 'language', 'u-me', people).map((g) => g.label)).toEqual(['English', 'French', 'German'])
    expect(groupRows(rows, 'jurisdiction', 'u-me', people).map((g) => g.label)).toEqual(['England and Wales', 'None'])
  })

  it('proof.list-sorts-newest-updated-first-and-a-header-click-turns-it', () => {
    expect(sortRows(rows, EMPTY_STATE.sort).map((r) => r.name)).toEqual(['Mutual NDA', 'Vendor MSA', 'Order Form', 'Old NDA'])
    const byName = nextSort(EMPTY_STATE.sort, 'name')
    expect(byName).toEqual({ key: 'name', dir: 1 })
    expect(sortRows(rows, byName).map((r) => r.name)).toEqual(['Mutual NDA', 'Old NDA', 'Order Form', 'Vendor MSA'])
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

  it('the address keeps the view, filters, search, grouping and sort, and reads them back', () => {
    const s = st({
      view: 'draft',
      filters: { type: ['NDA', 'MSA'], updated: [rangeValue('2026-11-03', '2026-11-17')] },
      extra: ['updated'],
      search: 'nda',
      group: 'owner',
      sort: { key: 'name', dir: 1 },
    })
    const q = toSearch(s)
    expect(fromSearch(q)).toEqual(s)
    expect(toSearch(EMPTY_STATE)).toBe('')
    expect(fromSearch('')).toEqual(EMPTY_STATE)
  })

  it('a new copy shows right under the template it came from', () => {
    const copy = row({ name: 'Old NDA (copy)', lastUpdated: '2026-11-29T11:00:00' })
    const sorted = sortRows([...rows, copy], EMPTY_STATE.sort)
    expect(sorted[0]!.id).toBe(copy.id)
    const placed = placeUnder(sorted, { [copy.id]: rows[3]!.id })
    expect(placed.map((r) => r.name).slice(-2)).toEqual(['Old NDA', 'Old NDA (copy)'])
  })
})

describe('rows a person sees (legal-template.c.may-see)', () => {
  beforeEach(() => useTemplateStore.getState().reset())

  it('proof.list-version-cell-shows-the-published-version-and-no-deleted-row', () => {
    const { templates, people: ps, me } = useTemplateStore.getState()
    const out = rowsFor(templates, ps, ps.find((p) => p.id === me))
    const nda = out.find((r) => r.id === 'mutual-nda')!
    expect(nda.version).toBe(4) // the published v4, not Clavia's newer v5
    useTemplateStore.getState().update('mutual-nda', { deleted: { at: new Date().toISOString(), by: me, statusBefore: 'published' } })
    const after = useTemplateStore.getState()
    expect(rowsFor(after.templates, ps, ps.find((p) => p.id === me)).some((r) => r.id === 'mutual-nda')).toBe(false)
  })

  it('a non-legal person sees Published templates and what is shared with her only', () => {
    useTemplateStore.getState().signInAs('u-priya')
    const { templates, people: ps, me } = useTemplateStore.getState()
    const out = rowsFor(templates, ps, ps.find((p) => p.id === me))
    expect(out.length).toBeGreaterThan(0)
    // Published ones, plus only what is shared with her (Reseller Agreement, as an Editor)
    expect(out.filter((r) => r.status !== 'published').map((r) => r.id)).toEqual(['reseller'])
  })
})
