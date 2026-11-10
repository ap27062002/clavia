import { describe, expect, it } from 'vitest'
import { syncNowParameters } from './wordAddinSync'
import { SYNC_DOCUMENT_NOW, WORD_ADDIN_SYNC } from './callables'

// LB-535: legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open

describe('Legal Document | Sync Now from the request page', () => {
  it('asks as the page, taking every Word change in, with a real boolean', () => {
    expect(syncNowParameters('e_doc')).toEqual({ documentId: 'e_doc', source: 'page', mergeEveryChange: true })
    expect(typeof syncNowParameters('e_doc').mergeEveryChange).toBe('boolean')
  })
})

describe('the two data sources', () => {
  it('name the deployed automations and take every input the add-in and the page send', () => {
    expect(WORD_ADDIN_SYNC.automationId).toBe('6af2f21a5fccb60184f194bb')
    expect([...WORD_ADDIN_SYNC.overridable]).toEqual(['op', 'url', 'documentId', 'fileB64', 'comments', 'word'])
    expect(SYNC_DOCUMENT_NOW.automationId).toBe('6af2b44dbee3263b44ea6eed')
    expect([...SYNC_DOCUMENT_NOW.overridable]).toEqual(['documentId', 'source', 'mergeEveryChange', 'fileB64', 'withComments'])
  })
})
