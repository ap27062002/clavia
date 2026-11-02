// Open in Word (legal-document.open-in-editor): who sees the control, when it opens read only,
// and when the document row says it is being edited in Word.
import { describe, expect, it } from 'vitest'

import { liveEditorFile, opensReadOnly } from '@/data/intakeRecords'
import { isLegalUser } from '@/data/members'

describe('isLegalUser (r.who-may)', () => {
  it('is true for the Legal or an Admin app role only', () => {
    expect(isLegalUser(['6ad80beb1459405421d1ee80', '6ae6e7c2bb03e47586493e1f'])).toBe(true)
    expect(isLegalUser(['66f6619ee1b7374cd11869e1'])).toBe(true)
    expect(isLegalUser(['69d62dc61f85b1915f7de6fd'])).toBe(true)
    expect(isLegalUser(['6ad80beb1459405421d1ee80'])).toBe(false)
    expect(isLegalUser([])).toBe(false)
    expect(isLegalUser(undefined)).toBe(false)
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
  const now = 10 * 60 * 60_000
  it('is a file that is there and was opened, not one deleted in SharePoint', () => {
    expect(liveEditorFile({ webUrl: 'https://x', openedAt: now - 60_000 })).toBe(true)
    expect(liveEditorFile({ webUrl: 'https://x', openedAt: now - 60_000, gone: true })).toBe(false)
    expect(liveEditorFile(undefined)).toBe(false)
  })
  it('is live exactly while openedAt is later than reclaimedAt, with no time window', () => {
    expect(liveEditorFile({ openedAt: now - 3_600_000, reclaimedAt: now - 60_000 })).toBe(false)
    expect(liveEditorFile({ openedAt: now - 60_000, reclaimedAt: now - 3_600_000 })).toBe(true)
    // an openedBy entry alone does not re-open a closed session: every open re-stamps openedAt
    expect(liveEditorFile({ openedAt: 1, openedBy: [{ at: now - 60_000 }], reclaimedAt: now - 3_600_000 })).toBe(false)
    expect(liveEditorFile({ openedAt: 1 })).toBe(true)
  })
})
