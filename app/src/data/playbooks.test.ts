import { describe, expect, it } from 'vitest'

import { CLAUSE_COUNT_LIMIT, PLAYBOOK_READ_LIMIT, PLAYBOOKS_LIMIT, playbookTextEdits, playbookWriteOf, restOffsets, type PlaybookRow } from './playbooks'

// obj-lb-playbook.r.a-write-changes-only-what-was-edited: a playbook write changes only the
// fields the person edited, on top of the row as it is stored at that moment.

/** The row as another tab published it since this tab last read it. */
const storedNow: PlaybookRow = {
  id: 'rec-1',
  playbook_key: 'playbook-abc',
  name: 'Vendor MSA',
  description: 'For vendors',
  status: 'live',
  version: 3,
  published_version: 3,
  audience: 'restricted',
  shared_with: ['110241'],
  unique_name: 'vendor-msa',
  updated_at: 200,
  createdTime: 1,
  modifiedTime: 2,
  ownerUserId: '110241',
  lastModifiedBy: '110241',
}

describe('playbookWriteOf', () => {
  it('keeps every field the person did not edit as stored now', () => {
    const out = playbookWriteOf(storedNow, { name: 'Vendor MSA (2026)' })
    expect(out).toMatchObject({
      name: 'Vendor MSA (2026)',
      status: 'live',
      version: 3,
      published_version: 3,
      audience: 'restricted',
      shared_with: ['110241'],
      unique_name: 'vendor-msa',
      description: 'For vendors',
      playbook_key: 'playbook-abc',
    })
  })

  it('never sends the platform stamps or the record id', () => {
    const out = playbookWriteOf(storedNow, {})
    for (const k of ['id', 'createdTime', 'modifiedTime', 'ownerUserId', 'lastModifiedBy']) expect(out).not.toHaveProperty(k)
  })
})

describe('playbookTextEdits', () => {
  it('names only the field that was edited', () => {
    expect(playbookTextEdits({ name: 'A', description: 'd' }, { name: 'B', description: 'd' })).toEqual({ name: 'B' })
    expect(playbookTextEdits({ name: 'A', description: 'd' }, { name: 'A', description: 'e' })).toEqual({ description: 'e' })
  })

  it('names nothing for a clause-only edit, so a stale tab cannot put back an old name', () => {
    // the tab last read name "Old"; another tab renamed it to "Vendor MSA" since
    const edits = playbookTextEdits({ name: 'Old', description: 'd' }, { name: 'Old', description: 'd' })
    expect(edits).toEqual({})
    expect(playbookWriteOf(storedNow, { ...edits, updated_at: 300 })).toMatchObject({ name: 'Vendor MSA', status: 'live', updated_at: 300 })
  })

  it('keeps an edit to empty text', () => {
    expect(playbookTextEdits({ description: 'd' }, { description: '' })).toEqual({ description: '' })
  })
})

// LB-568: the Clauses column counts every clause, past the first page of 300 rows.
describe('restOffsets', () => {
  it('reads no more pages when the first held every clause row', () => {
    expect(restOffsets(120, false)).toEqual([])
  })

  it('reads every page after the first, up to the stated total', () => {
    expect(restOffsets(301, true)).toEqual([300])
    expect(restOffsets(900, true)).toEqual([300, 600])
    expect(restOffsets(901, true)).toEqual([300, 600, 900])
  })

  it('reads nothing more with no stated total, or past the count limit, so the count says it was cut', () => {
    expect(restOffsets(undefined, true)).toEqual([])
    expect(restOffsets(CLAUSE_COUNT_LIMIT + 1, true)).toEqual([])
  })
})

// LB-569: the Playbooks list reads every playbook, past the first page of 200.
describe('restOffsets for the playbook list', () => {
  const pages = (total: number | undefined, hasMore = true) => restOffsets(total, hasMore, PLAYBOOKS_LIMIT, PLAYBOOK_READ_LIMIT)
  it('reads no more pages when the first held every playbook', () => {
    expect(pages(40, false)).toEqual([])
  })
  it('reads every page after the first, 200 at a time, up to the stated total', () => {
    expect(pages(201)).toEqual([200])
    expect(pages(650)).toEqual([200, 400, 600])
  })
  it('reads nothing more with no stated total, or past the read limit', () => {
    expect(pages(undefined)).toEqual([])
    expect(pages(PLAYBOOK_READ_LIMIT + 1)).toEqual([])
  })
})
