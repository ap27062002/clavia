import { describe, expect, it } from 'vitest'
import { syncNowParameters } from './wordAddinSync'
import { SYNC_DOCUMENT_NOW, WORD_ADDIN_SYNC } from './callables'

// LB-535: legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open

describe('Legal Document | Sync Now from the request page', () => {
  it('asks as the page, taking every Word change in, with a real boolean', () => {
    expect(syncNowParameters('e_doc')).toEqual({ documentId: 'e_doc', source: 'page', mergeEveryChange: true })
    expect(typeof syncNowParameters('e_doc').mergeEveryChange).toBe('boolean')
  })

  // LB-561: the page syncs the Word session of the version on show (editorFile.versions["<n>"])
  it('names the version whose Word session to sync, as a number, and only a real one', () => {
    expect(syncNowParameters('e_doc', 2)).toEqual({ documentId: 'e_doc', source: 'page', mergeEveryChange: true, version: 2 })
    expect(typeof syncNowParameters('e_doc', 2).version).toBe('number')
    for (const v of [undefined, 0, -1, 1.5, Number.NaN]) expect(syncNowParameters('e_doc', v)).not.toHaveProperty('version')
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

// LB-561: both data sources store only the inputs above, with no `version`. Until `version` is added
// to each (its parameter template and its dynamic paths) and callables.ts is generated again, the
// version the pane and the page send cannot reach the automations. Then flip this to a real check.
describe('the two data sources (LB-561)', () => {
  it.todo('take `version`: add it to WORD_ADDIN_SYNC and SYNC_DOCUMENT_NOW on orbit, then generate callables.ts again')
})
