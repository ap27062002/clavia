// The add-in's live sync loop (LB-535: text, LB-433: comments), as Naman Kumar laid it out on
// the tickets. Book: legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds,
// legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds.
//
//   on load   find the document this Word file is (`find`), stop when it is none or read only, and
//             send Word's file once (`apply`).
//   Word → app  a paragraph event waits ~1 s for the typing to settle, then Word's file is sent.
//               Each poll also compares Word's text with what was last sent, so an edit is never
//               missed where Word has no paragraph events, or while one of ours was being written.
//   app → Word  every 2 s: `changes`; each edit is written where its two unchanged neighbours are,
//               then Word's file is sent so the page knows Word has it. The paragraph Word's cursor
//               is in is held back only while the person is typing (a Word edit in the last ~2 s),
//               so an edit to the paragraph a cursor merely rests in is not stuck there (LB-535).
//   comments  every 2 s: Word's comments are read (Word for the web has no comment events). When
//             they differ from the last ones sent, Word's file goes with `comments: true`; else
//             `comments` answers the changes Word lacks, which are made, then the file is sent.
//
// LB-561: a document has one working Word file per version, so `find` also answers which version
// this file is, and every apply, changes and comments says it (`version`), so Word's edits and
// comments go into that version alone, never into another version open in Word
// (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file). When `find`
// names no version, none is sent and the automation keeps its own default; the pane never guesses.
//
// One call is in flight at a time. A `busy` apply is sent again after ~1 s. A hidden pane makes no
// calls; it catches up when it is shown. A failed poll waits longer each time, up to 30 s.
import type { WordAddinComment, WordAddinSyncInput, WordAddinSyncResult } from '@/data/automationTypes'
import { commentsSignature, pollDelay } from './plan'
import { readCommentOps, readEdits, type AddinEdit, type CommentOp } from './protocol'

/** The open Word document, as the loop needs it. officePort.ts is Word's; tests bring their own. */
export interface WordPort {
  /** the body's text as Word shows it */
  readText(): Promise<string>
  /** the document as a .docx, base64 */
  readFile(): Promise<string>
  /** Word's comments, or null where this Word cannot list them */
  readComments(): Promise<WordAddinComment[] | null>
  /**
   * writes one edit; `skipped` when a neighbour is missing, or when `typing` and the cursor is in
   * a paragraph it replaces
   */
  writeEdit(edit: AddinEdit, options: { typing: boolean }): Promise<'written' | 'skipped'>
  /** makes the comment ops it can; answers how many were made */
  applyCommentOps(ops: CommentOp[]): Promise<number>
  /** calls `onEdit` when a paragraph changes, is added or is deleted; answers how to stop */
  watchEdits(onEdit: () => void): Promise<() => void>
}

export type AddinCall = (input: WordAddinSyncInput) => Promise<WordAddinSyncResult>

export type LiveSyncState =
  | { k: 'starting' }
  /** `version`: the version this Word file is, as `find` answered it (LB-561); absent when it named none */
  | { k: 'live'; documentId: string; title?: string; version?: number }
  /** not a Clavia document, read only, or never saved: the loop has stopped for good */
  | { k: 'off'; why: string }
  /** the last poll failed; the loop tries again */
  | { k: 'trouble'; why: string }

export interface LiveSyncDeps {
  port: WordPort
  call: AddinCall
  /** Office.context.document.url */
  url: string
  visible?: () => boolean
  onState?: (state: LiveSyncState) => void
  now?: () => number
  setTimer?: (fn: () => void, ms: number) => unknown
  clearTimer?: (handle: unknown) => void
}

/**
 * The version `find` answered, when it is a stored version number (1 or more; the automation
 * declares an integer, digits as text are taken too); else none, and nothing is guessed.
 */
export function versionOf(found: { version?: unknown }): number | undefined {
  const v = typeof found.version === 'string' && /^\d+$/.test(found.version.trim()) ? Number(found.version.trim()) : found.version
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 1 ? v : undefined
}

/** How often the pane polls while it is shown. */
export const POLL_EVERY_MS = 2000
/** How long Word's typing has to settle before its file is sent. */
export const EDIT_SETTLE_MS = 1000
/** The wait before a busy apply is sent again, and how many times it is. */
export const BUSY_RETRY_MS = 1000
export const BUSY_TRIES = 10
/** Paragraph events this soon after the add-in's own write are its own. */
export const OWN_WRITE_QUIET_MS = 3000
/** A Word edit this recent means the person is typing: the paragraph their cursor is in waits. */
export const TYPING_QUIET_MS = 2000

export interface LiveSync {
  start(): Promise<void>
  /** the pane is shown again: poll now */
  wake(): void
  stop(): void
}

export function createLiveSync(deps: LiveSyncDeps): LiveSync {
  const { port, call } = deps
  const now = deps.now ?? (() => Date.now())
  const setTimer = deps.setTimer ?? ((fn: () => void, ms: number) => setTimeout(fn, ms))
  const clearTimer = deps.clearTimer ?? ((h: unknown) => clearTimeout(h as ReturnType<typeof setTimeout>))
  const visible = deps.visible ?? (() => typeof document === 'undefined' || document.visibilityState !== 'hidden')
  const report = (s: LiveSyncState) => deps.onState?.(s)

  let documentId = ''
  /** the version this Word file is (LB-561), from `find`; undefined when it named none */
  let version: number | undefined
  /** `version` on a call, only when there is one: a call without it keeps the automation's default */
  const ofVersion = (): { version?: number } => (version === undefined ? {} : { version })
  let stopped = false
  let running = false
  let fails = 0
  let pollTimer: unknown
  let settleTimer: unknown
  let unwatch: (() => void) | undefined
  /** when a Word edit came that is not sent yet; 0 when none */
  let editAt = 0
  /** Word's text and comments as last sent */
  let sentText: string | null = null
  let sentComments: string | null = null
  let writing = false
  let wroteAt = Number.NEGATIVE_INFINITY
  /** when the person last changed Word, as the paragraph events or the text check saw it */
  let typedAt = Number.NEGATIVE_INFINITY

  const wait = (ms: number) => new Promise<void>((resolve) => setTimer(resolve, ms))

  /** Sends Word's file (and its comments when asked), again while the page is busy with another sync. */
  async function apply(comments: boolean): Promise<void> {
    for (let tries = 0; tries < BUSY_TRIES && !stopped; tries++) {
      const at = now()
      const text = await port.readText()
      const read = comments ? await port.readComments() : null
      const fileB64 = await port.readFile()
      const res = await call(
        comments
          ? { op: 'apply', documentId, fileB64, comments: true, ...ofVersion() }
          : { op: 'apply', documentId, fileB64, ...ofVersion() },
      )
      if (res.busy === true) {
        await wait(BUSY_RETRY_MS)
        continue
      }
      if (res.ok !== true) throw new Error(res.error || 'Word’s file could not be sent to Clavia.')
      sentText = text
      if (editAt && editAt <= at) editAt = 0
      if (read) sentComments = commentsSignature(read)
      return
    }
    // still busy after every try: a failure, so the poll backs off and the pane says so
    if (!stopped) throw new Error('Clavia is still busy with this document; Word’s file will be sent again.')
  }

  /** Runs one piece of work unless another is in flight; answers whether it ran. */
  async function exclusive(task: () => Promise<void>): Promise<boolean> {
    if (running || stopped) return false
    running = true
    try {
      await task()
      fails = 0
      if (!stopped) report({ k: 'live', documentId, ...ofVersion() })
    } catch (failure) {
      fails++
      report({
        k: 'trouble',
        why: failure instanceof Error ? failure.message : String(failure),
      })
    } finally {
      running = false
    }
    return true
  }

  async function ownWrite<T>(work: () => Promise<T>): Promise<T> {
    writing = true
    try {
      return await work()
    } finally {
      writing = false
      wroteAt = now()
    }
  }

  async function poll(): Promise<void> {
    // Word → app first: nothing from the page is written over a Word edit not yet sent
    if (editAt || (await port.readText()) !== sentText) {
      if (!editAt) typedAt = now()
      await apply(false)
      return
    }

    // app → Word
    const ch = await call({ op: 'changes', documentId, ...ofVersion() })
    if (ch.readOnly === true) {
      halt('This document is out for signature or signed, so Word’s changes are not taken back.')
      return
    }
    if (ch.needApply === true) {
      await apply(false)
      return
    }
    if (ch.ok !== true) throw new Error(ch.error || 'The page’s changes could not be read.')
    const edits = readEdits(ch.edits)
    if (edits.length) {
      let wrote = 0
      await ownWrite(async () => {
        const typing = now() - typedAt < TYPING_QUIET_MS
        for (const edit of edits) if ((await port.writeEdit(edit, { typing })) === 'written') wrote++
      })
      if (wrote) await apply(false)
    }

    // comments
    const word = await port.readComments()
    if (!word) return
    if (commentsSignature(word) !== sentComments) {
      await apply(true)
      return
    }
    const res = await call({ op: 'comments', documentId, word, ...ofVersion() })
    if (res.ok !== true) throw new Error(res.error || 'The comments could not be read.')
    const ops = readCommentOps(res.ops)
    if (!ops.length) return
    const made = await ownWrite(() => port.applyCommentOps(ops))
    if (made) await apply(true)
  }

  function schedule(ms: number) {
    clearTimer(pollTimer)
    if (!stopped) pollTimer = setTimer(() => void tick(), ms)
  }

  async function tick() {
    if (stopped) return
    if (visible()) await exclusive(poll)
    schedule(fails ? pollDelay(POLL_EVERY_MS, fails) : POLL_EVERY_MS)
  }

  async function settle() {
    if (stopped || !editAt) return
    // a hidden pane, or a call in flight: the next poll sends it
    if (!visible() || running) return
    await exclusive(() => apply(false))
  }

  function onEdit() {
    if (stopped || writing || now() - wroteAt < OWN_WRITE_QUIET_MS) return
    typedAt = now()
    if (!editAt) editAt = now()
    clearTimer(settleTimer)
    settleTimer = setTimer(() => void settle(), EDIT_SETTLE_MS)
  }

  function halt(why: string) {
    stopped = true
    clearTimer(pollTimer)
    clearTimer(settleTimer)
    unwatch?.()
    unwatch = undefined
    report({ k: 'off', why })
  }

  async function find(): Promise<boolean> {
    if (!deps.url) {
      halt('This document is not saved anywhere Clavia knows.')
      return false
    }
    const found = await call({ op: 'find', url: deps.url })
    if (stopped) return false
    if (found.ok !== true || !found.documentId) {
      halt(found.error || 'This Word file is not a Clavia document.')
      return false
    }
    if (found.readOnly === true) {
      halt('This document is out for signature or signed, so Word’s changes are not taken back.')
      return false
    }
    documentId = found.documentId
    version = versionOf(found)
    return true
  }

  async function start(): Promise<void> {
    report({ k: 'starting' })
    let ok = false
    try {
      ok = await find()
    } catch (failure) {
      // signed out or offline: try again later, as a poll would
      fails++
      report({
        k: 'trouble',
        why: failure instanceof Error ? failure.message : String(failure),
      })
      if (!stopped) pollTimer = setTimer(() => void start(), pollDelay(POLL_EVERY_MS, fails))
      return
    }
    if (!ok) return
    unwatch = await port.watchEdits(onEdit).catch(() => undefined)
    if (stopped) {
      unwatch?.()
      return
    }
    await exclusive(() => apply(false))
    schedule(POLL_EVERY_MS)
  }

  return {
    start,
    wake() {
      if (stopped || !documentId) return
      schedule(0)
    },
    stop() {
      if (stopped) return
      stopped = true
      clearTimer(pollTimer)
      clearTimer(settleTimer)
      unwatch?.()
      unwatch = undefined
    },
  }
}
