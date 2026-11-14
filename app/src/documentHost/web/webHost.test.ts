// these tests write comments: comment writing on (Phase 2), off by default (clavia/intake/commentWriting)
import { describe, expect, it, vi } from 'vitest'
vi.mock('@/clavia/intake/commentWriting', async (actual) => ({ ...(await actual<object>()), COMMENT_WRITING: true }))

import { editBlockedBy } from '@/data/liveDoc'

import { documentSelection, webHostFrom, type SelectionNow, type WebHostOptions } from './webHost'

// LB-542 0B (Apoorva Ankit): while the version on show cannot be typed into, Apply is off with the
// page's own reason, as typing is: the version out for signature or signed, and one with no doc yet.
// Since the PM's 9 Nov rulings (PR #496) an older version is typed into and takes an apply like the newest.

const host = (locked: string | null, artifactId: string | null = 'art_1') =>
  webHostFrom({
    callDoc: async () => ({}),
    changeComment: async () => ({}),
    doc: { id: 'd', title: 't', requestId: 'RQ-1', artifactId: artifactId ?? undefined },
    me: () => ({}),
    page: () => null,
    locked: () => locked,
    marker: () => null,
  } as WebHostOptions)

const clause = { id: 'c', title: 'Term', diffHtml: 'lasts <del>two</del><ins>three</ins> years' }

describe('writing only to a document that can take an edit', () => {
  it('writes to the newest version of an open document', () => {
    expect(host(null).available).toBe(true)
    expect(host(null).writeBlocked?.()).toBeNull()
  })

  it('is on for an older version with its own doc (PM ruling 2)', () => {
    expect(editBlockedBy({ legal: true, artifactId: 'art_v1' })).toBeNull()
  })

  it('is off on the version sent for signature, with the page’s own reason, and writes nothing', async () => {
    const why = editBlockedBy({ legal: true, artifactId: 'art_1', locked: true })
    expect(why).toBe('Out for signature or signed, so it is read only.')
    const h = host(why)
    // it can still be read and a playbook run on it; it cannot be written
    expect(h.available).toBe(true)
    expect(h.writeBlocked?.()).toBe(why)
    const outcome = await h.apply({ clause, records: {}, mode: 'tracked' })
    expect(outcome.code).toBe('read-only')
    expect(outcome.records.c.reason).toBe(why)
  })

  it('is off while out for signature or signed, and on a document added before editing', () => {
    expect(host(editBlockedBy({ legal: true, artifactId: 'art_1', locked: true })).writeBlocked?.()).toBe('Out for signature or signed, so it is read only.')
    const notEditable = host(editBlockedBy({ legal: true, artifactId: undefined }), null)
    expect(notEditable.available).toBe(false)
    expect(notEditable.writeBlocked?.()).toContain('added before editing')
  })
})

// LB-541 (Apoorva Ankit): the selected-text chip stayed in Ask Clavia's composer after the reader
// deselected by clicking outside the page. Plain objects stand in for the browser's nodes.
describe('the selection Ask Clavia shows as its chip', () => {
  type FakeNode = Node & { inside: boolean; field: boolean }
  const node = (inside: boolean, field = false) =>
    ({
      nodeType: 1,
      inside,
      field,
      closest: (selector: string) => (field && selector.includes('contenteditable') ? ({} as Element) : null),
    }) as unknown as FakeNode
  const page = { contains: (n: Node) => (n as FakeNode).inside } as unknown as Node
  const now = (at: FakeNode | null, words = '', active: FakeNode | null = null): SelectionNow => ({
    selection: at
      ? { rangeCount: 1, isCollapsed: words === '', anchorNode: at, getRangeAt: () => ({ commonAncestorContainer: at, toString: () => words }) as unknown as Range }
      : { rangeCount: 0, isCollapsed: true, anchorNode: null, getRangeAt: () => { throw new Error('no range') } },
    active: active as Element | null,
  })

  it('is the words selected in the document, and nothing for a caret in it', () => {
    expect(documentSelection(page, now(node(true), ' Each party will use '))).toBe('Each party will use')
    expect(documentSelection(page, now(node(true)))).toBe('')
  })

  it('is kept while the reader types in the chat’s composer', () => {
    const composer = node(false, true)
    expect(documentSelection(page, now(composer, '', composer))).toBeNull()
    // focus in the composer, the caret not yet in it
    expect(documentSelection(page, now(node(false), '', composer))).toBeNull()
  })

  it('is gone after a click outside the page that is not a text field, or with nothing selected', () => {
    expect(documentSelection(page, now(node(false)))).toBe('')
    expect(documentSelection(page, now(null))).toBe('')
    expect(documentSelection(null, now(node(false)))).toBe('')
  })
})

// LB-561: the pane works on the version on show through its own doc
// (task:apply-writes-into-the-version-on-show, task:a-run-names-the-version-it-read)
describe('working on the version on show', () => {
  type Call = { method: string; path: string; body?: unknown }
  const v1Doc = (calls: Call[], comments: unknown[] = []) =>
    webHostFrom({
      callDoc: async (input: Call) => {
        calls.push(input)
        if (input.method === 'POST') return { revision: 3, results: [{ ok: true, newIds: ['b1'] }] }
        return input.path.endsWith('/outline')
          ? { revision: 2, blocks: [{ id: 'b1', type: 'paragraph', text: 'It lasts two years.', hash: 'h1' }] }
          : { revision: 2, doc: { tabs: [{ blocks: [{ id: 'b1', content: 'It lasts two years.' }] }] } }
      },
      changeComment: async (input: unknown) => {
        comments.push(input)
        return {}
      },
      doc: { id: 'DOC-1', title: 'NDA', requestId: 'RQ-1', requestRowId: 'e_rq', version: 1, artifactId: 'art_v1' },
      me: () => ({ name: 'Ana' }),
      page: () => null,
      locked: () => null,
      marker: () => null,
    } as unknown as WebHostOptions)

  it('applies into the doc of the version on show, and keeps it on the card for its Undo', async () => {
    const calls: Call[] = []
    const outcome = await v1Doc(calls).apply({ clause: { id: 'c', title: 'Term', diffHtml: 'It lasts <del>two</del><ins>three</ins> years.' }, records: {}, mode: 'tracked' })
    expect(outcome.code).toBe('done')
    expect(calls.filter((c) => c.method === 'POST').map((c) => c.path)).toEqual(['/api/doc/art_v1/ops'])
    expect((outcome.records.c.web as { artifactId?: string }).artifactId).toBe('art_v1')
  })

  // task:a-thread-stays-on-its-version: Apply with comment starts its thread on the version on show
  it('starts an Apply with comment’s thread on the version it applied into', async () => {
    const comments: unknown[] = []
    const outcome = await v1Doc([], comments).apply({
      clause: { id: 'c', title: 'Term', diffHtml: 'It lasts <del>two</del><ins>three</ins> years.' },
      records: {},
      mode: 'tracked+comment',
      commentText: 'Our term, per the playbook',
    })
    expect(outcome.code).toBe('done')
    expect(comments).toEqual([expect.objectContaining({ op: 'add', documentId: 'DOC-1', version: 1, text: 'Our term, per the playbook' })])
  })

  it('names the version the run read, at the document’s one address (one record per reader, document and playbook)', () => {
    const source = v1Doc([]).source()
    expect(source.version).toBe(1)
    expect(source.documentId).toBe('DOC-1')
    expect(source.url).not.toMatch(/v=|version/)
  })
})
