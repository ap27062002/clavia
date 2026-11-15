import { describe, expect, it } from 'vitest'

import type { IntakeDocument } from '@/clavia/data/intake'

import { readDocuments, wordLabel } from './requestDocuments'

// LB-561 and the PM's 9 Nov rulings (PR #496): Open in Word opens the exact version on show as its
// own working file, comparisons included (ruling 3), a version stored before first given its own
// doc (ruling 2); it opens read only for the version sent for signature alone (ruling 5).
// Rows: legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file,
// legal-document.r.the-signing-lock-covers-the-version-sent.

const nda = (locked = false, perVersion?: boolean[]): IntakeDocument => ({
  id: 'DOC-1',
  title: 'Northwind NDA',
  locked,
  artifactId: 'art_v3',
  versions: [
    { name: 'v1', by: 'Ana', when: '', n: 1 },
    { name: 'v2', by: 'Ana', when: '', n: 2, artifactId: 'art_v2' },
    { name: 'v3', by: 'Ana', when: '', n: 3, artifactId: 'art_v3' },
  ].map((v, i) => (perVersion ? { ...v, locked: perVersion[i] } : v)),
})

describe('Open in Word, read only for the version sent alone', () => {
  it('opens every version for editing while nothing is out', () => {
    const d = nda()
    for (const v of d.versions) expect(wordLabel(d, v)).toBe('Open in Word')
  })

  it('opens only the version sent read only (PM ruling 5)', () => {
    const d = nda(true, [false, true, false])
    expect(wordLabel(d, d.versions[1])).toBe('Open in Word (read only)')
    expect(wordLabel(d, d.versions[0])).toBe('Open in Word')
    expect(wordLabel(d, d.versions[2])).toBe('Open in Word')
    // no version named: the newest's
    expect(wordLabel(d)).toBe('Open in Word')
  })

  it('opens every version read only under a document lock with no per-version reading, the one stored before too', () => {
    const d = nda(true)
    for (const v of d.versions) expect(wordLabel(d, v)).toBe('Open in Word (read only)')
  })
})

describe('reading the versions’ own docs and Word sessions', () => {
  it('keeps each version’s own doc and every version’s live Word session', () => {
    const [d] = readDocuments(
      [{ id: 'DOC-1', document_key: 'DOC-1', title: 'Northwind NDA', artifact_id: 'art_v2', editorFile: { versions: { '1': { uniqueId: 'u1', version: 1, openedAt: 5 } } } } as never],
      [
        { id: 'DOC-1:v1', version_key: 'DOC-1:v1', document: 'DOC-1', number: 1, position: 1, artifact_id: 'art_v1' },
        { id: 'DOC-1:v2', version_key: 'DOC-1:v2', document: 'DOC-1', number: 2, position: 2, artifact_id: 'art_v2' },
      ],
    )
    expect(d.versions.map((v) => v.artifactId)).toEqual(['art_v1', 'art_v2'])
    expect(d.wordSessions?.map((s) => s.version)).toEqual([1])
    // the newest's own session stays the row's `editor`; an older one's does not move it
    expect(d.editor).toBeUndefined()
  })

  it('LB-837: a comparison made from its doc (doc_marks) says so on its version', () => {
    const [d] = readDocuments(
      [{ id: 'DOC-1', document_key: 'DOC-1', title: 'Northwind NDA' } as never],
      [
        { id: 'DOC-1:v1', version_key: 'DOC-1:v1', document: 'DOC-1', number: 1, position: 1, is_redline: true, doc_marks: true },
        { id: 'DOC-1:v2', version_key: 'DOC-1:v2', document: 'DOC-1', number: 2, position: 2, is_redline: true },
      ],
    )
    expect(d.versions.map((v) => v.docMarks)).toEqual([true, undefined])
  })
})
