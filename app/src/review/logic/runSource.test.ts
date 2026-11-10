import { describe, expect, it } from 'vitest'

import { reviewLookupFilter } from '@/data/wordPlaybooks'

import { runSource } from './documentHash'

// LB-550: a playbook run from a request document's side pane is stored as `request`, naming the
// document, its version and the request (legal-document.run-playbook.r.where-a-run-is-kept);
// a Word document's run is unchanged.

describe('naming where a playbook run was made', () => {
  it('names a request document, its version and its request', () => {
    expect(runSource({ documentId: 'DOC-1', requestRowId: 'e_req', version: 4 })).toEqual({
      source: 'request',
      document_id: 'DOC-1',
      document_version: '4',
      request_id: 'e_req',
    })
  })

  it('adds nothing for a Word document, so its run stays the Word add-in’s', () => {
    expect(runSource({})).toEqual({})
  })

  it('never half-names a request document', () => {
    expect(runSource({ documentId: 'DOC-1', version: 4 })).toEqual({})
    expect(runSource({ documentId: 'DOC-1', requestRowId: 'e_req' })).toEqual({})
    expect(runSource({ documentId: 'DOC-1', requestRowId: 'e_req', version: 0 })).toEqual({})
  })

  it('looks for a lost run under the source it was made from', () => {
    const lookup = { documentHash: 'ab', playbookKey: 'pb', userId: '7', since: 1 }
    expect(JSON.stringify(reviewLookupFilter(lookup))).toContain('"value":"word"')
    expect(JSON.stringify(reviewLookupFilter({ ...lookup, source: 'request' }))).toContain('"value":"request"')
  })
})
