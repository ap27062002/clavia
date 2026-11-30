import { describe, expect, it } from 'vitest'
import { parseGroups, type PickerDoc, type PickerGroup } from '@/data/repositoryPicker'
import {
  confirmLabel,
  groupState,
  nearEnd,
  pickerItems,
  rowMeta,
  stepIndex,
  tabCounts,
  toggleGroup,
  toggleRow,
  type Selection,
} from './repositoryPickerModel'

const doc = (id: string, counterparties: string[], type: string, typeLabel = type.toUpperCase()): PickerDoc => ({
  id,
  name: `Doc ${id}`,
  counterparty: counterparties[0] ?? '',
  counterparties,
  type,
  typeLabel,
})

// a group as Groups answers it: every id, but only the first three drawn
const group = (kind: 'counterparty' | 'type', value: string, ids: string[]): PickerGroup => ({
  kind,
  value,
  label: value || 'No counterparty',
  count: ids.length,
  docIds: ids,
  shown: ids.slice(0, 3).map((id) => doc(id, kind === 'counterparty' ? [value] : [], kind === 'type' ? value : 'msa')),
})

const ids = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}${i}`)
const ACME = group('counterparty', 'Acme', ids('a', 9))
const GLOBEX = group('counterparty', 'Globex', ids('g', 4))
const HOOLI = group('counterparty', 'Hooli', ['h0'])
const none: Selection = new Set()

describe('a group heading takes the whole group (chat-thread.attach-context.r.a-group-heading-takes-the-whole-group)', () => {
  it('selects every document in the group, then lets them all go on a second click', () => {
    const once = toggleGroup(none, ACME)
    expect(once.selected.size).toBe(9)
    expect(groupState(ACME, once.selected)).toBe('all')
    const twice = toggleGroup(once.selected, ACME)
    expect(twice.selected.size).toBe(0)
    expect(groupState(ACME, twice.selected)).toBe('none')
  })

  it('takes every id the server names, not only the three rows drawn', () => {
    expect(ACME.shown).toHaveLength(3)
    expect([...toggleGroup(none, ACME).selected]).toEqual(ACME.docIds)
  })

  it('shows a dash, not a tick, once one row of a whole group is unticked, and the next click fills it', () => {
    const all = toggleGroup(none, ACME).selected
    const less = toggleRow(all, 'a0').selected
    expect(groupState(ACME, less)).toBe('some')
    expect(less.size).toBe(8)
    expect(groupState(ACME, toggleGroup(less, ACME).selected)).toBe('all')
  })

  it('keeps documents chosen from another group', () => {
    const picked = toggleRow(none, 'h0').selected
    expect(toggleGroup(picked, GLOBEX).selected.size).toBe(5)
  })

  it('counts a document under two counterparties once, and its pick shows under both', () => {
    // the server puts a document with two counterparties under each of them
    const wayne = group('counterparty', 'Wayne', ['w0', 'a0'])
    const both = toggleGroup(none, wayne).selected
    expect(both.size).toBe(2)
    expect(groupState(ACME, both)).toBe('some')
    expect(toggleGroup(both, ACME).selected.size).toBe(10)
  })

  it('refuses a toggle past the limit and changes nothing', () => {
    const tooBig = toggleGroup(none, ACME, 5)
    expect(tooBig.refused).toBe(true)
    expect(tooBig.selected.size).toBe(0)
    const four = toggleGroup(none, GLOBEX, 5).selected
    const fifth = toggleRow(four, 'a0', 5)
    expect(fifth.refused).toBe(false)
    const sixth = toggleRow(fifth.selected, 'a1', 5)
    expect(sixth.refused).toBe(true)
    expect(sixth.selected.size).toBe(5)
    // letting one go is never refused
    expect(toggleRow(fifth.selected, 'a0', 5).refused).toBe(false)
  })
})

describe('what the list draws', () => {
  it('counts documents for All and groups for the other two, as the server totals them', () => {
    expect(tabCounts({ all: 42, counterparty: 23, type: 7, matched: 2 })).toEqual({ all: 42, counterparty: 23, type: 7 })
  })

  it('draws headings with their rows, and gives a document under two headings two keys', () => {
    const msa = group('type', 'msa', ['a0', 'a1', 'g0'])
    const items = pickerItems({ groups: [ACME, GLOBEX, HOOLI, msa] })
    expect(items[0]).toMatchObject({ kind: 'heading', key: 'counterparty:Acme' })
    expect(items.filter((i) => i.kind === 'heading')).toHaveLength(4)
    const keys = items.map((i) => i.key)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('shows a search or a link as rows only, with no headings', () => {
    const items = pickerItems({ flat: [doc('x', ['Acme'], 'msa'), doc('y', [], 'dpa')] })
    expect(items.every((i) => i.kind === 'row')).toBe(true)
    expect(items.map((i) => i.key)).toEqual(['q:x', 'q:y'])
    expect(pickerItems({ flat: [] })).toEqual([])
  })

  it('puts a document with no counterparty under "No counterparty"', () => {
    const page = parseGroups({ groups: [{ by: 'counterparty', key: '', label: 'No counterparty', count: 1, docIds: ['n0'], items: [] }] })
    expect(page.groups[0]).toMatchObject({ value: '', label: 'No counterparty', docIds: ['n0'] })
  })

  it('names in grey what the heading does not already say', () => {
    const two = doc('t', ['Acme', 'Wayne'], 'msa', 'MSA')
    expect(rowMeta(two, 'counterparty')).toBe('MSA')
    expect(rowMeta(two, 'type')).toBe('Acme, Wayne')
    expect(rowMeta(two)).toBe('Acme, Wayne · MSA')
    expect(rowMeta(doc('n', ['-'], 'dpa', 'DPA'))).toBe('DPA')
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

describe('the next page is read as the list nears its end', () => {
  it('asks once the scroll is within reach of the bottom, not before', () => {
    expect(nearEnd({ scrollTop: 0, clientHeight: 400, scrollHeight: 2000 })).toBe(false)
    expect(nearEnd({ scrollTop: 1500, clientHeight: 400, scrollHeight: 2000 })).toBe(true)
  })
})
