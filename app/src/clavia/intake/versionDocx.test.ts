// Which Word file the view-only document pane shows for a version, and what it says when that file
// does not have the newest words (request 2026-11-11, q.legal-document-view-only-docx-preview).
// Since LB-506 (Apoorva Ankit, 2026-11-14, "show as soon as changes are done") the Word file with the
// latest edits is made on its own once the live doc moves past the file on show.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { LiveVersion } from '@/clavia/intake/requestDocuments'
import {
  behindLine,
  docxChoice,
  FOLLOW_POLL_MS,
  FOLLOW_SETTLE_MS,
  FOLLOW_SETTLE_WORD_MS,
  forgetMade,
  madeStorageKey,
  nextPollDelay,
  liveDocOf,
  failedLine,
  isBehind,
  isDocxFile,
  latestFailedLine,
  LiveFollower,
  madeIsBehind,
  madeKey,
  makeOnce,
  paneBody,
  settleFor,
  FIRST_SETTLE_MS,
  slowAfter,
  wordsWhileMade,
  WHILE_MADE_LINE,
  WORD_WAIT_MS,
  pollWhileVisible,
  readRevision,
  revisionPath,
  UPDATING_LINE,
  wordCopyFrom,
  comparisonView,
  COMPARISON_UPDATING_LINE,
  madeFromItsDoc,
  type FollowState,
} from './versionDocx'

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

// LB-837: a comparison whose differences are tracked changes in its doc (`docMarks`, written by
// Compare since LB-492 B1) has its Word file made from that doc by Open in Word and Download. Its
// stored .docx is paired paragraph by paragraph from the redline rows, so it can differ. The pane
// shows the file made from the doc, the one Word and Download give.
// Rows: legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file,
// legal-document.r.a-comparison-is-born-as-tracked-changes.
describe('LB-837: a comparison made from its doc shows the Word file Word and Download give', () => {
  const cmp = (over: Partial<LiveVersion> = {}) => v({ cmp: true, file: 'MSA — v1 vs v2.docx', artifactId: 'cmp-doc', ...over })

  it('with docMarks, the file made from its doc, its stored file kept only as the fallback', () => {
    const made = { k: 'live', url: '/api/file/a', revision: 7, position: 2, fromDoc: true }
    expect(docxChoice({ doc: live, ver: cmp({ docMarks: true }), latest: true, withEdits: false })).toEqual(made)
    expect(docxChoice({ doc: live, ver: cmp({ docMarks: true }), latest: false, withEdits: false })).toEqual(made)
    expect(madeFromItsDoc({ doc: live, ver: cmp({ docMarks: true }), latest: false })).toBe(true)
    expect(madeFromItsDoc({ doc: live, ver: cmp(), latest: false })).toBe(false)
  })

  it('the pane makes that file on its own, even while the doc is at the revision the comparison was stored at', () => {
    const choice = docxChoice({ doc: live, ver: cmp({ docMarks: true }), latest: false, withEdits: false })
    expect(wordCopyFrom(choice, 7)).toBe('latest')
    expect(isBehind(choice, 7)).toBe(true)
  })

  it('its doc unreadable: no "lacks edits" line, nothing to make on a click', () => {
    const choice = docxChoice({ doc: live, ver: cmp({ docMarks: true }), latest: false, withEdits: false })
    expect(isBehind(choice, null)).toBe(false)
    expect(behindLine(choice, isBehind(choice, null), 'v2')).toBeNull()
    expect(wordCopyFrom(choice, null)).toBe('stored')
  })

  it('without docMarks (an older comparison, a tenant whose Compare does not write it): its stored file, as before', () => {
    expect(docxChoice({ doc: live, ver: cmp(), latest: true, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
    expect(docxChoice({ doc: live, ver: cmp({ docMarks: undefined }), latest: false, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
  })

  it('docMarks but no doc to make it from: its stored file', () => {
    expect(docxChoice({ doc: noLive, ver: cmp({ docMarks: true, artifactId: undefined }), latest: false, withEdits: false })).toEqual({ k: 'file', url: '/api/file/a' })
  })
})

// Review of PR #643: the pane must never show the stored redline first, must keep a good stored
// .docx on show when the make fails or the doc cannot be read, and must speak of no "latest edits".
describe('LB-837: comparisonView, what the pane shows for a comparison made from its doc', () => {
  const stored = '/api/file/a'
  const made = { url: '/api/file/made', revision: 7 }

  it('waits (no file) while its doc is read and while the first file is made', () => {
    expect(comparisonView({ stored, checking: true, liveRevision: null, made: null, failed: null })).toMatchObject({ url: undefined, behind: null })
    const making = comparisonView({ stored, checking: false, liveRevision: 7, made: null, failed: null })
    expect(making).toMatchObject({ url: undefined, updating: true, behind: null })
    expect(making.buildError).toBeUndefined()
    expect(paneBody({ ...making, checking: false, building: true })).toBe('wait')
  })

  it('then the made file', () => {
    expect(comparisonView({ stored, checking: false, liveRevision: 7, made, failed: null })).toMatchObject({ url: made.url, from: 'export', updating: false, buildError: undefined })
  })

  it('the make failed: its stored .docx stays on show, with a line that names no "latest edits"', () => {
    const v = comparisonView({ stored, checking: false, liveRevision: 7, made: null, failed: { revision: 7, why: 'Export timed out.' } })
    expect(v).toMatchObject({ url: stored, from: 'file', updating: false })
    expect(v.buildError).toBe('The comparison couldn’t be made as Word shows it: Export timed out. This is the comparison as saved, which may differ from Word.')
    expect(v.buildError).not.toMatch(/latest edits/)
    expect(paneBody({ ...v, checking: false, building: false })).toBe('file')
  })

  it('the make failed and there is no stored .docx: the line, and its marks under it', () => {
    const v = comparisonView({ stored: undefined, checking: false, liveRevision: 7, made: null, failed: { revision: 7, why: '' } })
    expect(v.buildError).toBe('The comparison couldn’t be made as Word shows it.')
    expect(paneBody({ ...v, checking: false, building: false })).toBe('text')
  })

  it('its doc’s revision cannot be read: the stored file, with no line', () => {
    const v = comparisonView({ stored, checking: false, liveRevision: null, made: null, failed: null })
    expect(v).toMatchObject({ url: stored, from: 'file', behind: null, updating: false })
    expect(v.buildError).toBeUndefined()
  })

  it('Word’s edits to the comparison: the made file stays, under the comparison’s own line', () => {
    const v = comparisonView({ stored, checking: false, liveRevision: 8, made, failed: null })
    expect(v).toMatchObject({ url: made.url, updating: true, updatingLine: COMPARISON_UPDATING_LINE })
    expect(COMPARISON_UPDATING_LINE).not.toMatch(/latest edits/)
    const failed = comparisonView({ stored, checking: false, liveRevision: 8, made, failed: { revision: 8, why: 'no' } })
    expect(failed).toMatchObject({ url: made.url, updating: false })
    expect(failed.buildError).toBe('The comparison couldn’t be updated: no. This is the comparison as made earlier.')
  })

  it('the first file is made after FIRST_SETTLE_MS: nothing is on show meanwhile', () => {
    expect(settleFor({ wordLive: false, onShow: false })).toBe(FIRST_SETTLE_MS)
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
  const view = (over: Partial<Parameters<typeof paneBody>[0]> = {}) => ({ url: undefined, checking: false, updating: false, building: false, buildError: undefined, ...over })
  it('the Word file when there is one', () => {
    expect(paneBody(view({ url: '/api/file/a' }))).toBe('file')
    // a file on show stays while a newer one is made (LB-506)
    expect(paneBody(view({ url: '/api/file/a', updating: true, building: true }))).toBe('file')
  })
  it('the version’s stored text, read only, when no Word file is coming (an old version with no .docx)', () => {
    expect(paneBody(view())).toBe('text')
  })
  it('a wait while the live doc is read', () => {
    expect(paneBody(view({ checking: true }))).toBe('wait')
  })
  // the flash: a version with no Word file of its own showed its plain words, then the made file seconds later
  it('a wait, not the plain words, while its Word file is made on its own or on a click', () => {
    expect(paneBody(view({ updating: true }))).toBe('wait')
    expect(paneBody(view({ updating: true, building: true }))).toBe('wait')
    expect(paneBody(view({ building: true }))).toBe('wait')
  })
  it('the words, with a line, once the make has taken longer than WORD_WAIT_MS', () => {
    expect(WORD_WAIT_MS).toBe(15_000)
    expect(paneBody(view({ updating: true, building: true }), true)).toBe('text-while-made')
    expect(WHILE_MADE_LINE).toBe('Showing the words while the Word file is made…')
  })
  it('the words when the make failed: no Word file can be shown (LB-580)', () => {
    expect(paneBody(view({ buildError: 'The edits could not be shown.' }))).toBe('text')
    expect(paneBody(view({ building: true, buildError: 'The edits could not be shown.' }))).toBe('text')
  })
})

describe('settleFor: the wait before the up-to-date file is made', () => {
  it('a short wait when nothing is on show: the first Word file, not one per version glanced at', () => {
    expect(FIRST_SETTLE_MS).toBe(500)
    expect(settleFor({ wordLive: false, onShow: false })).toBe(FIRST_SETTLE_MS)
    expect(settleFor({ wordLive: true, onShow: false })).toBe(FIRST_SETTLE_MS)
  })
  it('the usual settle while a file is on show, longer while it is open in Word', () => {
    expect(settleFor({ wordLive: false, onShow: true })).toBe(FOLLOW_SETTLE_MS)
    expect(settleFor({ wordLive: true, onShow: true })).toBe(FOLLOW_SETTLE_WORD_MS)
  })
})

// The follower decides the wait from its own state, so the make after the first one waits the
// usual settle even before React has drawn the first file (the reviewer saw a second make at once).
describe('the first make waits FIRST_SETTLE_MS, later ones the usual settle', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())
  const follower = (calls: number[], word = false) =>
    new LiveFollower({
      make: async (r) => (calls.push(r), { url: `/m/${r}` }),
      onChange: () => {},
      settleMs: (s) => settleFor({ wordLive: word, onShow: !!s.made }),
    })
  it('makes the first file after 500 ms, not at once', async () => {
    const calls: number[] = []
    const f = follower(calls)
    f.saw(3, true)
    await vi.advanceTimersByTimeAsync(FIRST_SETTLE_MS - 1)
    expect(calls).toEqual([])
    await vi.advanceTimersByTimeAsync(1)
    expect(calls).toEqual([3])
  })
  it('a version left before 500 ms makes nothing (switching versions makes no export)', async () => {
    const calls: number[] = []
    const f = follower(calls)
    f.saw(3, true)
    await vi.advanceTimersByTimeAsync(300)
    f.stop()
    await vi.advanceTimersByTimeAsync(FOLLOW_SETTLE_WORD_MS)
    expect(calls).toEqual([])
  })
  it('a revision that came during the first make waits the usual settle after it, with no render in between', async () => {
    const calls: number[] = []
    let finish: (r: { url: string }) => void = () => {}
    const f = new LiveFollower({
      make: (r) => (calls.push(r), new Promise((res) => (finish = res))),
      onChange: () => {},
      settleMs: (s) => settleFor({ wordLive: false, onShow: !!s.made }),
    })
    f.saw(3, true)
    await vi.advanceTimersByTimeAsync(FIRST_SETTLE_MS)
    f.saw(4, true)
    finish({ url: '/m/3' })
    await vi.advanceTimersByTimeAsync(FIRST_SETTLE_MS)
    expect(calls).toEqual([3])
    await vi.advanceTimersByTimeAsync(FOLLOW_SETTLE_MS - FIRST_SETTLE_MS)
    expect(calls).toEqual([3, 4])
  })
  it('while open in Word, a later make waits 10 s', async () => {
    const calls: number[] = []
    const f = follower(calls, true)
    f.saw(3, true)
    await vi.advanceTimersByTimeAsync(FIRST_SETTLE_MS)
    f.saw(4, true)
    await vi.advanceTimersByTimeAsync(FOLLOW_SETTLE_WORD_MS - 1)
    expect(calls).toEqual([3])
    await vi.advanceTimersByTimeAsync(1)
    expect(calls).toEqual([3, 4])
  })
})

describe('after WORD_WAIT_MS the words show while the Word file is made', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())
  it('slowAfter says slow once, at 15 s, and not when cancelled first', () => {
    let slow = 0
    slowAfter(() => slow++)
    vi.advanceTimersByTime(WORD_WAIT_MS - 1)
    expect(slow).toBe(0)
    vi.advanceTimersByTime(1)
    expect(slow).toBe(1)
    vi.advanceTimersByTime(WORD_WAIT_MS * 3)
    expect(slow).toBe(1)
    const cancel = slowAfter(() => slow++)
    vi.advanceTimersByTime(WORD_WAIT_MS - 1)
    cancel()
    vi.advanceTimersByTime(WORD_WAIT_MS)
    expect(slow).toBe(1)
  })
  it('before 15 s: the wait, no words', () => {
    const view = { url: undefined, checking: false, updating: true, building: true, buildError: undefined }
    expect(paneBody(view, false)).toBe('wait')
    expect(wordsWhileMade({ body: paneBody(view, false), slow: false, url: undefined, drawn: null })).toBe(false)
  })
  it('after 15 s: the words, under the line', () => {
    const view = { url: undefined, checking: false, updating: true, building: true, buildError: undefined }
    expect(wordsWhileMade({ body: paneBody(view, true), slow: true, url: undefined, drawn: null })).toBe(true)
  })
  it('the made file arrives: the words stay until the page is drawn and shown, then the page alone', () => {
    const view = { url: '/m/3', checking: false, updating: false, building: false, buildError: undefined }
    expect(wordsWhileMade({ body: paneBody(view, true), slow: true, url: '/m/3', drawn: null })).toBe(true)
    expect(wordsWhileMade({ body: paneBody(view, true), slow: true, url: '/m/3', drawn: '/m/3' })).toBe(false)
  })
  it('a failed make: the stored text with its reason, not this line', () => {
    const view = { url: undefined, checking: false, updating: false, building: false, buildError: 'x' }
    expect(wordsWhileMade({ body: paneBody(view, true), slow: true, url: undefined, drawn: null })).toBe(false)
  })
})

// LB-506 (Apoorva Ankit, 2026-11-14): "show as soon as changes are done". Once the live doc moves
// past the file on show, the up-to-date Word file is made and swapped in with no click: after a
// short settle, one make at a time, one per revision per person, the file on show kept meanwhile.
describe('LB-506: the latest edits show on their own', () => {
  const settle = FOLLOW_SETTLE_MS
  type Made = { url: string } | { error: string }
  const setup = () => {
    const calls: number[] = []
    const pending: Array<(r: Made) => void> = []
    const states: FollowState[] = []
    const f = new LiveFollower({
      make: (revision) => {
        calls.push(revision)
        return new Promise<Made>((res) => pending.push(res))
      },
      onChange: (s) => states.push(s),
    })
    const finish = async (r: Made) => {
      pending.shift()!(r)
      await vi.runAllTicks()
      await Promise.resolve()
      await Promise.resolve()
    }
    return { f, calls, states, finish, last: () => states[states.length - 1] }
  }
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('makes nothing while the stored file is current (the upload keeps its own look)', () => {
    const { f, calls } = setup()
    f.saw(7, false)
    vi.advanceTimersByTime(settle * 10)
    expect(calls).toEqual([])
  })

  it('waits for the edits to settle, then makes the file once, with no click', () => {
    const { f, calls } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle - 1)
    expect(calls).toEqual([])
    vi.advanceTimersByTime(1)
    expect(calls).toEqual([8])
  })

  it('a newer revision before the settle ends starts the wait again (debounced)', () => {
    const { f, calls } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle - 1000)
    f.saw(9, true)
    vi.advanceTimersByTime(settle - 1)
    expect(calls).toEqual([])
    vi.advanceTimersByTime(1)
    expect(calls).toEqual([9])
  })

  it('the same revision seen again does not restart the wait or make it twice', () => {
    const { f, calls } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle - 1000)
    f.saw(8, true)
    vi.advanceTimersByTime(1000)
    expect(calls).toEqual([8])
  })

  it('says it is updating while the file is made, and swaps the made file in when it is done', async () => {
    const { f, finish, last } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle)
    expect(last()).toEqual({ building: true, made: null, failed: null })
    await finish({ url: '/made/8' })
    expect(last()).toEqual({ building: false, made: { url: '/made/8', revision: 8 }, failed: null })
  })

  it('never makes two at once: a revision seen during a make is made after it, once', async () => {
    const { f, calls, finish, last } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle)
    f.saw(9, true)
    f.saw(10, true)
    vi.advanceTimersByTime(settle * 5)
    expect(calls).toEqual([8])
    await finish({ url: '/made/8' })
    expect(last().made).toEqual({ url: '/made/8', revision: 8 })
    vi.advanceTimersByTime(settle)
    expect(calls).toEqual([8, 10])
  })

  it('a made file at the live revision is current: nothing more is made', async () => {
    const { f, calls, finish } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle)
    await finish({ url: '/made/8' })
    f.saw(8, true)
    vi.advanceTimersByTime(settle * 3)
    expect(calls).toEqual([8])
  })

  it('a failed make keeps the last good file and is not tried again on its own for that revision', async () => {
    const { f, calls, finish, last } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle)
    await finish({ url: '/made/8' })
    f.saw(9, true)
    vi.advanceTimersByTime(settle)
    await finish({ error: 'the service answered 500' })
    expect(last()).toEqual({ building: false, made: { url: '/made/8', revision: 8 }, failed: { revision: 9, why: 'the service answered 500' } })
    f.saw(9, true)
    vi.advanceTimersByTime(settle * 3)
    expect(calls).toEqual([8, 9])
  })

  it('Try again makes it at once; a newer revision after a failure is made on its own', async () => {
    const { f, calls, finish, last } = setup()
    f.saw(9, true)
    vi.advanceTimersByTime(settle)
    await finish({ error: 'timeout' })
    f.retry()
    expect(calls).toEqual([9, 9])
    expect(last().failed).toBeNull()
    await finish({ error: 'timeout' })
    f.saw(10, true)
    vi.advanceTimersByTime(settle)
    expect(calls).toEqual([9, 9, 10])
  })

  it('a revision that cannot be read makes nothing on its own (the line keeps its button)', () => {
    const { f, calls } = setup()
    f.saw(null, true)
    vi.advanceTimersByTime(settle * 3)
    expect(calls).toEqual([])
  })

  it('stop drops the wait and any answer still to come', async () => {
    const { f, calls, finish, states } = setup()
    f.saw(8, true)
    vi.advanceTimersByTime(settle)
    f.stop()
    const seen = states.length
    await finish({ url: '/made/8' })
    expect(states.length).toBe(seen)
    f.saw(9, true)
    vi.advanceTimersByTime(settle)
    expect(calls).toEqual([8])
  })
})

describe('makeOnce: one make per person per revision, shared by every pane', () => {
  it('a second ask for the same words, during or after the make, gets the same file', async () => {
    let n = 0
    const make = () => new Promise<{ url: string }>((res) => setTimeout(() => res({ url: `/made/${++n}` }), 0))
    vi.useFakeTimers()
    const a = makeOnce('u1:d1:2:8', make)
    const b = makeOnce('u1:d1:2:8', make)
    vi.runAllTimers()
    expect(await a).toEqual({ url: '/made/1' })
    expect(await b).toEqual({ url: '/made/1' })
    expect(await makeOnce('u1:d1:2:8', make)).toEqual({ url: '/made/1' })
    vi.useRealTimers()
    expect(n).toBe(1)
  })
  it('a failure is never kept: the next ask makes it again', async () => {
    let n = 0
    const make = async () => (++n === 1 ? { error: 'down' } : { url: '/made/ok' })
    expect(await makeOnce('u1:d1:2:fail', make)).toEqual({ error: 'down' })
    expect(await makeOnce('u1:d1:2:fail', make)).toEqual({ url: '/made/ok' })
  })
  it('no key (the person or the words unknown): made every time, kept nowhere', async () => {
    let n = 0
    const make = async () => ({ url: `/made/${++n}` })
    await makeOnce(null, make)
    await makeOnce(null, make)
    expect(n).toBe(2)
  })
})

describe('pollWhileVisible: the live doc’s revision is asked for every ~12 s while the pane is in view', () => {
  const page = () => {
    let visible = true
    const fns: Record<string, Array<() => void>> = {}
    return {
      signals: {
        visible: () => visible,
        on: (ev: 'visibilitychange' | 'focus', fn: () => void) => {
          ;(fns[ev] ??= []).push(fn)
          return () => (fns[ev] = fns[ev].filter((x) => x !== fn))
        },
      },
      hide: () => {
        visible = false
        fns.visibilitychange?.forEach((f) => f())
      },
      show: () => {
        visible = true
        fns.visibilitychange?.forEach((f) => f())
      },
      focus: () => fns.focus?.forEach((f) => f()),
      listeners: () => Object.values(fns).flat().length,
    }
  }
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())
  const counter = (answers: boolean[] = []) => {
    const at: number[] = []
    return {
      at,
      read: async () => {
        at.push(Date.now())
        return answers.length ? answers.shift()! : true
      },
    }
  }

  it('asks once every FOLLOW_POLL_MS while visible', async () => {
    const p = page()
    const c = counter()
    const stop = pollWhileVisible({ read: c.read, everyMs: FOLLOW_POLL_MS, page: p.signals })
    await vi.advanceTimersByTimeAsync(FOLLOW_POLL_MS * 5)
    expect(c.at.length).toBe(5)
    stop()
  })

  it('asks nothing while the tab is hidden, and asks at once when it is shown or focused again', async () => {
    const p = page()
    const c = counter()
    const stop = pollWhileVisible({ read: c.read, everyMs: FOLLOW_POLL_MS, page: p.signals })
    p.hide()
    await vi.advanceTimersByTimeAsync(FOLLOW_POLL_MS * 5)
    expect(c.at.length).toBe(0)
    p.show()
    await vi.advanceTimersByTimeAsync(0)
    expect(c.at.length).toBe(1)
    await vi.advanceTimersByTimeAsync(5_000)
    p.focus()
    await vi.advanceTimersByTimeAsync(0)
    expect(c.at.length).toBe(2)
    stop()
  })

  it('a tab shown and focused together reads once, not twice (coalesced)', async () => {
    const p = page()
    const c = counter()
    const stop = pollWhileVisible({ read: c.read, everyMs: FOLLOW_POLL_MS, page: p.signals })
    p.hide()
    p.show()
    p.focus()
    await vi.advanceTimersByTimeAsync(0)
    expect(c.at.length).toBe(1)
    stop()
  })

  it('backs off after failed reads (12 s, 24 s, 48 s … at most 120 s) and goes back to 12 s after a good one', async () => {
    const p = page()
    const c = counter([false, false, false, true, true])
    const start = Date.now()
    const stop = pollWhileVisible({ read: c.read, everyMs: FOLLOW_POLL_MS, page: p.signals })
    await vi.advanceTimersByTimeAsync(12_000 + 24_000 + 48_000 + 96_000 + 12_000)
    const gaps = c.at.map((t, i) => t - (i ? c.at[i - 1] : start))
    expect(gaps).toEqual([12_000, 24_000, 48_000, 96_000, 12_000])
    stop()
  })

  it('nextPollDelay doubles per failure and stops at 120 s', () => {
    expect([0, 1, 2, 3, 4, 9].map(nextPollDelay)).toEqual([12_000, 24_000, 48_000, 96_000, 120_000, 120_000])
  })

  it('stop ends the timer and every listener', async () => {
    const p = page()
    const c = counter()
    const stop = pollWhileVisible({ read: c.read, everyMs: FOLLOW_POLL_MS, page: p.signals })
    stop()
    await vi.advanceTimersByTimeAsync(FOLLOW_POLL_MS * 5)
    expect(c.at.length).toBe(0)
    expect(p.listeners()).toBe(0)
  })

  it('the cost: 5 light reads a minute per open pane, none while hidden', () => {
    expect(Math.round(60_000 / FOLLOW_POLL_MS)).toBe(5)
  })
})

// Review of PR #603: every make stores a new file, and the made-file cache lived only in the tab.
describe('the made-file cache outlives a reload (sessionStorage), and a gone file is forgotten', () => {
  const store = new Map<string, string>()
  const fake = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    key: (i: number) => [...store.keys()][i] ?? null,
    get length() {
      return store.size
    },
  }
  beforeEach(() => {
    store.clear()
    vi.stubGlobal('sessionStorage', fake)
  })
  afterEach(() => vi.unstubAllGlobals())

  it('a file made earlier in this tab’s session (a reload) is used again, nothing made', async () => {
    store.set(madeStorageKey('u9:d9:1:4'), '/api/file/asset/download/old')
    let n = 0
    expect(await makeOnce('u9:d9:1:4', async () => ({ url: `/made/${++n}` }))).toEqual({ url: '/api/file/asset/download/old' })
    expect(n).toBe(0)
  })

  it('a made file is written to the session store', async () => {
    await makeOnce('u9:d9:1:5', async () => ({ url: '/api/file/asset/download/new' }))
    expect(store.get(madeStorageKey('u9:d9:1:5'))).toBe('/api/file/asset/download/new')
  })

  it('a file that can no longer be fetched is forgotten, so the next ask makes it again', async () => {
    await makeOnce('u9:d9:1:6', async () => ({ url: '/api/file/asset/download/x' }))
    forgetMade('/api/file/asset/download/x')
    expect(store.get(madeStorageKey('u9:d9:1:6'))).toBeUndefined()
    let n = 0
    await makeOnce('u9:d9:1:6', async () => ({ url: `/made/${++n}` }))
    expect(n).toBe(1)
  })

  it('a store that throws (private window, blocked site data) is not a failure', async () => {
    vi.stubGlobal('sessionStorage', {
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {
        throw new Error('blocked')
      },
    })
    expect(await makeOnce('u9:d9:1:7', async () => ({ url: '/made/ok' }))).toEqual({ url: '/made/ok' })
  })
})

describe('while the version is open in Word, the file is made after a longer quiet', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())
  it('waits FOLLOW_SETTLE_WORD_MS (10 s) after the last move, not 4 s, so Word’s autosaves make one file', async () => {
    const calls: number[] = []
    let word = true
    const f = new LiveFollower({ make: async (r) => (calls.push(r), { url: `/m/${r}` }), onChange: () => {}, settleMs: () => (word ? FOLLOW_SETTLE_WORD_MS : FOLLOW_SETTLE_MS) })
    f.saw(8, true)
    await vi.advanceTimersByTimeAsync(FOLLOW_SETTLE_MS)
    expect(calls).toEqual([])
    await vi.advanceTimersByTimeAsync(FOLLOW_SETTLE_WORD_MS - FOLLOW_SETTLE_MS)
    expect(calls).toEqual([8])
    word = false
    f.saw(9, true)
    await vi.advanceTimersByTimeAsync(FOLLOW_SETTLE_MS)
    expect(calls).toEqual([8, 9])
    expect(FOLLOW_SETTLE_WORD_MS).toBe(10_000)
  })
})

describe('revisionPath and readRevision: the light read of the live doc’s revision', () => {
  it('asks only what changed since the revision it knows; the outline when it knows none', () => {
    expect(revisionPath('art-1', 7)).toBe('/api/doc/art-1?sinceRev=7')
    expect(revisionPath('art-1', null)).toBe('/api/doc/art-1/outline')
  })
  it('reads the revision from either answer, or none', () => {
    expect(readRevision({ revision: 9, changed: [], removed: [] })).toBe(9)
    expect(readRevision({ revision: 9, blocks: [] })).toBe(9)
    expect(readRevision({ error: 'x' })).toBeNull()
    expect(readRevision(null)).toBeNull()
  })
})

describe('the lines of a pane that follows the live doc', () => {
  it('a quiet line while the up-to-date file is made', () => {
    expect(UPDATING_LINE).toBe('Updating to the latest edits…')
  })
  it('a failure names its reason and keeps what is on show', () => {
    expect(latestFailedLine('the service answered 500.')).toBe('The latest edits couldn’t be shown: the service answered 500.')
    expect(latestFailedLine('  ')).toBe('The latest edits couldn’t be shown.')
  })
})

describe('wordCopyFrom: the stored upload while the live doc has not moved; the made copy once it has', () => {
  it('keeps the upload (headers, footers and fonts as uploaded) when nothing moved', () => {
    expect(wordCopyFrom({ k: 'live', url: '/f', revision: 7, position: 1 }, 7)).toBe('stored')
  })
  it('switches to the latest copy only once the live doc moved', () => {
    expect(wordCopyFrom({ k: 'live', url: '/f', revision: 7, position: 1 }, 8)).toBe('latest')
    expect(wordCopyFrom({ k: 'live', url: undefined, revision: 7, position: 1 }, 7)).toBe('latest')
  })
  it('stays on the upload when the revision cannot be read, and never follows a plain file or a snapshot', () => {
    expect(wordCopyFrom({ k: 'live', url: '/f', revision: 7, position: 1 }, null)).toBe('stored')
    expect(wordCopyFrom({ k: 'file', url: '/f' }, 9)).toBe('stored')
    expect(wordCopyFrom({ k: 'snapshot', url: '/f', position: 1 }, 9)).toBe('stored')
  })
})
