import { describe, expect, it } from 'vitest'

import { LISTED_SOURCES } from '@/data/chatCase'

import { askPlaceFor, requestDocContext } from './DocAsk'

// LB-553: a request document's Ask Clavia keeps its chats with the document (a tag of its own,
// which the app's History never reads) and starts each chat naming the document and its tools.

const doc = { id: 'e_doc1', title: 'Mutual "NDA"', requestKey: 'RQ-2027', version: 3 }

describe('Ask Clavia on a request document', () => {
  it('keeps each document’s chats under a tag of their own, out of the app’s History', () => {
    const place = askPlaceFor(doc)
    expect(place.chatSource).toBe('request-doc:e_doc1')
    expect(place.chatIdKey).toBe('request-doc-chat:e_doc1')
    expect(LISTED_SOURCES).not.toContain(place.chatSource)
    expect(askPlaceFor({ ...doc, id: 'e_doc2' }).chatSource).not.toBe(place.chatSource)
  })

  it('hints the box as the book has it: Ask, or type / for skills (screen.request-doc-ask.send, LB-1285)', () => {
    expect(askPlaceFor(doc).placeholder).toBe('Ask, or type / for skills')
  })

  it('starts a chat naming the request, the document and its version, and the web’s tools', () => {
    const context = requestDocContext(doc)
    expect(context).toContain('Request: RQ-2027')
    expect(context).toContain('Document: "Mutual \'NDA\'" (legal_document e_doc1, version 3)')
    expect(context).toMatch(/Today: \d{2}-\d{2}-\d{4}/)
    expect(context).toContain('propose_doc_edits')
    expect(context).toContain('there is no edit_doc_text and no execute_office_js')
    expect(context).not.toMatch(/\{\{/)
  })
})
