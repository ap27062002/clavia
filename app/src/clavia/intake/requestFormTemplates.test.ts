// LB-1580: the request form offers the Published templates the server holds, by the key Create Request reads.
import { describe, expect, it } from 'vitest'
import type { ListAnswer, ServerListRow } from '@/clavia/templates/list/listRead'
import { OFFER_PIECE, choicesOnTheForm, offerLine, offerParams, offeredOf, readEveryOffered } from './requestFormTemplates'

const row = (p: Partial<ServerListRow>): ServerListRow => ({ id: 'e_1', key: 'tpl-1', name: 'Mutual NDA', status: 'published', ...p })

const answer = (rows: ServerListRow[], total: number, offset = 0): ListAnswer => ({
  rows,
  total,
  counts: { all: total, draft: 0, published: total, archived: 0 },
  facets: {},
  offset,
  limit: OFFER_PIECE,
})

describe('what the form asks for (Legal Template | Read, op list)', () => {
  it('the Published view, by name, the largest piece the read gives', () => {
    expect(offerParams(0)).toEqual({ op: 'list', view: 'published', sort: { field: 'name', order: 'asc' }, offset: 0, limit: 500 })
    expect(offerParams(500).offset).toBe(500)
  })
})

describe('what the form offers', () => {
  it('each Published template once, by its key — the id Create Request finds a template by', () => {
    const offered = offeredOf([
      row({ id: 'e_a', key: 'tpl-a', name: 'Vendor MSA', type: 'msa', typeLabel: 'MSA' }),
      row({ id: 'e_b', key: 'tpl-b', name: 'Mutual NDA' }),
      row({ id: 'e_a', key: 'tpl-a', name: 'Vendor MSA' }),
    ])
    expect(offered.map((t) => t.id)).toEqual(['tpl-a', 'tpl-b'])
    expect(offered[0]).toEqual({ id: 'tpl-a', name: 'Vendor MSA', typeName: 'MSA' })
  })

  it('never a Draft or an Archived one, nor a row with no key', () => {
    const offered = offeredOf([row({ key: 'd', status: 'draft' }), row({ key: 'x', status: 'archived' }), row({ key: '' }), row({ key: 'p' })])
    expect(offered.map((t) => t.id)).toEqual(['p'])
  })

  it('a row with no name is named as the Templates list names it', () => {
    expect(offeredOf([row({ name: '' })])[0]!.name).toBe('Untitled template')
  })
})

describe('reading every Published template', () => {
  it('reads piece after piece until the total is in', async () => {
    const all = Array.from({ length: 1_100 }, (_, i) => row({ id: `e_${i}`, key: `tpl-${i}` }))
    const asked: number[] = []
    const offered = await readEveryOffered(async (offset) => {
      asked.push(offset)
      return answer(all.slice(offset, offset + OFFER_PIECE), all.length, offset)
    })
    expect(asked).toEqual([0, 500, 1000])
    expect(offered).toHaveLength(1_100)
  })

  it('one read when the first piece holds them all, and none offered when the library has none Published', async () => {
    let reads = 0
    expect(
      await readEveryOffered(async () => {
        reads++
        return answer([], 0)
      }),
    ).toEqual([])
    expect(reads).toBe(1)
  })

  it('stops on an empty piece even when the total says there is more', async () => {
    let reads = 0
    const offered = await readEveryOffered(async (offset) => {
      reads++
      return answer(offset === 0 ? [row({})] : [], 40, offset)
    })
    expect(reads).toBe(2)
    expect(offered).toHaveLength(1)
  })

  it('a failed read fails the whole offer', async () => {
    await expect(readEveryOffered(async () => Promise.reject(new Error('502')))).rejects.toThrow('502')
  })
})

describe('the choices on the form', () => {
  const offered = offeredOf([row({ key: 'tpl-a', name: 'Vendor MSA' }), row({ key: 'tpl-b', name: 'Mutual NDA' })])

  it('a choice still offered stays; one archived or deleted since is gone, by the name it had when picked', () => {
    const { live, gone } = choicesOnTheForm(['tpl-a', 'tpl-c'], offered, { 'tpl-a': 'Vendor MSA', 'tpl-c': 'SaaS MSA' })
    expect(live.map((t) => t.id)).toEqual(['tpl-a'])
    expect(gone).toEqual([{ id: 'tpl-c', name: 'SaaS MSA' }])
  })

  it('a gone one with no name kept is still named', () => {
    expect(choicesOnTheForm(['tpl-z'], offered, {}).gone).toEqual([{ id: 'tpl-z', name: 'A template' }])
  })
})

describe('the Our templates tile', () => {
  it('says the read is out, that it failed, or how many it can offer', () => {
    expect(offerLine('loading', 0)).toBe('Loading templates…')
    expect(offerLine('failed', 0)).toBe('The templates could not be loaded')
    expect(offerLine('ready', 3)).toBe('3 approved, ready to fill')
    expect(offerLine('ready', 0)).toBe('0 approved, ready to fill')
  })
})
