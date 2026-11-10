import { describe, expect, it } from 'vitest'

import { editBlockedBy } from '@/data/liveDoc'

import { documentSelection, webHostFrom, type SelectionNow, type WebHostOptions } from './webHost'

// LB-542 0B (Apoorva Ankit): while an older version is on show, Apply is off with the page's own
// reason, as typing is; so are a document out for signature or signed, and one added before editing.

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

  it('is off on an older version, with the page’s own reason, and writes nothing', async () => {
    const why = editBlockedBy({ legal: true, latest: false, artifactId: 'art_1' })
    expect(why).toBe('This is an older version. Go back to the latest to edit.')
    const h = host(why)
    // it can still be read and a playbook run on it; it cannot be written
    expect(h.available).toBe(true)
    expect(h.writeBlocked?.()).toBe(why)
    const outcome = await h.apply({ clause, records: {}, mode: 'tracked' })
    expect(outcome.code).toBe('read-only')
    expect(outcome.records.c.reason).toBe(why)
  })

  it('is off while out for signature or signed, and on a document added before editing', () => {
    expect(host(editBlockedBy({ legal: true, latest: true, artifactId: 'art_1', locked: true })).writeBlocked?.()).toBe('Out for signature or signed, so it is read only.')
    const notEditable = host(editBlockedBy({ legal: true, latest: true, artifactId: undefined }), null)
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
