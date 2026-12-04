// Area A — the list's read (LB-1544): the parameters Read list gets for each state of the list, and the answer as
// rows and rights. The reply below is the wiring guide's example shape; the server is faked only in tests.
import { describe, expect, it } from 'vitest'
import { EMPTY_STATE, rangeValue, type ListState } from '@/clavia/templates/list/listModel'
import { LIST_PIECE, listParams, rowMay, rowOf, type ServerListRow } from '@/clavia/templates/list/listRead'

const NOW = new Date('2026-11-29T12:00:00').getTime()
const DAY = 86_400_000
const st = (p: Partial<ListState>): ListState => ({ ...EMPTY_STATE, ...p })

/** The guide's Read list row. */
const SERVER_ROW: ServerListRow = {
  id: 'e_6b0c1',
  key: 'tpl-6b0c9f',
  name: 'Mutual NDA',
  status: 'published',
  version: 2,
  latestVersion: 3,
  publishedVersion: 2,
  owner: '518514',
  type: 'mutual_nda',
  typeLabel: 'Mutual NDA',
  language: 'English',
  jurisdiction: 'England and Wales',
  placeholderStyle: 'square',
  description: '',
  fields: 7,
  lastUpdated: 1796000000000,
  createdOn: 1795000000000,
  clonedFrom: '',
  chatId: '6b0c',
  rights: { seeDraft: true, change: true, editContent: true, manage: true, comment: true, readOnly: false, clone: true, share: true } as never,
}

describe('what the list sends (Legal Template | Read, op list)', () => {
  it('the first piece of the list as it opens: All Status, newest updated first, 25 rows', () => {
    expect(listParams(EMPTY_STATE, 0, NOW)).toEqual({ op: 'list', view: 'all', sort: { field: 'lastUpdated', order: 'desc' }, offset: 0, limit: LIST_PIECE })
    expect(LIST_PIECE).toBe(25)
  })

  it('the view, search, ticks, sort and grouping go to the server, which narrows and counts', () => {
    const p = listParams(
      st({
        view: 'draft',
        search: '  mutual nda ',
        filters: { type: ['mutual_nda'], owner: ['518514'], language: [], jurisdiction: ['England and Wales'] },
        group: 'status',
        sort: { key: 'name', dir: 1 },
      }),
      50,
      NOW,
    )
    expect(p).toEqual({
      op: 'list',
      view: 'draft',
      search: 'mutual nda',
      // an empty filter is no filter
      filters: { type: ['mutual_nda'], owner: ['518514'], jurisdiction: ['England and Wales'] },
      sort: { field: 'name', order: 'asc' },
      groupBy: 'status',
      offset: 50,
      limit: 25,
    })
  })

  it('every heading sorts by its own field', () => {
    const field = (key: ListState['sort']['key']) => listParams(st({ sort: { key, dir: -1 } }), 0, NOW).sort
    expect(field('updated')).toEqual({ field: 'lastUpdated', order: 'desc' })
    expect(field('owner')).toEqual({ field: 'owner', order: 'desc' })
    expect(field('fields')).toEqual({ field: 'fields', order: 'desc' })
  })

  it('Last updated goes as one {from, to} range in epoch ms', () => {
    expect(listParams(st({ filters: { updated: ['This week'] } }), 0, NOW).filters).toEqual({ lastUpdated: { from: NOW - 7 * DAY, to: NOW } })
    const r = listParams(st({ filters: { updated: [rangeValue('2026-11-03', '2026-11-17')] } }), 0, NOW).filters?.lastUpdated
    expect(r).toEqual({ from: new Date(2026, 10, 3).getTime(), to: new Date(2026, 10, 17, 23, 59, 59, 999).getTime() })
  })
})

describe('what the list reads from the answer', () => {
  it('a row: the cells, times from epoch ms, the version in use, and the server rights', () => {
    const r = rowOf(SERVER_ROW, (id) => (id === '518514' ? 'Roger Hale' : 'Unknown user'))
    expect(r).toMatchObject({
      id: 'e_6b0c1',
      key: 'tpl-6b0c9f',
      name: 'Mutual NDA',
      status: 'published',
      type: 'mutual_nda',
      typeName: 'Mutual Non-Disclosure Agreement', // the app's own label, not the server's short words (LB-1654)
      language: 'English',
      jurisdiction: 'England and Wales',
      fields: 7,
      ownerId: '518514',
      ownerName: 'Roger Hale',
      // the version in use, not the newer one Clavia saved (legal-template.r.the-version-cell)
      version: 2,
      lastUpdated: new Date(1796000000000).toISOString(),
    })
    expect(r.rights).toMatchObject({ manage: true, clone: true, share: true, seeDraft: true })
  })

  it('a row with no name, type or rights: "Untitled template", Other, and no right given', () => {
    const r = rowOf({ id: 'e_2', key: '', status: 'draft' }, () => 'Unknown user')
    expect(r).toMatchObject({ key: 'e_2', name: 'Untitled template', type: 'other', typeName: 'Other', fields: 0, version: 1, ownerName: 'Unknown user' })
    expect(Object.values(r.rights).every((x) => x === false)).toBe(true)
  })

  it('the row ⋯ and the Status cell offer only what the server rights allow (legal-template.r.every-control-shows-only-to-who-may)', () => {
    const owner = rowOf(SERVER_ROW, () => '')
    expect([rowMay.clone(owner), rowMay.share(owner), rowMay.archive(owner), rowMay.restore(owner), rowMay.delete(owner), rowMay.changeStatus(owner)]).toEqual([
      true,
      true,
      true,
      false,
      true,
      true,
    ])
    const archived = rowOf({ ...SERVER_ROW, status: 'archived' }, () => '')
    expect([rowMay.archive(archived), rowMay.restore(archived)]).toEqual([false, true])
    // a published-only reader: Open and Download, nothing else
    const reader = rowOf({ ...SERVER_ROW, rights: { seeDraft: false } }, () => '')
    expect([rowMay.clone(reader), rowMay.share(reader), rowMay.archive(reader), rowMay.delete(reader), rowMay.changeStatus(reader)]).toEqual([false, false, false, false, false])
  })
})
