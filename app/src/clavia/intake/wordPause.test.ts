import { describe, expect, it, vi } from 'vitest'

import type { IntakeDocument } from '@/clavia/data/intake'
import { reconnectWordCall } from '@/data/intakeActions'

import {
  PAUSE_POPUP_START,
  WORD_PAUSED_BAND,
  checkWordAgain,
  closePausePopup,
  pausePopupShows,
  pausedDocuments,
  reopenPausePopup,
  wordPauseWords,
} from './wordPause'
import { wordLines, wordSessionsOf } from './wordSessions'

// LB-561: while Word sync is paused (the workspace's one SharePoint sign-in expired), the request
// page shows a popup with instructions; Check again runs SharePoint's catch-up; nothing renews a
// connection from the app (dec.2026-11-11.word-sync-pause-shows-instructions).
// Rows: legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions,
// legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document,
// legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open,
// legal-document.reconnect-editor.r.the-band-reopens-the-popup.

const doc = (id: string, paused?: number): IntakeDocument => ({
  id,
  title: `${id} NDA`,
  versions: [{ name: 'v1', by: 'Ana', when: '', n: 1 }],
  wordSessions: [{ version: 1, by: ['Ana'], paused }],
})

describe('who is told what to do', () => {
  it('tells a legal admin to renew the workspace connection in the platform, then Check again', () => {
    const w = wordPauseWords(true)
    expect(w.title).toBe('Word sync is paused')
    expect(w.lead).toContain('edits made in Word aren’t coming back to Clavia')
    expect(w.steps[0]).toContain('open Connections')
    expect(w.steps[0]).toContain('“sharepoint_INT”')
    expect(w.steps.join(' ')).not.toMatch(/ask a legal admin/i)
    expect(w.steps[w.steps.length - 1]).toContain('press Check again')
  })

  it('tells anyone else to ask a legal admin, then Check again', () => {
    const w = wordPauseWords(false)
    expect(w.steps[0]).toMatch(/^Ask a legal admin to renew/)
    expect(w.steps.join(' ')).not.toContain('Sign in to that connection')
    expect(w.steps[w.steps.length - 1]).toContain('press Check again')
  })

  it('offers no control that renews the connection from the app', () => {
    for (const admin of [true, false]) expect(wordPauseWords(admin).check).toBe('Check again')
  })
})

describe('Check again', () => {
  it('sends SharePoint op reconnect for the document', () => {
    expect(reconnectWordCall('DOC-1')).toEqual({ op: 'reconnect', documentId: 'DOC-1' })
  })

  it('catches up each paused document, and only those', async () => {
    const reconnect = vi.fn(async () => ({ ok: true }))
    const result = await checkWordAgain([doc('A', 5), doc('B'), doc('C', 9)], reconnect)
    expect(reconnect.mock.calls.map((c) => c[0])).toEqual([{ documentId: 'A' }, { documentId: 'C' }])
    expect(result).toEqual({ ok: true })
  })

  it('still expired: says why, so the popup stays open', async () => {
    const reconnect = vi.fn(async ({ documentId }: { documentId: string }) =>
      documentId === 'A' ? { ok: false, error: 'v1: SharePoint sign-in expired' } : { ok: true },
    )
    const result = await checkWordAgain([doc('A', 5), doc('C', 9)], reconnect)
    expect(result).toEqual({ ok: false, why: 'A NDA: v1: SharePoint sign-in expired' })
    expect(wordPauseWords(true).still(result.ok ? '' : result.why)).toMatch(/^Word sync is still paused\. The SharePoint sign-in still isn’t working: A NDA/)
  })

  it('a call that throws counts as still paused', async () => {
    const result = await checkWordAgain([doc('A', 5)], async () => Promise.reject(new Error('down')), () => 'down')
    expect(result).toEqual({ ok: false, why: 'A NDA: down' })
  })
})

describe('when the popup shows', () => {
  const ids = (docs: IntakeDocument[]) => pausedDocuments(docs).map((d) => d.id)

  it('shows by itself while a document is paused, for legal only', () => {
    expect(pausePopupShows(PAUSE_POPUP_START, ids([doc('A', 5)]), true)).toBe(true)
    expect(pausePopupShows(PAUSE_POPUP_START, ids([doc('A', 5)]), false)).toBe(false)
    expect(pausePopupShows(PAUSE_POPUP_START, ids([doc('A')]), true)).toBe(false)
  })

  it('stays closed once closed, and the band reopens it', () => {
    const paused = ids([doc('A', 5)])
    const closed = closePausePopup(PAUSE_POPUP_START, paused)
    expect(pausePopupShows(closed, paused, true)).toBe(false)
    expect(pausePopupShows(reopenPausePopup(closed), paused, true)).toBe(true)
  })

  it('shows again by itself when another document pauses', () => {
    const closed = closePausePopup(PAUSE_POPUP_START, ['A'])
    expect(pausePopupShows(closed, ['A', 'B'], true)).toBe(true)
  })

  it('the row keeps a small Word sync paused band', () => {
    const lines = wordLines(wordSessionsOf({ version: 1, uniqueId: 'u', openedAt: 1, pausedAt: 7 }, 1), 1, (n) => `v${n}`, String)
    expect(lines.map((l) => [l.paused, l.text])).toEqual([[true, WORD_PAUSED_BAND]])
  })
})
