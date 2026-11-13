import { describe, expect, it } from 'vitest'

import { adaptDocument, documentSigningLock, documentVersionsOf, versionLockedOf, type LegalDocumentRow } from '@/data/intakeRecords'

// PM ruling 5 of 2026-11-09 (PR #496, legal-document.r.the-signing-lock-covers-the-version-sent):
// only the version sent for signature or signed is locked. A version is locked while its own
// envelope is out or once signed (`versions[n].signing`), or under a document-level lock that names
// it (`signing.v`, `signing.versions`); a document-level lock that names no version (written before
// the lock was per version) still locks every one. Declined or voided is unlocked. The same reading
// as Legal Document | SharePoint's `lockedOf`.

const three = (extra: Partial<LegalDocumentRow> = {}, vs: LegalDocumentRow['versions'] = [{ n: 1 }, { n: 2 }, { n: 3 }]): LegalDocumentRow => ({
  id: 'DOC-1',
  title: 'Northwind NDA',
  versions: vs,
  ...extra,
})

const lockedVersions = (row: LegalDocumentRow) => documentVersionsOf([adaptDocument(row)]).map((v) => v.locked)

describe('the signing lock covers only the version sent', () => {
  it('locks only the version whose own signing is out or signed', () => {
    expect(lockedVersions(three({}, [{ n: 1 }, { n: 2, signing: { state: 'out' } }, { n: 3 }]))).toEqual([false, true, false])
    expect(lockedVersions(three({}, [{ n: 1, signing: 'signed' }, { n: 2 }, { n: 3 }]))).toEqual([true, false, false])
  })

  it('locks only the version a document-level lock names', () => {
    expect(lockedVersions(three({ locked: true, signing: { state: 'out', v: 3 } }))).toEqual([false, false, true])
    expect(lockedVersions(three({ locked: true, signing: { state: 'signed', versions: ['1', 3] } }))).toEqual([true, false, true])
  })

  it('still locks every version under a document-level lock naming none (the fallback)', () => {
    expect(lockedVersions(three({ locked: true, signing: { state: 'out' } }))).toEqual([true, true, true])
    expect(lockedVersions(three({ signing: { state: 'signed' } }))).toEqual([true, true, true])
  })

  it('unlocks a declined or voided version', () => {
    expect(lockedVersions(three({ locked: false, signing: { state: 'voided', v: 2 } }, [{ n: 1 }, { n: 2, signing: { state: 'declined' } }, { n: 3 }]))).toEqual([false, false, false])
  })

  it('keeps a signed copy and a PDF read only, each on its own', () => {
    expect(lockedVersions(three({}, [{ n: 1, pdf: true }, { n: 2 }, { n: 3, signedCopy: { name: 'signed.pdf' } }]))).toEqual([true, false, true])
  })

  it('reads the names it is given, by place from 1, and nothing else', () => {
    expect(documentSigningLock({ locked: true, signing: { state: 'out', v: '2', versions: [2, 'x', 0] } })).toEqual({ on: true, versions: [2] })
    expect(documentSigningLock({})).toEqual({ on: false, versions: [] })
    expect(versionLockedOf({ on: false, versions: [] }, undefined, 1)).toBe(false)
  })
})
