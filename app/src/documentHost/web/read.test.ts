import { describe, expect, it, vi } from 'vitest'

import { documentIdentity } from '@/review/logic/documentHash'

import { readWebText, UNREADABLE, webSource, type CallDoc } from './read'

// LB-546: the web host reads a request document's text from the Doc API's outline, keeps the
// block ids and hashes for the edits that follow, and names the document the way the review
// automation finds its row.

const outline = {
  revision: 7,
  blocks: [
    { id: 'b1', type: 'heading', level: 1, text: 'Mutual NDA', hash: 'h1' },
    { id: 'b2', type: 'paragraph', text: 'The term is two years.', hash: 'h2' },
    { id: 'b3', type: 'paragraph', text: '', hash: 'h3' },
  ],
}

const markdown = {
  revision: 7,
  doc: { tabs: [{ blocks: [
    { id: 'b1', type: 'markdown', content: '# Mutual NDA' },
    { id: 'b2', type: 'markdown', content: 'The term is <del data-name="Priya" data-at="1" data-kind="person">one year</del><ins data-name="Priya" data-at="1" data-kind="person">two years</ins>.' },
    { id: 'b3', type: 'markdown', content: '&nbsp;' },
  ] }] },
}
/** The Doc API as the editor sees it: the markdown, and the outline beside it. */
const answering = (outlineBody: unknown, fullBody: unknown = markdown): CallDoc =>
  vi.fn<CallDoc>(async ({ path }) => (path.endsWith('/outline') ? outlineBody : fullBody) as Record<string, unknown>)

const doc = { id: 'DOC-1', title: 'Acme NDA', requestId: 'RQ-1138', version: 2, artifactId: 'art_9' }

describe('reading a request document', () => {
  it('reads its editable doc block by block, in order, as the words a person sees', async () => {
    const callDoc = answering(outline)
    const read = await readWebText(callDoc, doc)
    expect(callDoc).toHaveBeenCalledWith({ method: 'GET', path: '/api/doc/art_9/outline' })
    expect(callDoc).toHaveBeenCalledWith({ method: 'GET', path: '/api/doc/art_9' })
    expect(read.ok).toBe(true)
    // struck words and tags are not words; inserted words are (the outline's text keeps the tags)
    expect(read.data).toEqual({
      text: 'Mutual NDA\nThe term is two years.\n',
      revision: 7,
      blocks: [
        { id: 'b1', type: 'heading', level: 1, text: 'Mutual NDA', hash: 'h1' },
        { id: 'b2', type: 'paragraph', level: undefined, text: 'The term is two years.', hash: 'h2' },
        { id: 'b3', type: 'paragraph', level: undefined, text: '', hash: 'h3' },
      ],
    })
  })

  it("says it can't read a document with no editable doc, without calling the service", async () => {
    const callDoc = vi.fn<CallDoc>()
    const read = await readWebText(callDoc, { artifactId: undefined })
    expect(read).toEqual({ ok: false, error: UNREADABLE, data: null })
    expect(callDoc).not.toHaveBeenCalled()
  })

  it('passes on why the service could not be reached', async () => {
    const callDoc = vi.fn<CallDoc>(async () => {
      throw new Error('The document service answered 503.')
    })
    expect(await readWebText(callDoc, doc)).toEqual({ ok: false, error: 'The document service answered 503.', data: null })
  })

  it("says it can't read an answer that is not an outline", async () => {
    const callDoc = answering({ error: 'nope' })
    expect(await readWebText(callDoc, doc)).toEqual({ ok: false, error: UNREADABLE, data: null })
  })
})

describe('naming a request document', () => {
  it('names the document, its request and the version on show', () => {
    expect(webSource(doc, 'https://app.example')).toEqual({
      url: 'https://app.example/intake/RQ-1138?tab=docs&doc=DOC-1',
      title: 'Acme NDA',
      documentId: 'DOC-1',
      requestId: 'RQ-1138',
      version: 2,
    })
  })

  it('keeps the same review identity across versions and edits', async () => {
    const v2 = await documentIdentity('old words', webSource(doc, 'https://app.example'))
    const v3 = await documentIdentity('new words', webSource({ ...doc, version: 3 }, 'https://app.example'))
    expect(v3.document_hash).toBe(v2.document_hash)
    expect(v2.document_url).toBe('https://app.example/intake/RQ-1138?tab=docs&doc=DOC-1')
  })

  it('names two documents of one request apart', async () => {
    const a = await documentIdentity('', webSource(doc, 'https://app.example'))
    const b = await documentIdentity('', webSource({ ...doc, id: 'DOC-2' }, 'https://app.example'))
    expect(a.document_hash).not.toBe(b.document_hash)
  })
})
