// Open in Word (legal-document.open-in-editor): who sees the control, when it opens read only,
// and when the document row says it is being edited in Word.
import { describe, expect, it } from 'vitest'

import { liveEditorFile, opensReadOnly } from '@/data/intakeRecords'
import { isLegalMember } from '@/data/members'

describe('isLegalMember (r.who-may)', () => {
  it('is true for an admin or a lawyer only', () => {
    expect(isLegalMember({ role: 'admin' })).toBe(true)
    expect(isLegalMember({ role: 'lawyer' })).toBe(true)
    expect(isLegalMember({ role: 'requester' })).toBe(false)
    expect(isLegalMember({ role: undefined })).toBe(false)
    expect(isLegalMember(undefined)).toBe(false)
  })
})

describe('opensReadOnly (r.a-locked-document-opens-read-only), as the server’s lockedOf', () => {
  it('is false for an unlocked Word document', () => {
    expect(opensReadOnly({ versions: [{ n: 1 }, { n: 2 }] })).toBe(false)
    expect(opensReadOnly({})).toBe(false)
  })
  it('is true when the document is locked', () => {
    expect(opensReadOnly({ locked: true, versions: [{ n: 1 }] })).toBe(true)
  })
  it('is true when the current version is signed or a PDF, and only the current one counts', () => {
    expect(opensReadOnly({ versions: [{ n: 1 }, { n: 2, signedCopy: { name: 'signed.pdf' } }] })).toBe(true)
    expect(opensReadOnly({ versions: [{ n: 1 }, { n: 2, pdf: true }] })).toBe(true)
    expect(opensReadOnly({ versions: [{ n: 1, pdf: true }, { n: 2 }] })).toBe(false)
    expect(opensReadOnly({ versions: [{ n: 1, signedCopy: '' }] })).toBe(false)
  })
})

describe('liveEditorFile', () => {
  it('is a file that is there, not one deleted in SharePoint', () => {
    expect(liveEditorFile({ webUrl: 'https://x', openedAt: 1 })).toBe(true)
    expect(liveEditorFile({ webUrl: 'https://x', gone: true })).toBe(false)
    expect(liveEditorFile(undefined)).toBe(false)
  })
})
