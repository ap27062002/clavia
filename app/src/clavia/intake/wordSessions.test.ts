import { describe, expect, it } from 'vitest'

import { versionInWord, wordLines, wordSessionsOf } from './wordSessions'

// LB-561: each version opens as its own working Word file, so a document can have several Word
// sessions; the row names each version (o.04 recommended option) and shows a paused one's band.
// Rows: legal-document.open-in-editor.r.the-band-names-the-version,
// legal-document.reconnect-editor~legal-document.l.request.

const up = (version: number, extra: Record<string, unknown> = {}) => ({
  uniqueId: `u-${version}`,
  version,
  openedAt: 1_000 + version,
  openedBy: [{ name: 'Ana', at: 1_000 + version }],
  ...extra,
})
const label = (n: number) => `v${n}`
const when = (ms: number) => `t${ms}`

describe('every Word session of a document', () => {
  it('reads today’s one session, for the version it names', () => {
    expect(wordSessionsOf(up(3), 3)).toEqual([{ version: 3, since: 1003, by: ['Ana'], error: undefined, paused: undefined }])
  })

  it('reads each version’s own session beside it, oldest version first', () => {
    const sessions = wordSessionsOf({ ...up(3), versions: { '1': up(1, { openedBy: [{ name: 'Ben', at: 1001 }] }) } }, 3)
    expect(sessions.map((s) => [s.version, s.by])).toEqual([
      [1, ['Ben']],
      [3, ['Ana']],
    ])
  })

  it('leaves out a closed session, and keeps a paused one', () => {
    const closed = up(2, { reclaimedAt: 5_000 })
    const paused = { version: 1, pausedAt: 9_000 }
    expect(wordSessionsOf({ versions: { '2': closed, '1': paused } }, 3).map((s) => [s.version, s.paused])).toEqual([[1, 9_000]])
  })

  it('reads nothing when no file was ever opened', () => {
    expect(wordSessionsOf(undefined, 2)).toEqual([])
    expect(wordSessionsOf({}, 2)).toEqual([])
  })
})

describe('the version on show’s own Word session (PM ruling 6: editorFile.versions["<n>"])', () => {
  it('reads a version keyed by its number, with openedAt, openedBy, addinAt and addinSeenAt, as live for that version alone', () => {
    const file = { versions: { '1': { ...up(1), addinAt: 1_500, addinSeenAt: 1_600 } } }
    const sessions = wordSessionsOf(file, 3)
    expect(versionInWord(sessions, 1)).toBe(true)
    expect(versionInWord(sessions, 3)).toBe(false)
  })
  it('never counts a paused session as live', () => {
    expect(versionInWord(wordSessionsOf({ versions: { '2': { version: 2, pausedAt: 9_000 } } }, 3), 2)).toBe(false)
  })
})

describe('the document row’s Word lines', () => {
  it('keeps today’s line, word for word, while only the newest is open', () => {
    expect(wordLines(wordSessionsOf(up(3), 3), 3, label, when).map((l) => l.text)).toEqual(['Editing in Word since t1003 by Ana'])
  })

  it('names the version while an older one is open (v1 opens as its own Word file)', () => {
    expect(wordLines(wordSessionsOf({ versions: { '1': up(1) } }, 3), 3, label, when).map((l) => l.text)).toEqual(['Editing v1 in Word since t1001 by Ana'])
  })

  it('gives one line per version while two are open at once', () => {
    const lines = wordLines(wordSessionsOf({ ...up(3), versions: { '1': up(1) } }, 3), 3, label, when)
    expect(lines.map((l) => l.text)).toEqual(['Editing v1 in Word since t1001 by Ana', 'Editing v3 in Word since t1003 by Ana'])
  })

  it('shows a paused session as Word sync paused, naming its version when it is not the newest', () => {
    expect(wordLines(wordSessionsOf({ ...up(3), pausedAt: 7 }, 3), 3, label, when)).toEqual([{ version: 3, paused: true, error: undefined, text: 'Word sync paused' }])
    expect(wordLines(wordSessionsOf({ versions: { '1': { ...up(1), pausedAt: 7 } } }, 3), 3, label, when)[0].text).toBe('v1: Word sync paused')
  })

  it('still says when Word’s edits are not coming back', () => {
    expect(wordLines(wordSessionsOf(up(3, { syncError: 'An upload is newer' }), 3), 3, label, when)[0].text).toBe('Editing in Word since t1003 by Ana · Word’s edits are not coming back')
  })
})
