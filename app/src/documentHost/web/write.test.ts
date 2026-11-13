import { describe, expect, it, vi } from 'vitest'

import type { LegalDocumentDocApiInput } from '@/data/automationTypes'

import { UNREADABLE } from './read'
import { TWICE } from './replace'
import { CHANGED_SINCE, PART_WRITTEN, webReplace } from './write'

// LB-548: the write reads the document at one revision, sends the edit as guarded ops in one
// call, and answers what an undo needs — or why nothing was written.

const blocks = [
  { id: 'b1', md: '## 3. Term' },
  { id: 'b2', md: 'This Agreement lasts for two years.' },
  { id: 'b3', md: 'Either party may end it on thirty days notice.' },
]
const full = (revision: number) => ({ revision, doc: { tabs: [{ blocks: blocks.map((b) => ({ id: b.id, type: 'markdown', content: b.md })) }] } })
const outline = (revision: number) => ({ revision, blocks: blocks.map((b) => ({ id: b.id, type: 'paragraph', text: b.md, hash: `h-${b.id}` })) })

function service(answerOps: (body: unknown) => Record<string, unknown>, revisions = [4, 4]) {
  let reads = 0
  return vi.fn(async (input: LegalDocumentDocApiInput) => {
    if (input.method === 'POST') return answerOps(input.body)
    const r = revisions[Math.min(Math.floor(reads++ / 2), revisions.length - 1)]
    return input.path.endsWith('/outline') ? outline(r) : full(r)
  })
}
const me = () => ({ userId: '116448', name: 'Sujal' })
const doc = { artifactId: 'art_1' }

describe('applying a suggestion through the Doc API', () => {
  it('sends the tracked edit as one guarded op and answers what undo needs', async () => {
    const callDoc = service(() => ({ revision: 5, results: [{ ok: true, newIds: ['b2'], replaced: { b2: ['b2'] } }] }))
    const result = await webReplace(callDoc, doc, me, () => 1794310000000)('lasts for two years', 'lasts for three years', { tracked: true })
    const post = callDoc.mock.calls.find(([c]) => c.method === 'POST')![0]
    expect(post.path).toBe('/api/doc/art_1/ops')
    const body = post.body as { readRevision: number; ops: { ifRev: number; ifHash: string; target: { ids: string[] } }[] }
    expect(body.readRevision).toBe(4)
    expect(body.ops.map((o) => [o.target.ids[0], o.ifRev, o.ifHash])).toEqual([['b2', 4, 'h-b2']])
    expect(result.ok).toBe(true)
    expect(result.data).toEqual({
      revision: 5,
      tracked: true,
      at: '1794310000000',
      written: [
        {
          id: 'b2',
          ids: ['b2'],
          before: 'This Agreement lasts for two years.',
          after:
            'This Agreement lasts for <del data-by="116448" data-name="Sujal" data-at="1794310000000" data-kind="person">two</del><ins data-by="116448" data-name="Sujal" data-at="1794310000000" data-kind="person">three</ins> years.',
        },
      ],
      // LB-561: the doc it went into, so its Undo goes back there after a version switch
      artifactId: 'art_1',
    })
  })

  it('writes a plain edit when not tracked', async () => {
    const callDoc = service(() => ({ revision: 5, results: [{ ok: true, newIds: ['b3'] }] }))
    const result = await webReplace(callDoc, doc, me)('on thirty days notice', 'on ninety days notice', { tracked: false })
    expect((result.data as { written: { after: string }[] }).written[0].after).toBe('Either party may end it on ninety days notice.')
  })

  it('overwrites nothing when someone changed the clause since it was read', async () => {
    const callDoc = service(() => ({ revision: 5, results: [{ refused: 'guard_mismatch', current: {} }] }))
    const result = await webReplace(callDoc, doc, me)('lasts for two years', 'lasts for three years', { tracked: true })
    expect(result).toEqual({ ok: false, error: CHANGED_SINCE, data: null })
  })

  it('says when only part was written, and hands back that part to undo', async () => {
    const callDoc = service(() => ({ revision: 5, results: [{ ok: true, newIds: ['b2'] }, { refused: 'guard_mismatch' }] }))
    const result = await webReplace(callDoc, doc, me)('two years.\nEither party may end it on thirty days', 'three years.\nEither party may end it on sixty days', { tracked: false })
    expect(result.ok).toBe(false)
    expect(result.error).toBe(PART_WRITTEN)
    expect((result.data as { written: { id: string }[] }).written.map((w) => w.id)).toEqual(['b2'])
  })

  it('sends nothing for words that are in the document twice', async () => {
    const twice = vi.fn(async (input: LegalDocumentDocApiInput) => {
      if (input.method === 'POST') throw new Error('must not write')
      const mds = ['Notice must be in writing.', 'Notice must be in writing.']
      return input.path.endsWith('/outline')
        ? { revision: 1, blocks: mds.map((t, i) => ({ id: `n${i}`, type: 'paragraph', text: t, hash: `h${i}` })) }
        : { revision: 1, doc: { tabs: [{ blocks: mds.map((t, i) => ({ id: `n${i}`, content: t })) }] } }
    })
    expect(await webReplace(twice, doc, me)('Notice must be in writing.', 'Notice must be by email.', { tracked: true })).toEqual({ ok: false, error: TWICE, data: null })
  })

  it('reads again when someone saved between the two reads', async () => {
    const callDoc = vi.fn(async (input: LegalDocumentDocApiInput) => {
      if (input.method === 'POST') return { revision: 8, results: [{ ok: true, newIds: ['b2'] }] }
      const n = callDoc.mock.calls.filter(([c]) => c.method === 'GET').length
      // first pair disagree (6 and 7), second pair agree (7)
      return input.path.endsWith('/outline') ? outline(7) : full(n <= 2 ? 6 : 7)
    })
    const result = await webReplace(callDoc, doc, me)('two years', 'three years', { tracked: false })
    expect(result.ok).toBe(true)
    const post = callDoc.mock.calls.find(([c]) => c.method === 'POST')![0]
    expect((post.body as { readRevision: number }).readRevision).toBe(7)
  })

  it('says not known, not refused, when the write is never answered', async () => {
    const callDoc = service(() => {
      throw new Error('The document service did not answer.')
    })
    const result = await webReplace(callDoc, doc, me)('two years', 'three years', { tracked: true })
    expect(result).toEqual({ ok: false, error: 'The document service did not answer.', data: null, unanswered: true })
  })

  it("can't write a document with no editable doc", async () => {
    const callDoc = vi.fn()
    expect(await webReplace(callDoc, { artifactId: undefined }, me)('a', 'b', { tracked: true })).toEqual({ ok: false, error: UNREADABLE, data: null })
    expect(callDoc).not.toHaveBeenCalled()
  })
})
