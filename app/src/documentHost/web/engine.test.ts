import { describe, expect, it, vi } from 'vitest'

import type { LegalDocumentDocApiInput } from '@/data/automationTypes'
import { acceptRecordKey, type EngineClause } from '@/word/engine/types'

import { acceptAll, applyCodeFor, undoCodeFor, webEngine } from './engine'
import { FIXED, NO_CHANGE, NOT_FOUND, TWICE } from './replace'
import { COMMENT_WRITING_OFF, NOTHING_TO_UNDO, UNDO_CHANGED, UNDO_GONE } from './undo'
import { CHANGED_SINCE, PART_WRITTEN } from './write'

// LB-551: the web host answers in the Word engine's own codes and records, so the shared review
// screen's cards, banners and Undo behave on a request document as they do in Word.

const clause: EngineClause = {
  id: 'c1',
  title: 'Term',
  diffHtml: 'This Agreement lasts for <del>two</del><ins>three</ins> years.',
  proposedText: 'This Agreement lasts for three years.',
  rationale: 'We prefer three.',
}

function service(md: string, ops = () => ({ revision: 2, results: [{ ok: true, newIds: ['b1'] }] })) {
  return vi.fn(async (input: LegalDocumentDocApiInput) => {
    if (input.method === 'POST') return ops()
    return input.path.endsWith('/outline')
      ? { revision: 1, blocks: [{ id: 'b1', type: 'paragraph', text: md, hash: 'h1' }] }
      : { revision: 1, doc: { tabs: [{ blocks: [{ id: 'b1', content: md }] }] } }
  })
}
const engineOn = (callDoc: ReturnType<typeof service>, over: { locked?: string | null; changeComment?: () => Promise<unknown>; writing?: boolean } = {}) =>
  webEngine({
    callDoc,
    changeComment: over.changeComment ?? (async () => ({ ok: true })),
    doc: { artifactId: 'art', id: 'DOC-1', version: 3 },
    me: () => ({ userId: '7', name: 'Ana' }),
    locked: () => over.locked ?? null,
    writing: over.writing ?? true,
  })

describe('the web host in the Word engine’s words', () => {
  it('names every write answer with the Word engine’s apply code', () => {
    expect(applyCodeFor({ ok: true, error: null, data: null })).toBe('done')
    expect(applyCodeFor({ ok: false, error: NOT_FOUND, data: null })).toBe('not-found')
    expect(applyCodeFor({ ok: false, error: TWICE, data: null })).toBe('ambiguous')
    expect(applyCodeFor({ ok: false, error: FIXED, data: null })).toBe('read-only')
    expect(applyCodeFor({ ok: false, error: NO_CHANGE, data: null })).toBe('no-change')
    expect(applyCodeFor({ ok: false, error: PART_WRITTEN, data: null })).toBe('partial')
    expect(applyCodeFor({ ok: false, error: CHANGED_SINCE, data: null })).toBe('save-problem')
    expect(applyCodeFor({ ok: false, error: 'x', data: null, unanswered: true })).toBe('unconfirmed')
    expect(undoCodeFor({ ok: true, error: null, data: null })).toBe('reverted')
    expect(undoCodeFor({ ok: false, error: NOTHING_TO_UNDO, data: null })).toBe('nothing')
    expect(undoCodeFor({ ok: false, error: UNDO_GONE, data: null })).toBe('not-found')
    expect(undoCodeFor({ ok: false, error: UNDO_CHANGED, data: null })).toBe('unsafe')
  })

  it('applies, keeps what undo needs on the record, and undoes', async () => {
    const callDoc = service('This Agreement lasts for two years.')
    const engine = engineOn(callDoc)
    const applied = await engine.apply({ clause, records: {}, mode: 'tracked' })
    expect(applied.code).toBe('done')
    expect(applied.level).toBe('success')
    expect(applied.records.c1.web).toMatchObject({ tracked: true, written: [{ id: 'b1', before: 'This Agreement lasts for two years.' }] })
    const after = (applied.records.c1.web as { written: { after: string }[] }).written[0].after
    const undone = await engineOn(service(after)).undo({ clause, records: applied.records })
    expect(undone.code).toBe('reverted')
    expect(undone.records).toEqual({})
  })

  it('writes nothing on a document out for signature or signed, and says why', async () => {
    const callDoc = service('This Agreement lasts for two years.')
    const outcome = await engineOn(callDoc, { locked: 'Out for signature or signed, so it is read only.' }).apply({ clause, records: {}, mode: 'tracked' })
    expect(outcome.code).toBe('read-only')
    expect(outcome.records.c1.reason).toBe('Out for signature or signed, so it is read only.')
    expect(callDoc).not.toHaveBeenCalled()
  })

  it('says the clause is not there, and keeps Apply', async () => {
    const outcome = await engineOn(service('Something else entirely.')).apply({ clause, records: {}, mode: 'untracked' })
    expect(outcome.code).toBe('not-found')
    expect(outcome.level).toBe('error')
  })

  it('a comment on a clause already applied adds the comment and writes no words', async () => {
    const changeComment = vi.fn(async () => ({ ok: true }))
    const callDoc = service('x')
    const records = { c1: { status: 'done', level: 'success' as const, code: 'done', reason: '', diag: '', web: { revision: 2, tracked: true, at: '9', written: [{ id: 'b1', ids: ['b1'], before: 'a', after: '<ins data-at="9">three</ins>' }] } } }
    const outcome = await engineOn(callDoc, { changeComment }).apply({ clause, records, mode: 'tracked+comment', commentText: 'Why three' })
    expect(outcome.code).toBe('comment-only')
    expect(changeComment).toHaveBeenCalledWith(expect.objectContaining({ op: 'add', documentId: 'DOC-1', quote: 'three', text: 'Why three' }))
    expect(callDoc).not.toHaveBeenCalled()
  })

  // Phase 1 (clavia/intake/commentWriting): with comment writing off an apply that carries a
  // comment writes nothing, words or comment, even with DOCUMENT_EDITING on
  it('an apply with a comment writes nothing while comment writing is off', async () => {
    const changeComment = vi.fn(async () => ({ ok: true }))
    const callDoc = service('x')
    const outcome = await engineOn(callDoc, { changeComment, writing: false }).apply({ clause, records: {}, mode: 'tracked+comment', commentText: 'Why three' })
    expect(outcome.code).toBe('read-only')
    expect(outcome.records[clause.id].reason).toBe(COMMENT_WRITING_OFF)
    expect(changeComment).not.toHaveBeenCalled()
    expect(callDoc).not.toHaveBeenCalled()
  })

  it('accepts the tracked changes in the clause, and its undo puts them back', async () => {
    const md = 'This Agreement lasts for <del data-name="Priya" data-at="1">one</del><ins data-name="Priya" data-at="1">two</ins> years.'
    const acceptClause: EngineClause = { ...clause, diffHtml: '', clauseText: 'This Agreement lasts for two years.' }
    const accepted = await engineOn(service(md)).accept({ clause: acceptClause, records: {} })
    expect(accepted.code).toBe('done')
    expect(accepted.records[acceptRecordKey('c1')].web).toMatchObject({ written: [{ after: 'This Agreement lasts for two years.' }] })
    const undone = await engineOn(service('This Agreement lasts for two years.')).undoAccept({ clause: acceptClause, records: accepted.records })
    expect(undone.code).toBe('restored')
    expect(acceptAll(md)).toBe('This Agreement lasts for two years.')
  })
})
