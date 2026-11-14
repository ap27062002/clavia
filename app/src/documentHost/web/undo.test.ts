import { describe, expect, it, vi } from 'vitest'

import type { LegalDocumentDocApiInput } from '@/data/automationTypes'

import { blockText } from './docText'
import { COMMENT_NOT_ADDED, COMMENT_WRITING_OFF, newWordsOf, NOTHING_TO_UNDO, rejectOwn, UNDO_CHANGED, UNDO_GONE, UNDO_PART, webApplyWithComment, webComment, webUndo } from './undo'
import type { Applied } from './write'

// LB-549: Undo puts an applied suggestion back, guarded, and never overwrites words it did not
// write; Apply with comment is the tracked apply plus a comment on the new words.

const AT = '1794310000000'
const mark = (tag: 'ins' | 'del', words: string, at = AT, by = '116448') => `<${tag} data-by="${by}" data-name="Sujal" data-at="${at}" data-kind="person">${words}</${tag}>`

const before = 'This Agreement lasts for two years.'
const after = `This Agreement lasts for ${mark('del', 'two')}${mark('ins', 'three')} years.`
const applied = (over: Partial<Applied> = {}): Applied => ({
  revision: 5,
  tracked: true,
  at: AT,
  written: [{ id: 'b2', ids: ['b2n'], before, after }],
  ...over,
})

/** The Doc API holding these blocks; `ops` answers the write. */
function service(blocks: { id: string; md: string }[], ops: (body: { ops: { target: { ids: string[] }; with: { content: string }; ifHash: string }[] }) => Record<string, unknown>) {
  return vi.fn(async (input: LegalDocumentDocApiInput) => {
    if (input.method === 'POST') return ops(input.body as never)
    return input.path.endsWith('/outline')
      ? { revision: 6, blocks: blocks.map((b) => ({ id: b.id, type: 'paragraph', text: b.md, hash: `h-${b.id}` })) }
      : { revision: 6, doc: { tabs: [{ blocks: blocks.map((b) => ({ id: b.id, content: b.md })) }] } }
  })
}
const doc = { artifactId: 'art_1' }

describe('undoing an applied suggestion', () => {
  it('puts back the old words of a block still as the apply left it, guarded', async () => {
    const callDoc = service([{ id: 'b2n', md: after }], () => ({ revision: 7, results: [{ ok: true, newIds: ['b2m'] }] }))
    const result = await webUndo(callDoc, doc)(applied())
    const post = callDoc.mock.calls.find(([c]) => c.method === 'POST')![0].body as { readRevision: number; ops: { target: { ids: string[] }; with: { content: string }; ifRev: number; ifHash: string }[] }
    expect(post.readRevision).toBe(6)
    expect(post.ops).toEqual([{ op: 'replace', target: { kind: 'blocks', ids: ['b2n'] }, with: { kind: 'markdown', content: before }, ifRev: 6, ifHash: 'h-b2n' }])
    expect(result).toEqual({ ok: true, error: null, data: { undone: ['b2m'] } })
  })

  // LB-561 (task:undo-takes-the-apply-out-of-its-version, proof.switching-to-v1-shows-v1s-own-run):
  // each version has its own doc, so an Undo goes to the one the apply wrote, not the one on show
  it('takes the apply out of the version it went into, even with another version on show', async () => {
    const callDoc = service([{ id: 'b2n', md: after }], () => ({ revision: 7, results: [{ ok: true, newIds: ['b2m'] }] }))
    const result = await webUndo(callDoc, { artifactId: 'art_v1' })(applied({ artifactId: 'art_v2' }))
    expect(callDoc.mock.calls.map(([c]) => c.path)).toEqual(['/api/doc/art_v2', '/api/doc/art_v2/outline', '/api/doc/art_v2/ops'])
    expect(result.ok).toBe(true)
  })

  it('takes back only its own marks when someone has typed in the paragraph since', async () => {
    const since = `${after} Either party may renew it.`
    const callDoc = service([{ id: 'b2n', md: since }], () => ({ revision: 7, results: [{ ok: true, newIds: ['b2n'] }] }))
    await webUndo(callDoc, doc)(applied())
    const sent = (callDoc.mock.calls.find(([c]) => c.method === 'POST')![0].body as { ops: { with: { content: string } }[] }).ops[0].with.content
    expect(sent).toBe('This Agreement lasts for two years. Either party may renew it.')
  })

  it('leaves another person’s redline in the same paragraph alone', () => {
    const md = `${mark('del', 'two')}${mark('ins', 'three')} and ${mark('ins', 'renewable', '1', '999')}`
    expect(rejectOwn(md, AT)).toBe(`two and ${mark('ins', 'renewable', '1', '999')}`)
    expect(rejectOwn('no marks of this apply', AT)).toBeNull()
  })

  it('refuses to undo an untracked apply whose words were changed since', async () => {
    const plain = applied({ tracked: false, written: [{ id: 'b2', ids: ['b2n'], before, after: 'This Agreement lasts for three years.' }] })
    const callDoc = service([{ id: 'b2n', md: 'This Agreement lasts for four years.' }], () => {
      throw new Error('must not write')
    })
    expect(await webUndo(callDoc, doc)(plain)).toEqual({ ok: false, error: UNDO_CHANGED, data: null })
  })

  it('says the paragraph is gone, and writes nothing', async () => {
    const callDoc = service([{ id: 'other', md: 'Something else.' }], () => {
      throw new Error('must not write')
    })
    expect(await webUndo(callDoc, doc)(applied())).toEqual({ ok: false, error: UNDO_GONE, data: null })
  })

  it('says so when the guard refuses: someone changed it between the read and the write', async () => {
    const callDoc = service([{ id: 'b2n', md: after }], () => ({ revision: 7, results: [{ refused: 'guard_mismatch' }] }))
    expect(await webUndo(callDoc, doc)(applied())).toEqual({ ok: false, error: UNDO_CHANGED, data: null })
  })

  it('says when only part was undone', async () => {
    const two = applied({
      written: [
        { id: 'b1', ids: ['b1'], before: 'One.', after: `${mark('ins', 'New')} one.` },
        { id: 'b2', ids: ['b2n'], before, after },
      ],
    })
    const callDoc = service(
      [
        { id: 'b1', md: `${mark('ins', 'New')} one.` },
        { id: 'b2n', md: after },
      ],
      () => ({ revision: 7, results: [{ ok: true, newIds: ['b1'] }, { refused: 'guard_mismatch' }] }),
    )
    expect(await webUndo(callDoc, doc)(two)).toEqual({ ok: false, error: UNDO_PART, data: { undone: ['b1'] } })
  })

  it('has nothing to undo without an apply', async () => {
    expect(await webUndo(vi.fn(), doc)(null)).toEqual({ ok: false, error: NOTHING_TO_UNDO, data: null })
  })
})

describe('Apply with comment', () => {
  it('anchors the comment on the new words the page reads', () => {
    expect(newWordsOf(applied(), 'lasts for three years')).toBe('three')
    expect(newWordsOf(applied({ tracked: false }), 'lasts for three years')).toBe('lasts for three years')
    expect(blockText(after).text).toContain('three')
  })

  it('adds a document comment through Change Comment', async () => {
    const changeComment = vi.fn(async () => ({ ok: true, commentId: 'c1' }))
    const result = await webComment(changeComment, { id: 'DOC-1', version: 3 }, true)('three years', ' We prefer three. ', 'Term')
    expect(changeComment).toHaveBeenCalledWith({ op: 'add', documentId: 'DOC-1', version: 3, quote: 'three years', clause: 'Term', text: 'We prefer three.' })
    expect(result.ok).toBe(true)
  })

  it('writes the tracked change, then the comment on its new words', async () => {
    const callDoc = service([{ id: 'b2', md: before }], () => ({ revision: 7, results: [{ ok: true, newIds: ['b2'] }] }))
    const changeComment = vi.fn(async () => ({ ok: true }))
    const result = await webApplyWithComment(callDoc, changeComment, { artifactId: 'art_1', id: 'DOC-1', version: 3 }, () => ({ userId: '116448', name: 'Sujal' }), true)(
      'lasts for two years',
      'lasts for three years',
      'We prefer three.',
    )
    expect(result.ok).toBe(true)
    expect(changeComment).toHaveBeenCalledWith(expect.objectContaining({ op: 'add', documentId: 'DOC-1', quote: 'three', text: 'We prefer three.' }))
  })

  it('keeps what was written undoable when the comment fails', async () => {
    const callDoc = service([{ id: 'b2', md: before }], () => ({ revision: 7, results: [{ ok: true, newIds: ['b2'] }] }))
    const changeComment = vi.fn(async () => {
      throw new Error('no such document')
    })
    const result = await webApplyWithComment(callDoc, changeComment, { artifactId: 'art_1', id: 'DOC-1' }, () => ({ userId: '1', name: 'S' }), true)('two years', 'three years', 'Why three')
    expect(result.ok).toBe(false)
    expect(result.error).toBe(`${COMMENT_NOT_ADDED}: no such document`)
    expect((result.data as Applied).written[0].id).toBe('b2')
  })

  it('does not apply when the comment is empty', async () => {
    const callDoc = vi.fn()
    const result = await webApplyWithComment(callDoc, vi.fn(), { artifactId: 'art_1', id: 'DOC-1' }, () => ({}), true)('two', 'three', '   ')
    expect(result).toEqual({ ok: false, error: 'Write the comment first.', data: null })
    expect(callDoc).not.toHaveBeenCalled()
  })
  // Phase 1 (clavia/intake/commentWriting): with comment writing off nothing writes a comment, even
  // with DOCUMENT_EDITING on
  it('adds no comment while comment writing is off', async () => {
    const changeComment = vi.fn(async () => ({ ok: true }))
    const result = await webComment(changeComment, { id: 'DOC-1', version: 3 }, false)('three years', 'We prefer three.', 'Term')
    expect(result).toEqual({ ok: false, error: COMMENT_WRITING_OFF, data: null })
    expect(changeComment).not.toHaveBeenCalled()
  })

  it('writes nothing for Apply with comment while comment writing is off', async () => {
    const callDoc = vi.fn()
    const changeComment = vi.fn()
    const result = await webApplyWithComment(callDoc, changeComment, { artifactId: 'art_1', id: 'DOC-1' }, () => ({}), false)('two', 'three', 'Why three')
    expect(result).toEqual({ ok: false, error: COMMENT_WRITING_OFF, data: null })
    expect(callDoc).not.toHaveBeenCalled()
    expect(changeComment).not.toHaveBeenCalled()
  })
})
