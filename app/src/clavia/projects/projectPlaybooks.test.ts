// A project points at playbooks by their KEY, and reads them from the live playbook rows
// (LB-49), not from the prototype's seeded store no other screen reads any more.

import { describe, expect, it } from 'vitest'
import type { PlaybookRow } from '@/data/playbooks'
import { playbookChoices, projectPlaybookItems } from './projectPlaybooks'

const pb = (playbook_key: string, name: string, updated_at?: number): PlaybookRow => ({
  id: `e_${playbook_key}`,
  playbook_key,
  name,
  updated_at,
})

const rows = [pb('pb-nda', 'Mutual NDA', Date.UTC(2026, 9, 30)), pb('pb-msa', 'MSA', Date.UTC(2026, 9, 29))]
const counts = new Map([
  ['pb-nda', 1],
  ['pb-msa', 4],
])

describe('projectPlaybookItems', () => {
  it('lists each attached playbook from its live row, by key, with its clause count', () => {
    expect(projectPlaybookItems(['pb-msa', 'pb-nda'], rows, counts)).toEqual([
      { id: 'pb:pb-msa', type: 'playbook', name: 'MSA', about: '4 clauses', updated: '2026-10-29T00:00:00.000Z', ref: 'pb-msa' },
      { id: 'pb:pb-nda', type: 'playbook', name: 'Mutual NDA', about: '1 clause', updated: '2026-10-30T00:00:00.000Z', ref: 'pb-nda' },
    ])
  })

  it('drops an id no live playbook has, rather than opening a playbook that is not there', () => {
    expect(projectPlaybookItems(['saas', 'pb-nda'], rows, counts).map((it) => it.ref)).toEqual(['pb-nda'])
  })

  it('matches by key, never by record id', () => {
    expect(projectPlaybookItems(['e_pb-nda'], rows, counts)).toEqual([])
  })

  it('reads a playbook with no clause rows as 0 clauses and no time as empty', () => {
    const [item] = projectPlaybookItems(['pb-new'], [pb('pb-new', 'Draft')], counts)
    expect(item).toMatchObject({ about: '0 clauses', updated: '' })
  })
})

describe('playbookChoices', () => {
  it('offers every live playbook by its key, with its clause count', () => {
    expect(playbookChoices(rows, counts)).toEqual([
      { id: 'pb-nda', label: 'Mutual NDA', sub: '1 clause' },
      { id: 'pb-msa', label: 'MSA', sub: '4 clauses' },
    ])
  })

  it('names an unnamed playbook rather than offering a blank line', () => {
    expect(playbookChoices([pb('pb-x', '')], counts)).toEqual([{ id: 'pb-x', label: 'Untitled playbook', sub: '0 clauses' }])
  })
})
