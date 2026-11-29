import { describe, expect, it } from 'vitest'
import sample from './__fixtures__/propose-edit-message.json'
import { documentOnRequest, latestProposal, proposalKey, proposalOf, proposalsIn, requestDocumentHref, type ChatMessage } from './proposeEdit'

// the real message propose_edit posted on RQ-1971 (fetchConversation, 2026-11-06)
const real = sample.message as ChatMessage

const withInputs = (m: ChatMessage, patch: Record<string, unknown>, id = m.messageId, at = m.createdTime): ChatMessage => {
  const pd = m.previewDetails as { canvas: { type: string; props: { pageInputs: Record<string, unknown> } } }
  return {
    ...m,
    messageId: id,
    createdTime: at,
    previewDetails: { ...pd, canvas: { ...pd.canvas, props: { ...pd.canvas.props, pageInputs: { ...pd.canvas.props.pageInputs, ...patch } } } },
  }
}

describe('proposalOf', () => {
  it('reads the document and request from the real message', () => {
    expect(proposalOf(real)).toEqual({
      documentId: 'e_6aedd04f8650c21ecc74e0b8',
      action: 'proposed',
      requestNumber: 'RQ-1971',
      requestId: 'e_6aec2c4000c509147d9effe9',
      title: 'QA test only - LB-480 comparison',
      artifactId: 'e_6aedd04f8650c21ecc74e0ad',
      version: 1,
      count: 1,
      kind: 'comparison',
    })
  })
  it('reads a document or comparison Clavia added from the chat (LB-513)', () => {
    const added = proposalOf(withInputs(real, { action: 'added', documentId: 'e_new0000001', title: 'Northwind NDA v1 vs v2', version: 1, count: 0 }))
    expect(added).toMatchObject({ documentId: 'e_new0000001', action: 'added', kind: 'comparison', title: 'Northwind NDA v1 vs v2', version: 1, count: 0 })
    expect(proposalOf(withInputs(real, { action: 'added', kind: undefined }))?.kind).toBeUndefined()
  })
  it('is not another canvas, another action, or one that names no document or request', () => {
    const pd = real.previewDetails as { canvas: { type: string } }
    expect(proposalOf({ ...real, previewDetails: { ...pd, canvas: { ...pd.canvas, type: 'playbook_viewer' } } })).toBeNull()
    expect(proposalOf(withInputs(real, { action: 'accepted' }))).toBeNull()
    expect(proposalOf(withInputs(real, { action: undefined }))).toBeNull()
    expect(proposalOf(withInputs(real, { action: 'Added' }))).toBeNull()
    expect(proposalOf(withInputs(real, { documentId: '' }))).toBeNull()
    expect(proposalOf(withInputs(real, { requestNumber: '<b>x</b>' }))).toBeNull()
    expect(proposalOf({ messageId: 'x', text: 'Done — proposed as a tracked change' })).toBeNull()
  })
})

describe('proposalsIn', () => {
  it('orders by time, not by place in the list (read back newest first)', () => {
    const later = withInputs(real, { documentId: 'e_later0001' }, 'm2', 2000)
    const earlier = withInputs(real, {}, 'm1', 1000)
    const found = proposalsIn([later, { messageId: 'p', messageType: 'Fan', text: 'change it' }, earlier])
    expect(found.map((f) => f.messageId)).toEqual(['m1', 'm2'])
    expect(latestProposal([later, earlier])?.doc.documentId).toBe('e_later0001')
    expect(latestProposal([])).toBeUndefined()
  })
  it('a document Clavia added after an edit is the newest one a reopened chat opens', () => {
    const edit = withInputs(real, {}, 'm1', 1000)
    const add = withInputs(real, { action: 'added', documentId: 'e_new0000001' }, 'm2', 2000)
    expect(latestProposal([add, edit])?.doc).toMatchObject({ documentId: 'e_new0000001', action: 'added' })
  })
  it('a key per proposal', () => {
    expect(proposalKey(proposalsIn([real])[0]!)).toBe('e_6aedd20f7ab98023021fd977:e_6aedd04f8650c21ecc74e0b8')
  })
})

describe('requestDocumentHref', () => {
  it('opens the request with the document on show', () => {
    expect(requestDocumentHref('RQ-1971', 'e_1')).toBe('/intake/RQ-1971?doc=e_1')
  })
})

describe('documentOnRequest (q.legal-document-chat-edits-panel-document-gone, LB-1255)', () => {
  const read = { loading: false, error: null, requestFound: true, docIds: ['d1', 'd2'] }
  it('opens the panel only once the read lists the document', () => {
    expect(documentOnRequest({ ...read, loading: true, docIds: undefined }, 'd1')).toBeUndefined()
    expect(documentOnRequest(read, 'd1')).toBe(true)
  })
  it('opens no panel for a document deleted from the request, or a request that is gone', () => {
    expect(documentOnRequest(read, 'gone')).toBe(false)
    expect(documentOnRequest({ ...read, requestFound: false, docIds: undefined }, 'd1')).toBe(false)
  })
  it('a read that failed still opens the panel, which says why', () => {
    expect(documentOnRequest({ ...read, error: new Error('x'), docIds: undefined }, 'd1')).toBe(true)
  })
})
