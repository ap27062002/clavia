// WHICH WORD FILE THE DOCUMENT PANE SHOWS for a version (view only, docx-preview).
//
// The pane shows a .docx, never text taken out of one. A version's words can live in two places: its
// stored file (what was uploaded, or the comparison Compare saved), and the live doc behind the
// document (`artifactId`), which takes Word's synced edits, Clavia's applied edits and anything typed
// before this change. Opening a version NEVER makes a file: it shows the stored file, and when the
// live doc has words that file lacks, the Word file with them is made (`Legal Document | Word
// Comments` op write, the file Download gives) for the person viewing, with no click (LB-506).
//
//   - a saved comparison: its stored .docx, the redline in it as w:ins/w:del; an old comparison
//     with no .docx has no Word file and is drawn from its marks. A comparison whose differences are
//     tracked changes in its own doc (`docMarks`, Compare since LB-492 B1) shows the Word file made
//     from that doc, the one Open in Word and Download give: its stored file is paired paragraph by
//     paragraph from the redline rows and can differ (LB-837). The pane waits for that file rather
//     than show the stored one first; the stored file shows only when the make fails (with a line)
//     or the doc's revision cannot be read (with none), as Download falls back to it (`comparisonView`)
//   - an older version as uploaded: its stored file
//   - "v<n> with edits": the stored file, saying the edits made in it are not shown; Show with edits
//     makes the Word file from the snapshot kept when the next version came (LB-459)
//   - the newest version, or any version with a live doc of its own (LB-561): its stored file while
//     the live doc is still at the revision the version was stored at. Once the live doc moves on
//     (Word's sync, Clavia's applied edits), the Word file with the latest words is made and swapped
//     in ON ITS OWN, a few seconds after the edits settle (LB-506, Apoorva Ankit 2026-11-14: "show as
//     soon as changes are done"); the file on show stays meanwhile, with a quiet Updating line. When
//     the revision cannot be read, a line says the edits may not be shown, with its button
//   - no stored .docx and no live doc: nothing to draw as Word; the pane shows the stored text
import { useCallback, useEffect, useRef, useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import { isRedlineVersion } from '@/clavia/intake/CompareDialog'
import type { LiveVersion } from '@/clavia/intake/requestDocuments'
import type { DocVersion } from '@/clavia/data/intake'
import { onWrite } from '@/documentHost/web/written'
import { failureMessage, useDocApi, useWordFile } from '@/data'

export const isDocxFile = (v: Pick<LiveVersion, 'file' | 'url'>) => !!v.url && /\.docx$/i.test(v.file ?? '')

export type DocxChoice =
  /** the stored file, as it is: nothing newer exists */
  | { k: 'file'; url: string }
  /**
   * the newest version: its stored file (if any), checked against the live doc's revision. With
   * `fromDoc`, a comparison whose Word file is made from its doc (LB-837): the made file is shown,
   * and `url` (its stored file) only when that cannot be made or its doc cannot be read
   */
  | { k: 'live'; url: string | undefined; revision: number | undefined; position: number; fromDoc?: true }
  /** a version's words as kept when the next version came: its stored file (if any) lacks them */
  | { k: 'snapshot'; url: string | undefined; position: number }
  /** no Word file to draw */
  | { k: 'none' }

/**
 * The live doc a version's words are checked against: since LB-561 a version may have its own
 * editable doc (`versions[n].artifactId`), which Word's sync edits; the newest falls back to the
 * document's (`artifactId`), as the newest version stored before LB-561 does. An older version
 * stored before then has none, and shows its stored file.
 */
export function liveDocOf({ doc, ver, latest }: { doc: Pick<IntakeDocument, 'artifactId'>; ver: Pick<LiveVersion, 'artifactId'>; latest: boolean }): string | undefined {
  return ver.artifactId || (latest ? doc.artifactId || undefined : undefined)
}

/**
 * LB-837: a comparison whose differences are tracked changes in its own doc (`docMarks`, written by
 * Compare since LB-492 B1). Open in Word and Download make its Word file from that doc (Legal
 * Document | Word Comments op write), so the pane does too. False without the doc to make it from.
 */
export function madeFromItsDoc({ doc, ver, latest }: { doc: Pick<IntakeDocument, 'artifactId'>; ver: DocVersion; latest: boolean }): boolean {
  return isRedlineVersion(ver) && ver.docMarks === true && !!liveDocOf({ doc, ver, latest })
}

export function docxChoice({
  doc,
  ver,
  latest,
  withEdits,
}: {
  doc: Pick<IntakeDocument, 'artifactId'>
  ver: LiveVersion
  latest: boolean
  /** "v<n> with edits" is on show (LB-459) */
  withEdits: boolean
}): DocxChoice {
  const position = ver.position ?? ver.n ?? 1
  const file = isDocxFile(ver) ? ver.url : undefined
  // LB-837: made from its doc, as Open in Word and Download make it; its stored file is the fallback only
  if (madeFromItsDoc({ doc, ver, latest })) return { k: 'live', url: file, revision: ver.revision, position, fromDoc: true }
  if (isRedlineVersion(ver)) return file ? { k: 'file', url: file } : { k: 'none' }
  if (withEdits && doc.artifactId) return { k: 'snapshot', url: file, position }
  // a version with a doc of its own (LB-561), older ones too: checked against that doc
  if (!latest && ver.artifactId) return { k: 'live', url: file, revision: ver.revision, position }
  if (!latest) {
    if (file) return { k: 'file', url: file }
    return doc.artifactId && ver.hasText ? { k: 'snapshot', url: undefined, position } : { k: 'none' }
  }
  if (!doc.artifactId) return file ? { k: 'file', url: file } : { k: 'none' }
  return { k: 'live', url: file, revision: ver.revision, position }
}

/**
 * Whether the stored file lacks words the app has: `unknown` when the live doc's revision (or the
 * version's) cannot be read. `liveRevision` is the live doc's revision now.
 */
export function isBehind(choice: DocxChoice, liveRevision: number | null): boolean | 'unknown' {
  if (choice.k === 'file' || choice.k === 'none') return false
  // LB-837: a comparison made from its doc always wants the made file; with its doc unread, its stored file stands, with no line
  if (choice.k === 'live' && choice.fromDoc) return liveRevision !== null
  if (choice.k === 'snapshot' || !choice.url) return true
  if (liveRevision === null || choice.revision === undefined) return 'unknown'
  return liveRevision !== choice.revision
}

/** The line above a stored file that lacks words, and its button; null when it lacks none. */
export function behindLine(choice: DocxChoice, behind: boolean | 'unknown', label: string): { line: string; action: string } | null {
  if (!behind) return null
  if (choice.k === 'snapshot') {
    return choice.url
      ? { line: `This shows ${label} as uploaded. The edits made in it before the next version aren’t shown.`, action: 'Show with edits' }
      : { line: `${label} has no Word file of its own. Its words are kept in the app.`, action: 'Show with edits' }
  }
  if (choice.k !== 'live') return null
  if (!choice.url) return { line: `${label} has no Word file of its own. Its words are kept in the app.`, action: 'Show with latest edits' }
  return {
    line: `This shows the file as uploaded. Edits made since ${label} was uploaded ${behind === 'unknown' ? 'may not be' : 'aren’t'} shown.`,
    action: 'Show with latest edits',
  }
}

/** The key a made file is kept under: the person (it carries only the threads they may read), the document, the version and the words. */
export function madeKey(k: { userId: string | undefined; documentId: string; position: number; revision: number | 'snap' | null }): string | null {
  if (!k.userId || k.revision === null) return null
  return `${k.userId}:${k.documentId}:${k.position}:${k.revision}`
}

/**
 * Whether a made file lacks edits the live doc has since: only when the revision it was made from
 * and the live doc's are both known and differ. A file made while the revision could not be read,
 * or from a snapshot (which never moves), is not called behind.
 */
export function madeIsBehind(madeRevision: number | 'snap' | null, liveRevision: number | null): boolean {
  return typeof madeRevision === 'number' && liveRevision !== null && madeRevision !== liveRevision
}

/** A failed make, said by what is on show: the stored file, a Word file made earlier, or nothing. The reason is a sentence of its own. */
export function failedLine(why: string, shown: 'stored' | 'made' | 'none'): string {
  const t = why.trim().replace(/\.+$/, '')
  const reason = t ? ` ${t[0].toUpperCase()}${t.slice(1)}.` : ''
  if (shown === 'made') return `The newest edits are not shown.${reason} This is the Word file made earlier.`
  if (shown === 'none') return `The edits could not be shown.${reason} There is no Word file to show.`
  return `The edits are not shown.${reason} This is the file as uploaded.`
}

/** How long the pane waits for a Word file being made before it shows the version's words meanwhile. */
export const WORD_WAIT_MS = 15_000

/** The line over the version's words while its Word file is still being made, after WORD_WAIT_MS. */
export const WHILE_MADE_LINE = 'Showing the words while the Word file is made…'

/**
 * What the pane draws under its line: the Word file; a wait ("Opening the document…") while the live
 * doc is read or a Word file is being made for it; the version's stored text (read only) only when no
 * Word file is coming (none can be made, or the make failed). A version with no Word file of its own
 * used to show its plain words first and the made file seconds later: the words then the styled page.
 * A make slower than WORD_WAIT_MS (`slow`) shows the words meanwhile, under WHILE_MADE_LINE.
 */
export function paneBody(view: Pick<VersionDocx, 'url' | 'checking' | 'updating' | 'building' | 'buildError'>, slow = false): 'file' | 'text' | 'wait' | 'text-while-made' {
  if (view.url) return 'file'
  if (view.checking) return 'wait'
  if ((view.updating || view.building) && !view.buildError) return slow ? 'text-while-made' : 'wait'
  return 'text'
}

/**
 * Calls `onSlow` once WORD_WAIT_MS has passed (the Word file is slow to make). Returns cancel: the
 * file came, the make failed, or the pane closed first.
 */
export function slowAfter(onSlow: () => void, ms = WORD_WAIT_MS): () => void {
  const t = setTimeout(onSlow, ms)
  return () => clearTimeout(t)
}

/**
 * Whether the version's words show under WHILE_MADE_LINE: once the make was slow (`slow`), from then
 * until the made file is drawn and shown (`drawn` is the file last shown). The file loads out of sight
 * meanwhile, so the words go straight to the page, with no "Opening the document…" between.
 */
export function wordsWhileMade({ body, slow, url, drawn }: { body: ReturnType<typeof paneBody>; slow: boolean; url: string | undefined; drawn: string | null }): boolean {
  if (!slow) return false
  if (body === 'text-while-made') return true
  return body === 'file' && !!url && drawn !== url
}

/** The wait before the first Word file is made for a version with nothing on show: a glance at a version (switching past it) makes none. */
export const FIRST_SETTLE_MS = 500

/**
 * The wait before the up-to-date Word file is made (LB-506): FIRST_SETTLE_MS while nothing is on
 * show, so a version with no Word file of its own opens on its made file soon; otherwise the usual
 * settle, longer while the version is open in Word. The follower asks it with its own state, so the
 * make after its first waits the usual settle even before the pane has drawn the first file.
 */
export function settleFor({ wordLive, onShow }: { wordLive: boolean; onShow: boolean }): number {
  if (!onShow) return FIRST_SETTLE_MS
  return wordLive ? FOLLOW_SETTLE_WORD_MS : FOLLOW_SETTLE_MS
}

/**
 * Made files and makes in flight, by `madeKey`: one make per person and per words in this tab,
 * shared by every pane on show (the request page and the panel beside a chat). A failure is never kept.
 */
const made = new Map<string, string>()
const making = new Map<string, Promise<MadeCopy>>()

// Every make stores a new file (`/api/file/asset/download/<id>`, a lasting address read with the
// session's cookie, as a stored version's file is), so a made file is also kept in sessionStorage:
// a reload in this tab uses it again instead of making another. A store that throws keeps nothing.
const MADE_PREFIX = 'lb.madeDocx:'
export const madeStorageKey = (key: string) => MADE_PREFIX + key
function session(): Storage | null {
  try {
    return typeof sessionStorage === 'undefined' ? null : sessionStorage
  } catch {
    return null
  }
}
function keptFile(key: string): string | undefined {
  const mem = made.get(key)
  if (mem) return mem
  try {
    const url = session()?.getItem(madeStorageKey(key))
    if (url) made.set(key, url)
    return url || undefined
  } catch {
    return undefined
  }
}
function keepFile(key: string, url: string) {
  made.set(key, url)
  try {
    session()?.setItem(madeStorageKey(key), url)
  } catch {
    // not kept past this tab's memory
  }
}

/** A made file that can no longer be fetched or drawn: forgotten, so the next ask makes it again. */
export function forgetMade(url: string) {
  for (const [k, u] of made) if (u === url) made.delete(k)
  try {
    const s = session()
    if (!s) return
    const gone: string[] = []
    for (let i = 0; i < s.length; i++) {
      const k = s.key(i)
      if (k?.startsWith(MADE_PREFIX) && s.getItem(k) === url) gone.push(k)
    }
    gone.forEach((k) => s.removeItem(k))
  } catch {
    // nothing kept to forget
  }
}

export type MadeCopy = { url: string } | { error: string }

/** Makes the Word file for `key` once: a second ask, during the make or after it, gets the same file. */
export function makeOnce(key: string | null, make: () => Promise<MadeCopy>): Promise<MadeCopy> {
  if (!key) return make()
  const kept = keptFile(key)
  if (kept) return Promise.resolve({ url: kept })
  const running = making.get(key)
  if (running) return running
  const p = make()
    .then((r) => {
      if ('url' in r) keepFile(key, r.url)
      return r
    })
    .finally(() => making.delete(key))
  making.set(key, p)
  return p
}

const NOT_MADE = 'the Word file could not be made'

// ── following the live doc (LB-506) ──
//
// Word's edits reach the live doc through the Editor Sync (about every 30 s); Clavia's applied
// edits at once. The pane asks the live doc's revision every FOLLOW_POLL_MS while it is in view
// (a `?sinceRev=` read: only what changed, so an unchanged doc answers a few bytes), and at once when
// the tab is shown or focused again, or this page writes to it. When the revision has moved past the
// file on show, the Word file is made FOLLOW_SETTLE_MS after the last move, one make at a time.

/** How often a pane on show asks the live doc's revision: 5 light reads a minute. */
export const FOLLOW_POLL_MS = 12_000
/** The wait after the live doc's last move before the Word file is made, so a burst of edits makes one file. */
export const FOLLOW_SETTLE_MS = 4_000
/** The same wait while the version is open in Word: its autosaves move the revision every ~30 s, so wait for a quiet. */
export const FOLLOW_SETTLE_WORD_MS = 10_000
/** The longest wait between reads after failures (the wait doubles from FOLLOW_POLL_MS). */
export const FOLLOW_POLL_MAX_MS = 120_000
/** Reads asked this close together (a tab shown and focused at once) are one read. */
const COALESCE_MS = 1_000

/** The wait before the next read, after `failures` failed reads in a row (a refusal, a 429, no network). */
export const nextPollDelay = (failures: number) => Math.min(FOLLOW_POLL_MAX_MS, FOLLOW_POLL_MS * 2 ** Math.max(0, Math.min(failures, 8)))

/** The light read of the live doc's revision: only what changed since `known`, or the outline when none is known. */
export const revisionPath = (artifactId: string, known: number | null) =>
  known === null ? `/api/doc/${artifactId}/outline` : `/api/doc/${artifactId}?sinceRev=${known}`

/** The revision in an outline or a `?sinceRev=` answer, or null. */
export function readRevision(body: unknown): number | null {
  const r = body && typeof body === 'object' ? (body as { revision?: unknown }).revision : undefined
  return typeof r === 'number' ? r : null
}

/** What the page tells the poll: whether it is in view, and when it is shown or focused again. */
export interface PageSignals {
  visible: () => boolean
  on: (event: 'visibilitychange' | 'focus', fn: () => void) => () => void
}

/** The browser's own signals; a page with no document (a test, the server) is always in view and never told. */
export function browserPage(): PageSignals {
  return {
    visible: () => typeof document === 'undefined' || document.visibilityState !== 'hidden',
    on: (event, fn) => {
      const target: EventTarget | undefined = event === 'focus' ? (typeof window === 'undefined' ? undefined : window) : typeof document === 'undefined' ? undefined : document
      if (!target) return () => {}
      target.addEventListener(event, fn)
      return () => target.removeEventListener(event, fn)
    },
  }
}

/**
 * Calls `read` every `everyMs` while the page is in view, and at once when it is shown or focused
 * again (the two together are one read). `read` answers whether it worked: after failures the wait
 * doubles up to FOLLOW_POLL_MAX_MS, and a good read brings it back to `everyMs`. Returns stop.
 */
export function pollWhileVisible({ read, everyMs, page }: { read: () => Promise<boolean>; everyMs: number; page: PageSignals }): () => void {
  let stopped = false
  let failures = 0
  let running = false
  let lastAt = -Infinity
  let timer: ReturnType<typeof setTimeout> | null = null
  const delay = () => Math.min(FOLLOW_POLL_MAX_MS, everyMs * 2 ** Math.min(failures, 8))
  const schedule = () => {
    if (timer) clearTimeout(timer)
    timer = stopped ? null : setTimeout(tick, delay())
  }
  const run = () => {
    running = true
    lastAt = Date.now()
    void read()
      .then(
        (ok) => ok,
        () => false,
      )
      .then((ok) => {
        running = false
        failures = ok ? 0 : failures + 1
        schedule()
      })
  }
  function tick() {
    timer = null
    if (stopped) return
    if (page.visible() && !running) run()
    else schedule()
  }
  const now = () => {
    if (stopped || running || !page.visible() || Date.now() - lastAt < COALESCE_MS) return
    run()
  }
  schedule()
  const offShown = page.on('visibilitychange', now)
  const offFocus = page.on('focus', now)
  return () => {
    stopped = true
    if (timer) clearTimeout(timer)
    offShown()
    offFocus()
  }
}

export interface FollowState {
  /** the up-to-date Word file is being made */
  building: boolean
  /** the last good made file, and the revision it was made from */
  made: { url: string; revision: number } | null
  /** the last make failed, for this revision; the file on show is kept */
  failed: { revision: number; why: string } | null
}

/**
 * Makes the up-to-date Word file on its own when the live doc moves past the file on show: after
 * `settleMs` with no newer revision, never two at once, once per revision (a failed revision waits
 * for Try again, `retry`, or a newer revision). Plain timers, no React, so it is tested with fake timers.
 */
export class LiveFollower {
  private state: FollowState = { building: false, made: null, failed: null }
  private target: number | null = null
  private timer: ReturnType<typeof setTimeout> | null = null
  private stopped = false
  private readonly settleMs: (s: FollowState) => number
  private readonly make: (revision: number) => Promise<MadeCopy>
  private readonly onChange: (s: FollowState) => void

  constructor({ make, onChange, settleMs = FOLLOW_SETTLE_MS }: { make: (revision: number) => Promise<MadeCopy>; onChange: (s: FollowState) => void; settleMs?: number | ((s: FollowState) => number) }) {
    this.make = make
    this.onChange = onChange
    this.settleMs = typeof settleMs === 'number' ? () => settleMs : settleMs
  }

  /** The live doc is at `revision`; `lacks` is true when the stored file lacks its words (`wordCopyFrom` is `latest`). */
  saw(revision: number | null, lacks: boolean) {
    if (this.stopped) return
    if (revision === null || !lacks) {
      this.target = null
      this.clear()
      return
    }
    if (revision === this.target && (this.timer || this.state.building)) return
    this.target = revision
    if (this.state.made?.revision === revision || this.state.failed?.revision === revision) return this.clear()
    this.clear()
    if (!this.state.building) this.timer = setTimeout(() => this.fire(), this.settleMs(this.state))
  }

  /** Try again: makes the file for the latest revision seen, now. */
  retry() {
    if (this.stopped || this.state.building) return
    const revision = this.target ?? this.state.failed?.revision ?? null
    if (revision === null) return
    this.clear()
    this.run(revision)
  }

  stop() {
    this.stopped = true
    this.clear()
  }

  private clear() {
    if (this.timer) clearTimeout(this.timer)
    this.timer = null
  }

  private fire() {
    this.timer = null
    if (this.target !== null && !this.state.building) this.run(this.target)
  }

  private set(next: Partial<FollowState>) {
    this.state = { ...this.state, ...next }
    if (!this.stopped) this.onChange(this.state)
  }

  private run(revision: number) {
    this.set({ building: true, failed: null })
    void this.make(revision)
      .then(
        (r) => r,
        (failure: unknown): MadeCopy => ({ error: failureMessage(failure, NOT_MADE) }),
      )
      .then((r) => {
        if (this.stopped) return
        if ('url' in r) this.set({ building: false, made: { url: r.url, revision }, failed: null })
        else this.set({ building: false, failed: { revision, why: r.error } })
        // a newer revision came while it was made: made after the settle, once
        const next = this.target
        if (next !== null && next !== revision) {
          this.target = null
          this.saw(next, true)
        }
      })
  }
}

/** The quiet line while the up-to-date file is made; the file on show stays under it. */
export const UPDATING_LINE = 'Updating to the latest edits…'

/** The same line for a comparison made from its doc (LB-837), which speaks of no "latest edits". */
export const COMPARISON_UPDATING_LINE = 'Updating the comparison…'

/** A comparison whose Word file could not be made from its doc (LB-837): the reason, and what is on show instead. */
export function comparisonFailedLine(why: string, shown: 'stored' | 'made' | 'none'): string {
  const t = why.trim().replace(/\.+$/, '')
  const reason = t ? `: ${t}.` : '.'
  if (shown === 'made') return `The comparison couldn’t be updated${reason} This is the comparison as made earlier.`
  if (shown === 'stored') return `The comparison couldn’t be made as Word shows it${reason} This is the comparison as saved, which may differ from Word.`
  return `The comparison couldn’t be made as Word shows it${reason}`
}

/**
 * What the pane shows for a comparison made from its doc (LB-837): nothing (it waits) while its doc's
 * revision is read and while the first file is made, so the stored redline never shows first; then
 * the made file. Its stored file only when the make failed (with a line and Try again) or the doc's
 * revision cannot be read (with no line: the stored file is a true comparison, only made differently).
 * A newer revision (Word's edits to the comparison) keeps the made file on show under
 * COMPARISON_UPDATING_LINE.
 */
export function comparisonView(s: {
  stored: string | undefined
  checking: boolean
  liveRevision: number | null
  made: { url: string; revision: number } | null
  failed: { revision: number; why: string } | null
}): Pick<VersionDocx, 'url' | 'from' | 'behind' | 'updating' | 'buildError' | 'updatingLine'> {
  const base = { behind: null, updatingLine: COMPARISON_UPDATING_LINE }
  if (s.checking) return { ...base, url: undefined, from: 'file', updating: false }
  if (s.liveRevision === null) return s.made ? { ...base, url: s.made.url, from: 'export', updating: false } : { ...base, url: s.stored, from: 'file', updating: false }
  const failedNow = s.failed && s.failed.revision === s.liveRevision ? s.failed : null
  if (s.made) {
    return {
      ...base,
      url: s.made.url,
      from: 'export',
      updating: s.made.revision !== s.liveRevision && !failedNow,
      buildError: failedNow ? comparisonFailedLine(failedNow.why, 'made') : undefined,
    }
  }
  if (failedNow) return { ...base, url: s.stored, from: 'file', updating: false, buildError: comparisonFailedLine(failedNow.why, s.stored ? 'stored' : 'none') }
  // being made: the pane waits on "Opening the document…"
  return { ...base, url: undefined, from: 'file', updating: true }
}

/** A failed make: the reason, and the file on show is kept (with Try again beside it). */
export function latestFailedLine(why: string): string {
  const t = why.trim().replace(/\.+$/, '')
  return t ? `The latest edits couldn’t be shown: ${t}.` : 'The latest edits couldn’t be shown.'
}

/**
 * Which Word copy the pane shows: the stored upload (`stored`, with its own headers, footers and
 * fonts) while the live doc has not moved, or cannot be read; the latest copy (`latest`) only once
 * it has. Today the latest copy is rebuilt from the live doc's words (export.md), which loses the
 * upload's headers, footers and fonts, so it is used only when it carries words the upload lacks.
 */
export function wordCopyFrom(choice: DocxChoice, liveRevision: number | null): 'stored' | 'latest' {
  if (choice.k !== 'live') return 'stored'
  return isBehind(choice, liveRevision) === true ? 'latest' : 'stored'
}

/** What a source of the latest Word copy is given. */
export interface WordCopyInput {
  documentId: string
  /** the version's position */
  position: number
  /** the live doc the words are in */
  artifactId: string | undefined
  /** the live doc's revision the copy must carry; null when it could not be read (a click) */
  revision: number | null
}

/** Where the latest Word copy comes from. */
export type WordCopySource = (input: WordCopyInput) => Promise<MadeCopy>

/**
 * THE SEAM for the latest Word copy. Today: made from the live doc's words by `Legal Document |
 * Word Comments` op write (the file Download gives; the person's own threads in it; the upload's
 * headers, footers and fonts are lost). A future source, Word's own copy read from SharePoint (which
 * keeps the layout), plugs in here and nothing else changes.
 */
export function useWordCopySource(): WordCopySource {
  const { writeWordFile } = useWordFile()
  return useCallback(
    async ({ documentId, position }: WordCopyInput): Promise<MadeCopy> => {
      const r = await writeWordFile({ documentId, version: position })
      if (r.ok && r.url) return { url: r.url }
      return { error: r.ok && r.skipped ? 'there is nothing to make it from' : r.error || NOT_MADE }
    },
    [writeWordFile],
  )
}

export interface VersionDocx {
  /** the file to draw now, or none */
  url?: string
  from: 'file' | 'export'
  /** what the file on show lacks, and the button that makes one with it; null when it lacks nothing or it is being made on its own */
  behind: { line: string; action: string } | null
  /** makes the Word file with the edits: a click on the line's button, or Try again */
  build: () => void
  building: boolean
  /** the up-to-date file is on its way (LB-506): the file on show stays, under a quiet line */
  updating: boolean
  /** the make failed: the edits are NOT on show, said by what is on show */
  buildError?: string
  /** the live doc's revision is being read */
  checking: boolean
  /** the line said over the file on show while `updating`; UPDATING_LINE when not given */
  updatingLine?: string
}

/**
 * The file the pane draws for `choice`, and what it lacks. The live doc's revision is read when the
 * version opens, when the documents are read again (`again`: Word's sync, a new version), when this
 * page writes to the live doc (`onWrite`), every FOLLOW_POLL_MS while the pane is in view, and when
 * the tab is shown or focused again. When it has moved past the file on show, the Word file with the
 * latest words is made and swapped in on its own (LB-506). A snapshot ("v<n> with edits") and a
 * revision that cannot be read are made on the click only, as before.
 */
export function useVersionDocx(
  choice: DocxChoice,
  {
    documentId,
    artifactId,
    userId,
    label,
    again,
    wordLive = false,
  }: {
    documentId: string
    artifactId: string | undefined
    userId: string | undefined
    label: string
    again: unknown
    /** the version is open in Word now: its autosaves move the revision, so the file waits FOLLOW_SETTLE_WORD_MS */
    wordLive?: boolean
  },
): VersionDocx {
  const { callDoc } = useDocApi()
  const source = useWordCopySource()
  const key = JSON.stringify(choice)
  const follows = choice.k === 'live' && !!artifactId
  const [rev, setRev] = useState<{ key: string; revision: number | null } | null>(null)
  const [wrote, setWrote] = useState(0)
  const [built, setBuilt] = useState<{ key: string; url: string; revision: number | 'snap' | null } | null>(null)
  const [building, setBuilding] = useState(false)
  const [buildError, setBuildError] = useState<{ key: string; why: string } | null>(null)
  const [follow, setFollow] = useState<{ key: string; s: FollowState } | null>(null)
  const known = useRef<{ key: string; revision: number } | null>(null)

  // reads the live doc's revision (only what changed since the one known); answers whether it worked
  const readNow = useRef<() => Promise<boolean>>(async () => true)
  readNow.current = async () => {
    if (!follows || !artifactId) return true
    const at = key
    const since = known.current?.key === at ? known.current.revision : null
    let revision: number | null = null
    try {
      revision = readRevision(await callDoc({ method: 'GET', path: revisionPath(artifactId, since) }))
    } catch {
      // not read: a revision read before stands; with none, the line says the edits "may not be" shown
    }
    const ok = revision !== null
    if (revision === null && since !== null) revision = since
    if (revision !== null) known.current = { key: at, revision }
    setRev((was) => (was?.key === at && was.revision === revision ? was : { key: at, revision }))
    return ok
  }

  // this page wrote to the live doc (a Clavia Apply, an undo): read its revision again
  useEffect(() => (artifactId ? onWrite(artifactId, () => setWrote((n) => n + 1)) : undefined), [artifactId])
  // on open, when the documents are read again, and after this page wrote
  useEffect(() => {
    void readNow.current()
  }, [key, artifactId, again, wrote])
  // while the pane is in view, every FOLLOW_POLL_MS (backing off after failures) and when the tab comes back (LB-506)
  useEffect(() => (follows ? pollWhileVisible({ read: () => readNow.current(), everyMs: FOLLOW_POLL_MS, page: browserPage() }) : undefined), [follows, key])

  const liveRevision = rev?.key === key ? rev.revision : null
  const checking = follows && rev?.key !== key
  const wordsNow: number | 'snap' | null = choice.k === 'snapshot' ? 'snap' : liveRevision
  const position = choice.k === 'live' || choice.k === 'snapshot' ? choice.position : 1
  const lacks = follows && wordCopyFrom(choice, liveRevision) === 'latest'

  // the follower, one per version on show: makes the up-to-date file on its own
  const follower = useRef<LiveFollower | null>(null)
  // what decides the settle: the version open in Word, a stored file on show, and the follower's own made file
  const stored = choice.k === 'file' ? choice.url : choice.k === 'live' || choice.k === 'snapshot' ? choice.url : undefined
  // LB-837: a comparison made from its doc shows nothing until its first file is made, so that one is made soon
  const fromDoc = choice.k === 'live' && !!choice.fromDoc
  const settle = useRef({ wordLive, stored: !!stored && !fromDoc })
  settle.current = { wordLive, stored: !!stored && !fromDoc }
  const seen = useRef({ liveRevision, lacks })
  seen.current = { liveRevision, lacks }
  useEffect(() => {
    if (!follows) return
    const f = new LiveFollower({
      make: (revision) => makeOnce(madeKey({ userId, documentId, position, revision }), () => source({ documentId, position, artifactId, revision })),
      onChange: (s) => setFollow({ key, s }),
      settleMs: (s) => settleFor({ wordLive: settle.current.wordLive, onShow: settle.current.stored || !!s.made }),
    })
    follower.current = f
    // a follower made again (another person signed in, another doc) starts from the revision known now
    f.saw(seen.current.liveRevision, seen.current.lacks)
    return () => {
      f.stop()
      if (follower.current === f) follower.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, follows, userId, documentId, artifactId])
  useEffect(() => {
    follower.current?.saw(liveRevision, lacks)
  }, [liveRevision, lacks, key])

  // the click: "v<n> with edits", or a live doc whose revision cannot be read
  const build = useCallback(() => {
    if (follows && liveRevision !== null) return follower.current?.retry()
    if (building || (choice.k !== 'live' && choice.k !== 'snapshot')) return
    setBuilding(true)
    setBuildError(null)
    void makeOnce(madeKey({ userId, documentId, position, revision: wordsNow }), () => source({ documentId, position, artifactId, revision: null }))
      .then(
        (r) => ('url' in r ? setBuilt({ key, url: r.url, revision: wordsNow }) : setBuildError({ key, why: r.error })),
        (failure: unknown) => setBuildError({ key, why: failureMessage(failure, NOT_MADE) }),
      )
      .finally(() => setBuilding(false))
  }, [artifactId, building, choice.k, documentId, follows, key, liveRevision, position, source, userId, wordsNow])

  const auto = follow?.key === key ? follow.s : null
  const mine = built?.key === key ? built : null

  if (fromDoc) {
    return {
      ...comparisonView({ stored, checking, liveRevision, made: auto?.made ?? null, failed: auto?.failed ?? null }),
      build,
      building: !!auto?.building,
      checking,
    }
  }

  if (follows && liveRevision !== null) {
    // LB-506: the stored upload while nothing moved; the latest made file once the live doc moved
    const madeFile = lacks ? (auto?.made ?? (mine?.revision !== null && mine ? { url: mine.url, revision: mine.revision as number } : null)) : null
    const failedNow = auto?.failed && auto.failed.revision === liveRevision ? auto.failed : null
    const current = madeFile?.revision === liveRevision
    return {
      url: madeFile?.url ?? stored,
      from: madeFile ? 'export' : 'file',
      behind: null,
      build,
      building: !!auto?.building,
      updating: lacks && !current && !failedNow,
      buildError: failedNow ? latestFailedLine(failedNow.why) : undefined,
      checking,
    }
  }

  const failed = buildError?.key === key ? buildError.why : undefined
  if (mine) {
    return { url: mine.url, from: 'export', behind: null, build, building, updating: false, buildError: failed && failedLine(failed, 'made'), checking }
  }
  return {
    url: stored,
    from: 'file',
    behind: checking ? null : behindLine(choice, isBehind(choice, liveRevision), label),
    build,
    building,
    updating: false,
    buildError: failed && failedLine(failed, stored ? 'stored' : 'none'),
    checking,
  }
}
