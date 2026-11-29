import { describe, expect, it } from 'vitest'
import type { RepositoryRow } from '@/data/repository'
import {
  confirmLabel,
  groupRows,
  groupState,
  joinPages,
  matchesSearch,
  pickerItems,
  sampleGroups,
  stepIndex,
  tabCounts,
  toggleGroup,
  toggleRow,
  type PickerGroup,
  type Selection,
} from './repositoryPickerModel'

const TYPE_LABELS: Record<string, string> = { msa: 'MSA', nda: 'NDA', dpa: 'DPA', sow: 'SoW', lease: 'Lease' }

const row = (id: string, counterparty: string, type: string, name = `Doc ${id}`): RepositoryRow => ({
  id,
  name,
  counterparty,
  counterparties: counterparty ? [counterparty] : [],
  type,
  typeLabel: TYPE_LABELS[type] ?? type,
  status: 'active',
  statusLabel: 'Active',
  endDate: '',
  source: 'clavia',
  sourceLabel: 'Clavia',
  fileFormat: 'pdf',
  access: 'editor',
  canEdit: true,
  canShare: true,
})

// Acme 9 documents, Globex 4, Initech 3, Umbrella 2, Hooli 1
const ROWS: RepositoryRow[] = [
  ...Array.from({ length: 9 }, (_, i) => row(`a${i}`, 'Acme', i < 5 ? 'msa' : 'nda')),
  ...Array.from({ length: 4 }, (_, i) => row(`g${i}`, 'Globex', 'dpa')),
  ...Array.from({ length: 3 }, (_, i) => row(`i${i}`, 'Initech', 'sow')),
  row('u0', 'Umbrella', 'lease'),
  row('u1', 'Umbrella', 'msa'),
  row('h0', 'Hooli', 'nda', 'Mutual confidentiality'),
]

const group = (kind: 'counterparty' | 'type', value: string): PickerGroup => groupRows(ROWS, kind).find((g) => g.value === value)!
const none: Selection = new Map()

describe('a group heading takes the whole group (chat-thread.attach-context.r.a-group-heading-takes-the-whole-group)', () => {
  it('selects every document in the group, then lets them all go on a second click', () => {
    const acme = group('counterparty', 'Acme')
    const once = toggleGroup(none, acme)
    expect(once.selected.size).toBe(9)
    expect(groupState(acme, once.selected)).toBe('all')
    const twice = toggleGroup(once.selected, acme)
    expect(twice.selected.size).toBe(0)
    expect(groupState(acme, twice.selected)).toBe('none')
  })

  it('shows a dash, not a tick, once one row of a whole group is unticked, and the next click fills it', () => {
    const acme = group('counterparty', 'Acme')
    const all = toggleGroup(none, acme).selected
    const less = toggleRow(all, acme.rows[0]).selected
    expect(groupState(acme, less)).toBe('some')
    expect(less.size).toBe(8)
    expect(groupState(acme, toggleGroup(less, acme).selected)).toBe('all')
  })

  it('takes the whole group from All, not only the three rows it shows', () => {
    const acme = sampleGroups(ROWS).find((g) => g.kind === 'counterparty' && g.value === 'Acme')!
    expect(acme.shown).toHaveLength(3)
    expect(toggleGroup(none, acme).selected.size).toBe(9)
  })

  it('keeps documents chosen from another group', () => {
    const picked = toggleRow(none, group('counterparty', 'Hooli').rows[0]).selected
    expect(toggleGroup(picked, group('counterparty', 'Globex')).selected.size).toBe(5)
  })

  it('refuses a toggle past the limit and changes nothing', () => {
    const tooBig = toggleGroup(none, group('counterparty', 'Acme'), 5)
    expect(tooBig.refused).toBe(true)
    expect(tooBig.selected.size).toBe(0)
    const four = toggleGroup(none, group('counterparty', 'Globex'), 5).selected
    const fifth = toggleRow(four, ROWS[0], 5)
    expect(fifth.refused).toBe(false)
    const sixth = toggleRow(fifth.selected, ROWS[1], 5)
    expect(sixth.refused).toBe(true)
    expect(sixth.selected.size).toBe(5)
    // letting one go is never refused
    expect(toggleRow(fifth.selected, ROWS[0], 5).refused).toBe(false)
  })
})

describe('All shows a sample, the other tabs every group', () => {
  it('All is the top three counterparties and the top three types, up to three documents each', () => {
    const sample = sampleGroups(ROWS)
    expect(sample.filter((g) => g.kind === 'counterparty').map((g) => g.label)).toEqual(['Acme', 'Globex', 'Initech'])
    // MSA 6, NDA 5, DPA 4; SoW 3 and Lease 1 are left out
    expect(sample.filter((g) => g.kind === 'type').map((g) => g.label)).toEqual(['MSA', 'NDA', 'DPA'])
    expect(sample.every((g) => g.shown.length <= 3)).toBe(true)
  })

  it('Counterparty and Type list every group, the biggest first', () => {
    expect(groupRows(ROWS, 'counterparty').map((g) => g.label)).toEqual(['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli'])
    expect(groupRows(ROWS, 'type')).toHaveLength(5)
  })

  it('counts documents for All and groups for the other two', () => {
    expect(tabCounts(ROWS)).toEqual({ all: 19, counterparty: 5, type: 5 })
  })

  it('puts a document with no counterparty under "No counterparty"', () => {
    const g = groupRows([row('x', '', 'msa')], 'counterparty')
    expect(g[0]).toMatchObject({ value: '', label: 'No counterparty' })
  })

  it('draws headings with their rows, and gives a document under two headings two keys', () => {
    const items = pickerItems(ROWS, 'all', '')
    expect(items[0]).toMatchObject({ kind: 'heading', key: 'counterparty:Acme' })
    const keys = items.map((i) => i.key)
    expect(new Set(keys).size).toBe(keys.length)
    expect(items.filter((i) => i.kind === 'heading')).toHaveLength(6)
  })
})

describe('a search matches name, counterparty and type, and shows a flat list', () => {
  it('matches the name, the counterparty and the type label, whatever the case', () => {
    const hooli = ROWS.find((r) => r.id === 'h0')!
    expect(matchesSearch(hooli, 'CONFIDENTIALITY')).toBe(true)
    expect(matchesSearch(hooli, 'hoo')).toBe(true)
    expect(matchesSearch(hooli, 'nda')).toBe(true)
    expect(matchesSearch(hooli, 'acme')).toBe(false)
  })

  it('matches any of the counterparties a document keeps', () => {
    const two = { ...row('t', 'Acme', 'msa'), counterparties: ['Acme', 'Wayne'] }
    expect(matchesSearch(two, 'wayne')).toBe(true)
  })

  it('shows rows only, with no headings, whatever tab is on', () => {
    const items = pickerItems(ROWS, 'counterparty', 'dpa')
    expect(items.every((i) => i.kind === 'row')).toBe(true)
    expect(items).toHaveLength(4)
    expect(pickerItems(ROWS, 'all', 'nothing like this')).toEqual([])
  })
})

describe('the confirm button', () => {
  it('says "Add to chat" for one and names the count for more', () => {
    expect(confirmLabel(0)).toBe('Add to chat')
    expect(confirmLabel(1)).toBe('Add to chat')
    expect(confirmLabel(3)).toBe('Add 3 to chat')
  })
})

describe('arrow keys (chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard)', () => {
  it('moves through the list and wraps at both ends', () => {
    expect(stepIndex(-1, 1, 4)).toBe(0)
    expect(stepIndex(-1, -1, 4)).toBe(3)
    expect(stepIndex(3, 1, 4)).toBe(0)
    expect(stepIndex(0, -1, 4)).toBe(3)
    expect(stepIndex(0, 1, 0)).toBe(-1)
  })
})

describe('every page of List is read (List answers 25 rows a page whatever is asked)', () => {
  const page = (from: number, n: number, hasMore: boolean) => ({ rows: Array.from({ length: n }, (_, i) => row(`p${from + i}`, 'Acme', 'msa')), hasMore })

  it('asks the first page before anything is in', () => {
    expect(joinPages([])).toEqual({ rows: [], next: 0, truncated: false })
  })

  it('asks the next page while the last one says there is more, and stops at the last', () => {
    const two = joinPages([page(0, 25, true), page(25, 25, true)])
    expect(two.rows).toHaveLength(50)
    expect(two.next).toBe(2)
    const all = joinPages([page(0, 25, true), page(25, 25, true), page(50, 17, false)])
    expect(all).toMatchObject({ next: null, truncated: false })
    expect(all.rows).toHaveLength(67)
    expect(tabCounts(all.rows).all).toBe(67)
  })

  it('waits for a page still being read, keeping the rows before it', () => {
    const r = joinPages([page(0, 25, true), undefined])
    expect(r.rows).toHaveLength(25)
    expect(r.next).toBeNull()
  })

  it('stops at the cap and says the Repository holds more', () => {
    const pages = Array.from({ length: 8 }, (_, i) => page(i * 25, 25, true))
    const r = joinPages(pages)
    expect(r).toMatchObject({ next: null, truncated: true })
    expect(r.rows).toHaveLength(200)
  })

  it('keeps a document once when it shows on two pages', () => {
    const first = page(0, 25, true)
    const second = { rows: [first.rows[24], ...page(25, 3, false).rows], hasMore: false }
    expect(joinPages([first, second]).rows).toHaveLength(28)
  })
})
