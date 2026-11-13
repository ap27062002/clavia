import { describe, expect, it } from 'vitest'

import { paneSessionKey, paneVersion, paneWriteBlocked, versionDocOf, versionLocked, withVersionDoc } from './versionDoc'

// LB-561: the side pane works on the version on show, through that version's own editable doc
// (dec.2026-11-10.the-side-pane-works-on-the-version-on-show). Rows: legal-document.run-playbook.r.
// switching-the-version-on-show, legal-document.apply-suggestion.r.apply-works-on-the-version-on-show.

const SIGNING = 'Out for signature or signed, so it is read only.'

// v1 stored before every version was editable, v2 the last one stored before (it keeps the old
// live doc once v3 comes), v3 added since, with its own doc, now the row's
const nda = {
  id: 'DOC-1',
  artifactId: 'art_v3',
  versions: [{ n: 1 }, { n: 2, artifactId: 'art_live' }, { n: 3, artifactId: 'art_v3' }],
}

describe('the version on show and its own doc', () => {
  it('reads a version added since by its own handle, and the newest by the row too', () => {
    expect(versionDocOf(nda, 2)).toBe('art_v3')
    expect(versionDocOf(nda, 1)).toBe('art_live')
    expect(versionDocOf({ artifactId: 'art_row', versions: [{ n: 1 }, { n: 2 }] }, 1)).toBe('art_row')
  })

  it('gives a version stored before no doc of its own', () => {
    expect(versionDocOf(nda, 0)).toBeUndefined()
    expect(versionDocOf({ artifactId: 'art_row', versions: [{ n: 1 }, { n: 2 }] }, 0)).toBeUndefined()
  })

  it('names the version on show by its stored number', () => {
    expect(paneVersion(nda, 1)).toEqual({ index: 1, n: 2, artifactId: 'art_live', newest: false })
    expect(paneVersion(nda, 9)).toEqual({ index: 2, n: 3, artifactId: 'art_v3', newest: true })
  })
})

describe('what the pane may write into', () => {
  it('lets an older version with its own doc take an apply, as the newest does', () => {
    expect(paneWriteBlocked(nda, paneVersion(nda, 1))).toBeNull()
    expect(paneWriteBlocked(nda, paneVersion(nda, 2))).toBeNull()
  })

  it('says no older-version line on a version stored before; once its own doc is made it takes an apply (PM ruling 2)', () => {
    const why = paneWriteBlocked(nda, paneVersion(nda, 0))
    expect(why ?? '').not.toMatch(/older version/)
    const made = withVersionDoc(nda, 0, 'art_v1')
    expect(paneVersion(made, 0).artifactId).toBe('art_v1')
    expect(paneWriteBlocked(made, paneVersion(made, 0))).toBeNull()
    // the other versions are as they were
    expect(made.versions[1]).toBe(nda.versions[1])
    expect(withVersionDoc(nda, 0, undefined)).toBe(nda)
  })

  it('keeps every version read only under a document lock that names no version (the fallback)', () => {
    const locked = { ...nda, locked: true }
    for (const at of [1, 2]) expect(paneWriteBlocked(locked, paneVersion(locked, at))).toBe(SIGNING)
  })

  it('locks only the version sent for signature, the rest stay editable (PM ruling 5)', () => {
    const sentV2 = { ...nda, locked: true, versions: nda.versions.map((v) => ({ ...v, locked: v.n === 2 })) }
    expect(paneWriteBlocked(sentV2, paneVersion(sentV2, 1))).toBe(SIGNING)
    expect(paneWriteBlocked(sentV2, paneVersion(sentV2, 2))).toBeNull()
    expect([0, 1, 2].map((i) => versionLocked(sentV2, i))).toEqual([false, true, false])
  })

  it('reads a document-level signing state as locking every version when no version has its own reading', () => {
    expect(versionLocked({ versions: [{}, {}], signing: 'out' }, 0)).toBe(true)
    expect(versionLocked({ versions: [{}, {}], signing: 'voided' }, 0)).toBe(false)
  })
})

describe('where a version keeps its run while the page is open', () => {
  it('keeps the newest under the document’s own key, so a new version keeps the run on show', () => {
    expect(paneSessionKey('DOC-1', paneVersion(nda, 2))).toBe('request-doc:DOC-1')
  })

  it('keeps an older version’s run apart', () => {
    expect(paneSessionKey('DOC-1', paneVersion(nda, 0))).toBe('request-doc:DOC-1:v1')
    expect(paneSessionKey('DOC-1', paneVersion(nda, 1))).toBe('request-doc:DOC-1:v2')
  })
})
