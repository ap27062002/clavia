// LB-1654: the contract types read their full names, in the Repository and Templates alike, from one list
// (kind.legal-repository-type, legal-template.r.the-type-is-one-of-the-contract-types,
// legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types,
// dec.2026-12-02.contract-type-labels-are-the-full-names).
import { describe, expect, it } from 'vitest'

import { CONTRACT_TYPES, typeLabel } from '@/clavia/data/templates'
import { groupName } from '@/clavia/repository/repositoryView'
import { rowOf } from '@/clavia/templates/list/listRead'
import { CONTRACT_TYPE_FULL_LABEL, CONTRACT_TYPE_VALUES, contractTypeLabel } from './contractTypes'
import { REPOSITORY_TYPES, TYPE_LABEL, parseListAnswer } from './repository'
import { parseGroups } from './repositoryPicker'

// the PM's own expansions: pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement, MSA: Master
// Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work"; stored values unchanged
const FULL: [string, string][] = [
  ['mutual_nda', 'Mutual Non-Disclosure Agreement'],
  ['one_way_nda', 'One-way Non-Disclosure Agreement'],
  ['msa', 'Master Services Agreement'],
  ['dpa', 'Data Processing Agreement'],
  ['sow', 'Statement of Work'],
  ['order_form', 'Order Form'],
  ['notice_of_non_renewal', 'Notice of Non-renewal'],
  ['other', 'Other'],
]

describe('one list of contract-type labels, full names (LB-1654)', () => {
  it('the list holds the eight stored values, in order with Other last, each with its full name', () => {
    expect(CONTRACT_TYPE_VALUES.map((v) => [v, CONTRACT_TYPE_FULL_LABEL[v]])).toEqual(FULL)
  })

  it('Templates and the Repository give every type the same full label', () => {
    expect(CONTRACT_TYPES.map((c) => [c.value, c.label])).toEqual(FULL)
    expect(REPOSITORY_TYPES.map((t) => [t, TYPE_LABEL[t]])).toEqual(FULL)
    for (const [value, label] of FULL) {
      expect(typeLabel(value as (typeof CONTRACT_TYPES)[number]['value'])).toBe(label)
      expect(TYPE_LABEL[value as (typeof REPOSITORY_TYPES)[number]]).toBe(label)
    }
  })

  it('no short label is left anywhere in the list', () => {
    const labels = CONTRACT_TYPE_VALUES.map((v) => CONTRACT_TYPE_FULL_LABEL[v])
    for (const short of ['Mutual NDA', 'One-way NDA', 'MSA', 'DPA', 'SoW', 'SOW']) expect(labels).not.toContain(short)
  })

  it("a known type reads the app's label even when the server still sends its short words; an unknown one keeps the server's", () => {
    expect(contractTypeLabel('msa', 'MSA')).toBe('Master Services Agreement')
    expect(contractTypeLabel('sow', 'SoW')).toBe('Statement of Work')
    expect(contractTypeLabel('lease', 'Lease')).toBe('Lease')
    expect(contractTypeLabel('lease')).toBe('lease')
  })

  it('every place that reads a server answer shows the full name: Repository rows, chips and groups; the chat picker; the Templates list', () => {
    const list = parseListAnswer({
      ok: true,
      rows: [{ id: 'd1', name: 'Acme MSA', type: 'msa', typeLabel: 'MSA', status: 'active', source: 'device-upload' }],
      total: 1,
      all: 1,
      facets: { type: [{ value: 'dpa', label: 'DPA', count: 2 }, { value: 'sow', label: 'SoW', count: 1 }] },
      groups: [],
    })
    expect(list.ok).toBe(true)
    if (!list.ok) return
    expect(list.rows[0]!.typeLabel).toBe('Master Services Agreement')
    expect(list.facets.type.map((f) => f.label)).toEqual(['Data Processing Agreement', 'Statement of Work'])
    expect(groupName('type', { value: 'mutual_nda', name: 'Mutual NDA', count: 3 })).toBe('Mutual Non-Disclosure Agreement')

    const page = parseGroups({
      totals: { all: 1, counterparty: 0, type: 1 },
      groups: [{ by: 'type', key: 'one_way_nda', label: 'One-way NDA', count: 1, docIds: ['x'], items: [] }],
      items: [{ id: 'x', name: 'Kestrel NDA', type: 'one_way_nda', typeLabel: 'One-way NDA' }],
      facets: { type: [{ value: 'one_way_nda', label: 'One-way NDA', count: 1 }] },
      cursor: '',
    })
    expect(page.groups[0]!.label).toBe('One-way Non-Disclosure Agreement')
    expect(page.items[0]!.typeLabel).toBe('One-way Non-Disclosure Agreement')
    expect(page.facets!.type[0]!.label).toBe('One-way Non-Disclosure Agreement')

    const row = rowOf({ id: 't1', key: 'tpl-1', name: 'Vendor DPA', status: 'published', type: 'dpa', typeLabel: 'DPA' } as Parameters<typeof rowOf>[0], () => '')
    expect(row.typeName).toBe('Data Processing Agreement')
  })
})
