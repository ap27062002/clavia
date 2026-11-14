// Which Word file the view-only document pane shows for a version, and what it says when that file
// does not have the newest words (request 2026-11-11, q.legal-document-view-only-docx-preview).
// Opening a version never makes a file: a Word file with the edits is made only on a click.
import { describe, expect, it } from 'vitest'
import type { LiveVersion } from '@/clavia/intake/requestDocuments'
import { behindLine, docxChoice, liveDocOf, failedLine, isBehind, isDocxFile, madeIsBehind, madeKey, paneBody } from './versionDocx'

const v = (over: Partial<LiveVersion> = {}): LiveVersion => ({ name: 'v', by: 'x', when: '2026-11-11T00:00:00Z', file: 'MSA.docx', url: '/api/file/a', position: 2, n: 2, revision: 7, hasText: true, ...over })
const live = { artifactId: 'art-1' }
const noLive = { artifactId: undefined }

describe('docxChoice', () => {
  it('a saved comparison: its stored .docx, redline and all, as Download gives it', () => {
    expect(docxChoice({ doc: live, ver: v({ cmp: true, file: 'MSA — v1 vs v2.docx' }), latest: true, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
  })

  it('an old comparison saved as a PDF has no Word file: drawn from its marks as before', () => {
    expect(docxChoice({ doc: live, ver: v({ cmp: true, file: 'cmp.pdf' }), latest: true, withEdits: false })).toEqual({ k: 'none' })
  })

  it('an older version as uploaded: its stored file', () => {
    expect(docxChoice({ doc: live, ver: v(), latest: false, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
  })

  it('"v<n> with edits": the stored file, with the snapshot’s edits made into a file only on a click', () => {
    expect(docxChoice({ doc: live, ver: v(), latest: false, withEdits: true })).toEqual({ k: 'snapshot', url: '/api/file/a', position: 2 })
  })

  it('the newest version: the stored file, checked against the live doc’s revision', () => {
    expect(docxChoice({ doc: live, ver: v(), latest: true, withEdits: false })).toEqual({ k: 'live', url: '/api/file/a', revision: 7, position: 2 })
    expect(docxChoice({ doc: live, ver: v({ revision: undefined }), latest: true, withEdits: false })).toEqual({ k: 'live', url: '/api/file/a', revision: undefined, position: 2 })
  })

  it('a version whose words are only in the live doc: nothing drawn until a file is asked for', () => {
    expect(docxChoice({ doc: live, ver: v({ file: undefined, url: undefined }), latest: true, withEdits: false })).toEqual({ k: 'live', url: undefined, revision: 7, position: 2 })
    expect(docxChoice({ doc: live, ver: v({ file: undefined, url: undefined }), latest: false, withEdits: false })).toEqual({ k: 'snapshot', url: undefined, position: 2 })
  })

  it('no live doc: the stored file, or no Word file at all (a PDF, text only)', () => {
    expect(docxChoice({ doc: noLive, ver: v(), latest: true, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
    expect(docxChoice({ doc: noLive, ver: v({ file: 'Need to read.pdf' }), latest: true, withEdits: false })).toEqual({ k: 'none' })
    expect(docxChoice({ doc: noLive, ver: v({ file: undefined, url: undefined }), latest: false, withEdits: false })).toEqual({ k: 'none' })
  })

  it('an older version with no file and no text has nothing to draw', () => {
    expect(docxChoice({ doc: live, ver: v({ file: undefined, url: undefined, hasText: false }), latest: false, withEdits: false })).toEqual({ k: 'none' })
  })

  it('takes the stored position, then the number, then 1', () => {
    expect(docxChoice({ doc: live, ver: v({ position: undefined, n: 4 }), latest: true, withEdits: false })).toMatchObject({ position: 4 })
    expect(docxChoice({ doc: live, ver: v({ position: undefined, n: undefined }), latest: true, withEdits: false })).toMatchObject({ position: 1 })
  })
})

// Review of PR #478 at 779a4542: since LB-561 every version may have its own editable doc, which
// Word's sync edits. An older version whose own doc moved on showed only its stored file, with no
// line saying it lacks edits. Each version's own doc now drives the line and Show with latest edits.
describe('LB-561: each version is checked against its own doc', () => {
  it('an older version with a doc of its own is checked against that doc, as the newest is', () => {
    expect(docxChoice({ doc: live, ver: v({ artifactId: 'own-1' }), latest: false, withEdits: false })).toEqual({ k: 'live', url: '/api/file/a', revision: 7, position: 2 })
    expect(liveDocOf({ doc: live, ver: v({ artifactId: 'own-1' }), latest: false })).toBe('own-1')
  })

  it('the newest version uses its own doc first, else the document’s', () => {
    expect(liveDocOf({ doc: live, ver: v({ artifactId: 'own-3' }), latest: true })).toBe('own-3')
    expect(liveDocOf({ doc: live, ver: v(), latest: true })).toBe('art-1')
  })

  it('an older version stored before every version was editable has no doc: its stored file, as before', () => {
    expect(liveDocOf({ doc: live, ver: v(), latest: false })).toBeUndefined()
    expect(docxChoice({ doc: live, ver: v(), latest: false, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
  })
})

describe('isBehind: whether the stored file lacks words the live doc has', () => {
  it('is false only when the live doc is still at the revision the version was stored at', () => {
    expect(isBehind({ k: 'live', url: '/f', revision: 7, position: 1 }, 7)).toBe(false)
    expect(isBehind({ k: 'live', url: '/f', revision: 7, position: 1 }, 9)).toBe(true)
  })
  it('is "unknown" when either revision cannot be read', () => {
    expect(isBehind({ k: 'live', url: '/f', revision: 7, position: 1 }, null)).toBe('unknown')
    expect(isBehind({ k: 'live', url: '/f', revision: undefined, position: 1 }, 9)).toBe('unknown')
  })
  it('no stored file is always behind; a snapshot view is too; a plain file never is', () => {
    expect(isBehind({ k: 'live', url: undefined, revision: 7, position: 1 }, 7)).toBe(true)
    expect(isBehind({ k: 'snapshot', url: '/f', position: 1 }, null)).toBe(true)
    expect(isBehind({ k: 'file', url: '/f' }, 3)).toBe(false)
  })
})

describe('behindLine: what the banner says, and its button', () => {
  it('the newest version, its file behind the live doc', () => {
    expect(behindLine({ k: 'live', url: '/f', revision: 1, position: 3 }, true, 'v3')).toEqual({
      line: 'This shows the file as uploaded. Edits made since v3 was uploaded aren’t shown.',
      action: 'Show with latest edits',
    })
  })
  it('the newest version, not known whether behind', () => {
    expect(behindLine({ k: 'live', url: '/f', revision: 1, position: 3 }, 'unknown', 'v3')?.line).toBe(
      'This shows the file as uploaded. Edits made since v3 was uploaded may not be shown.',
    )
  })
  it('the newest version with no stored file', () => {
    expect(behindLine({ k: 'live', url: undefined, revision: 1, position: 3 }, true, 'v3')).toEqual({
      line: 'v3 has no Word file of its own. Its words are kept in the app.',
      action: 'Show with latest edits',
    })
  })
  it('"v<n> with edits"', () => {
    expect(behindLine({ k: 'snapshot', url: '/f', position: 2 }, true, 'v2')).toEqual({
      line: 'This shows v2 as uploaded. The edits made in it before the next version aren’t shown.',
      action: 'Show with edits',
    })
  })
  it('nothing when the file is current', () => {
    expect(behindLine({ k: 'live', url: '/f', revision: 1, position: 3 }, false, 'v3')).toBeNull()
  })
})

describe('madeKey: a made file is kept per person and per words', () => {
  it('names the person, the document, the version and the revision', () => {
    expect(madeKey({ userId: 'u1', documentId: 'd1', position: 2, revision: 9 })).toBe('u1:d1:2:9')
    expect(madeKey({ userId: 'u1', documentId: 'd1', position: 2, revision: 'snap' })).toBe('u1:d1:2:snap')
  })
  it('keeps nothing when the person or the words are not known', () => {
    expect(madeKey({ userId: undefined, documentId: 'd1', position: 2, revision: 9 })).toBeNull()
    expect(madeKey({ userId: 'u1', documentId: 'd1', position: 2, revision: null })).toBeNull()
  })
})

describe('isDocxFile', () => {
  it('needs both a .docx name and an address', () => {
    expect(isDocxFile({ file: 'a.DOCX', url: '/x' })).toBe(true)
    expect(isDocxFile({ file: 'a.docx', url: undefined })).toBe(false)
    expect(isDocxFile({ file: 'a.pdf', url: '/x' })).toBe(false)
  })
})

describe('madeIsBehind: a made file lacks newer edits only when both revisions are known and differ', () => {
  it('compares the revision it was made from with the live doc’s', () => {
    expect(madeIsBehind(9, 9)).toBe(false)
    expect(madeIsBehind(9, 11)).toBe(true)
  })
  it('a file made while the revision could not be read is not called behind (no false "newer edits" line)', () => {
    expect(madeIsBehind(null, 11)).toBe(false)
    expect(madeIsBehind(9, null)).toBe(false)
  })
  it('a snapshot never moves', () => {
    expect(madeIsBehind('snap', 11)).toBe(false)
  })
})

describe('failedLine: a failed make says what IS on show', () => {
  it('the stored file', () => {
    expect(failedLine('the service answered 500.', 'stored')).toBe('The edits are not shown. The service answered 500. This is the file as uploaded.')
  })
  it('a Word file made earlier', () => {
    expect(failedLine('timeout', 'made')).toBe('The newest edits are not shown. Timeout. This is the Word file made earlier.')
  })
  it('nothing', () => {
    expect(failedLine('timeout', 'none')).toBe('The edits could not be shown. Timeout. There is no Word file to show.')
  })
  it('the server’s own sentence stays a sentence of its own, not pasted mid-sentence', () => {
    expect(failedLine('The service is down.', 'stored')).toBe('The edits are not shown. The service is down. This is the file as uploaded.')
    expect(failedLine('  ', 'stored')).toBe('The edits are not shown. This is the file as uploaded.')
  })
})

describe('paneBody: what the pane draws under its line', () => {
  it('the Word file when there is one', () => {
    expect(paneBody({ url: '/api/file/a', checking: false })).toBe('file')
  })
  it('the version’s stored text, read only, when it has no Word file (an old version with no .docx)', () => {
    expect(paneBody({ url: undefined, checking: false })).toBe('text')
  })
  it('a wait while the live doc is read', () => {
    expect(paneBody({ url: undefined, checking: true })).toBe('checking')
  })
})
