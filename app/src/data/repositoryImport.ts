// Adding files to the Repository (feat.repository-add): `Legal Repository | Import`
// (6af6f0e9f3a78544d06d173a), through data source e_6af78154bba6107ebbf1bd8f. The behaviour is
// the book's (legal-repository-import, add-from-device, check, retry; decided in
// dec.2026-11-15.upload-in-the-corner-with-upload-details); the fields are the backend's
// (Atlas LB-864).
//
// One callable, five ops:
//   add-files  {op, files: [LegalFile…], source, batch?}
//                                                 → {batch, imports, count}
//              (a later part of the same choice passes the batch the first part answered;
//               refused while another upload of the person's is processing)
//   status     {op, batch}                        → {lines, total, added, retrying, done, title,
//                                                    result, stepNo, stepLabel, progress,
//                                                    canCancel, summary, detailsSubtitle,
//                                                    retryAll, sources}
//   cancel     {op, batch}                        → {message}: nothing of the batch is kept
//   retry      {op, batch, files, mode?}          → {batch}: one file or a reason stays in the
//              batch; mode "all" (Retry all) answers a new batch
//   ack        {op, batch}                        → ok (the finished card was closed)
//
// The answer is `{ok, error, …}` as every Repository callable's is: anything but `ok === true`
// is a refusal (repository.ts `refusalOf`). Everything below the calls is pure, so the card's
// rules are asserted in ./repositoryImport.test.ts.
import { useMemo } from 'react'
import { useQueryClient, type Query } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'

import type { CallableBinding } from './callable'
import { failureMessage } from './callable'
import { LEGAL_REPOSITORY_IMPORT } from './callables'
import type { LegalFile } from './intakeActions'
import { REPOSITORY_LIST, callRequest, refusalOf, responseOf, type RepositoryRefusal } from './repository'

/** `Legal Repository | Import`; `null` switches Upload off and no request is made. */
export const REPOSITORY_IMPORT: CallableBinding | null = LEGAL_REPOSITORY_IMPORT

/** How often a batch's progress is read while its files are checked (the backend contract). */
export const STATUS_POLL_MS = 3000

/**
 * How long one status read may take before the page gives up on it and counts it as a failed
 * read with 'The upload could not be read.' The poll skips a tick while a read is out, so a read
 * that hangs would otherwise stop every later read and the minute of failed reads would never be
 * timed (dec.2026-11-19.an-error-while-the-card-is-hidden; S3 review rv1.03). Well under the minute.
 */
export const STATUS_READ_LIMIT_MS = 10_000

/**
 * How long status reads may fail in a row, timed from the first failed read (a read that works
 * starts it again), before a card hidden with its × comes back showing the read's error
 * (legal-repository-import.r.hiding-the-card, dec.2026-11-19.an-error-while-the-card-is-hidden).
 */
export const HIDDEN_READ_FAILS_MS = 60_000

/** Who may read an uploaded file: users of this app, as an intake upload (intakeActions). */
export const REPOSITORY_FILE_SCOPE = 'APPLICATION' as const

/** Only single PDF, DOC or DOCX files (legal-repository-import.r.only-single-pdf-doc-or-docx-files). */
export const REPOSITORY_FILE_TYPES = ['.pdf', '.doc', '.docx'] as const
/** What the computer's chooser offers: the three extensions and their mime types (the prototype's). */
export const REPOSITORY_ACCEPT =
  '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'

/** The six steps, in order (legal-repository-import.check.r.the-six-steps-in-order). */
export const CHECK_STEPS = [
  'Reading files',
  'Recognising text in scans',
  'Checking signatures',
  'Checking for duplicates',
  'Matching type and counterparty',
  'Extracting fields',
] as const

export type RepositoryImportSource = 'device-upload' | 'sharepoint' | 'google-drive'

// ─── Words ────────────────────────────────────────────────────────────────────

const files = (n: number) => `${n} ${n === 1 ? 'file' : 'files'}`

export const isAcceptedFile = (name: string) => /\.(pdf|docx?)$/i.test(name.trim())

/** The chosen files the Repository takes, and how many it skips (never sent). */
export function splitAccepted<F extends { name: string }>(picked: readonly F[]): { take: F[]; skipped: number } {
  const take = picked.filter((f) => isAcceptedFile(f.name))
  return { take, skipped: picked.length - take.length }
}

/** When every chosen file was skipped (the prototype's rpStartBatch). */
export const nothingToUpload = (skipped: number) =>
  `Nothing to upload: ${files(skipped)} skipped as ${skipped === 1 ? 'it was' : 'they were'} not PDF, DOC or DOCX.`

/** The card's note for files left out of a batch (the prototype's rpCard). */
export const skippedNote = (skipped: number) =>
  `${files(skipped)} ${skipped === 1 ? 'was' : 'were'} skipped because ${skipped === 1 ? 'it was' : 'they were'} not PDF, DOC or DOCX.`

/** The card's title (r.progress-is-one-card-per-batch, add-from-device.r.one-file-reads-uploading-1-file). */
export function cardTitle(n: number, source: RepositoryImportSource = 'device-upload'): string {
  if (source === 'sharepoint') return `Importing ${files(n)} from SharePoint`
  if (source === 'google-drive') return `Importing ${files(n)} from Google Drive`
  return `Uploading ${files(n)}`
}

/** About how long one file takes to check: the card's time left counts this per file still in process. */
export const SECONDS_PER_FILE = 15

/** The line under the running card's title, from the files still in process: the time left
 *  only (legal-repository-import.r.progress-is-one-card-per-batch). The notify words are the ×'s
 *  tooltip (HIDE_TIP). */
export function timeLeft(left: number): string {
  return timeLeftOf(Math.max(0, left) * SECONDS_PER_FILE)
}

/** The time-left words for a number of seconds. */
export function timeLeftOf(secs: number): string {
  return secs < 60 ? 'Less than a minute left' : `About ${Math.ceil(secs / 60)} min left`
}

/** How many seconds the batch still needs, guessed at a status read: the per-file guess until the
 *  bar moves, then the bar's own pace since the card first saw the batch at `fromProgress`, so a
 *  card resumed after a reload counts only what it watched. Passed files are held until the whole
 *  batch ends, so the count of files in process alone never falls (Atlas LB-906). */
export function secondsLeft(left: number, progress: number, elapsedSecs: number, fromProgress = 0): number {
  const guess = Math.max(0, left) * SECONDS_PER_FILE
  const moved = progress - fromProgress
  if (moved <= 0 || progress >= 100 || elapsedSecs < 5) return guess
  return Math.round((elapsedSecs * (100 - progress)) / moved)
}

/** The running card's round ×: its tooltip (legal-repository-import.r.hiding-the-card). */
export const HIDE_TIP = "Close. We'll notify once completed"

/** Upload's tooltip while a batch runs and its card shows, and the message when an upload is
 *  refused because another of the person's uploads still runs (another tab, another device): the
 *  running upload may not be this tab's, so it neither says "your" nor asks to cancel it
 *  (add-from-device.r.a-second-upload-while-one-runs; Atlas LB-996). */
export const UPLOAD_BUSY = "Another upload is in progress. Try again once it's done."

/** Upload's tooltip while the card is hidden and the batch runs: no way back to the card, and never
 *  to cancel (add-from-device.r.a-second-upload-while-one-runs, dec.2026-11-19.upload-off-while-the-card-is-hidden). */
export const UPLOAD_OFF_WHILE_HIDDEN = 'An upload is still running. A notice will say when it ends.'

/** The upload notice's words before its link, and the link (legal-repository-import.r.the-upload-notice). */
export const NOTICE_WORDS = 'Upload process completed · Check '
export const NOTICE_LINK = 'status'

/** Upload details' subtitle while the batch still runs: " · M failed" once any file has failed
 *  (legal-repository-import.r.the-failed-files-summary-words). */
export const inProcessSubtitle = (left: number, failed = 0) => `${files(left)} upload in process${failed > 0 ? ` · ${failed} failed` : ''}`

/** How many files still being checked Upload details shows before "View all N files"
 *  (screen.repository-upload-details.view-all). */
export const IN_PROCESS_SHOWN = 5

/** The label over the files still being checked, shown only when a reason sits above it. */
export const uploadingLabel = (n: number) => `Uploading · ${files(n)}`

/** The link under the first five files still being checked; N is every file still being checked. */
export const viewAllLabel = (n: number) => `View all ${files(n)}`
export const SHOW_FEWER = 'Show fewer'

/** The files under the reason headings: the M of " · M failed". */
export const failedCount = (sections: readonly DetailsSection[]) => sections.reduce((n, g) => n + g.files.length, 0)

/** The Retry button's tip while a file failed for a missing signature: those are never retried (LB-906). */
export const SIGNING_TIP = 'Documents with signing errors cannot be retried. Re-upload with all signs.'

/** The files of a running batch not yet added or failed: the server's in-process lines, and the ones still sending. */
export function filesInProcess(status: StatusAnswer | undefined, local: readonly ImportLine[]): string[] {
  return mergeLines(status?.lines ?? [], local)
    .filter((l) => l.state === 'in-process' || l.state === 'sending')
    .map((l) => l.fileName)
}

/** The finished card's title (legal-repository-import.r.the-finished-card). */
export const DONE_TITLE = 'Processing completed'

/** What Cancel shows when the server sends no words (legal-repository-import.r.cancel-adds-nothing). */
export const CANCELLED = 'Upload cancelled. Nothing was added.'

/** The finished card's summary line (legal-repository-import.r.the-finished-card). */
export const resultLine = (n: number, added: number) =>
  added >= n ? `All ${files(n)} added` : `${added} of ${files(n)} added · ${n - added} failed`

/** Upload details' subtitle (r.the-failed-files-summary-words, retry.r.the-summary-follows-the-retries). */
export const detailsSubtitle = (n: number, added: number) =>
  added >= n ? 'Every file that failed has now been added.' : `${n - added} of ${files(n)} could not be added.`

/** A reason's heading: "<Reason> · n document(s) failed" (r.the-failed-files-summary-words). */
export const sectionHeading = (label: string, count: number) => `${label} · ${count} ${count === 1 ? 'document' : 'documents'} failed`

/** The reason a file shows when the uploader itself could not send it (no server line): a file
 *  that could not be brought in is Not added as Could not be read
 *  (add-from-connection.r.a-file-that-cannot-be-copied). */
export const SEND_FAILED = 'Could not be read'

// ─── Sending a choice in parts ────────────────────────────────────────────────

/**
 * How many files go through the uploader at once, and so how many files one add-files call
 * carries. The backend wants one add-files call per file, made as each file finishes uploading
 * (Atlas LB-811, 14 Nov): the first call starts the batch, every later call joins it with
 * `batch`. Each part is imported as soon as it is sent, so a person who leaves part way loses
 * only the files not yet sent, never the sent ones
 * (legal-repository-import.add-from-device.r.leaving-while-files-are-sent).
 */
export const SEND_PART = 1

/** The chosen files in parts of `size`, in the order chosen. */
export function partsOf<F>(files: readonly F[], size = SEND_PART): F[][] {
  const n = Math.max(1, Math.floor(size))
  const out: F[][] = []
  for (let i = 0; i < files.length; i += n) out.push(files.slice(i, i + n))
  return out
}

/** add-files' input: the first part starts the batch; every later part of the same choice joins it by `batch`. */
export function addFilesParams(files: readonly LegalFile[], source: RepositoryImportSource, batch?: string) {
  return batch ? { op: 'add-files', files, source, batch } : { op: 'add-files', files, source }
}

/**
 * One part's lines once its add-files has answered: the lines add-files gave (a file refused
 * before upload is only there), or In process for each sent file when it gave none; a refused
 * call makes every sent file of the part Not added. The files the uploader could not send follow.
 */
export function partLines(sent: readonly string[], failed: readonly string[], answer: AddFilesResult): ImportLine[] {
  const notSent = failed.map((n) => localLine(n, 'not-added', SEND_FAILED))
  if (!answer.ok) return [...sent.map((n) => localLine(n, 'not-added', SEND_FAILED)), ...notSent]
  const imports = answer.imports.length ? answer.imports : sent.map((n) => localLine(n, 'in-process'))
  return [...imports, ...notSent]
}

/**
 * What a status answer does to a card. While parts of its choice are still being sent or added,
 * `done` speaks only for the files the server has so far: the card keeps going. Once every part
 * is in and the batch is done, the card is finished (legal-repository-import.r.the-finished-card).
 */
export function afterStatus(card: { adding: boolean }, done: boolean): 'update' | 'result' {
  return done && !card.adding ? 'result' : 'update'
}

/** What one part gave through the uploader: each File with its LegalFile, and the Files it could not send. */
export interface PartSent<F> {
  sent: { file: F; legal: LegalFile }[]
  failed: F[]
}

export interface InParts<F> {
  parts: readonly (readonly F[])[]
  /** sends one part through the uploader (in turn with any other send) */
  send: (part: F[]) => Promise<PartSent<F>>
  /** add-files for one part; `batch` once an earlier part was given one */
  addFiles: (files: LegalFile[], batch?: string) => Promise<AddFilesResult>
  /** a part is sent: its Files can be kept and its lines drawn In process */
  onSent: (i: number, sent: PartSent<F>) => void
  /** a part's add-files answered (or none was needed): its lines, from partLines */
  onAdded: (i: number, lines: ImportLine[], answer: AddFilesResult | null) => void
  /** the first add-files gave the batch */
  onBatch: (batch: string) => void
  /** true once Cancel was pressed: no later part is added (r.cancel-adds-nothing) */
  stopped?: () => boolean
}

/**
 * One choice, sent and imported part by part (legal-repository-import.add-from-device.r.leaving-while-files-are-sent):
 * every part is queued on the uploader at once, and each one's add-files is made as soon as that
 * part is sent, not after the whole choice, one call after another so the first one's batch is
 * the batch every later part joins. Answers the batch ('' when nothing reached the server) once
 * every part is sent and added.
 */
export async function sendInParts<F extends { name: string }>(o: InParts<F>): Promise<string> {
  let batch = ''
  const sends = o.parts.map((part) => o.send([...part]))
  let adding: Promise<void> = Promise.resolve()
  for (let i = 0; i < sends.length; i++) {
    // Cancel: the parts not yet sent are never added (r.cancel-adds-nothing)
    if (o.stopped?.()) break
    const got = await sends[i]!
    o.onSent(i, got)
    const sentNames = got.sent.map((s) => s.legal.name)
    const failedNames = got.failed.map((f) => f.name)
    if (!got.sent.length) {
      // nothing of this part reached the uploader: its lines still follow the add-files of the
      // parts before it, so onAdded keeps the order of the parts and its last call means every
      // add-files has answered
      adding = adding.then(() => o.onAdded(i, partLines([], failedNames, { ok: true, batch: '', imports: [], count: 0, message: '' }), null))
      continue
    }
    adding = adding.then(async () => {
      if (o.stopped?.()) return
      const answer = await o.addFiles(
        got.sent.map((s) => s.legal),
        batch || undefined,
      )
      if (answer.ok && answer.batch && !batch) {
        batch = answer.batch
        o.onBatch(batch)
      }
      o.onAdded(i, partLines(sentNames, failedNames, answer), answer)
    })
  }
  await adding
  return batch
}

// ─── The answers ──────────────────────────────────────────────────────────────

export type LineState = 'sending' | 'in-process' | 'added' | 'not-added'

/** One file of a batch, as the card draws it. */
export interface ImportLine {
  fileName: string
  state: LineState
  stepLabel: string
  reasonLabel: string
  documentName: string
  retried: boolean
}

/** What one retry did to a failed file: nothing yet, still checked, added, or failed again. */
export type RetryResult = '' | 'retrying' | 'added' | 'failed-again'

/** One failed file in Upload details. */
export interface DetailsFile {
  importId: string
  fileName: string
  /** a file that could not be read and was not yet retried (retry.r.no-retry-for-a-file-not-signed) */
  retryable: boolean
  result: RetryResult
}

/** One failure reason of Upload details (legal-repository-import.r.the-failed-files-summary-words). */
export interface DetailsSection {
  reason: string
  label: string
  heading: string
  /** the reason may be retried at all: Could not be read, never Not signed by all parties */
  retry: boolean
  /** its files still retryable */
  left: number
  files: DetailsFile[]
}

export interface ImportSources {
  deviceUpload: boolean
  sharepoint: { connected: boolean; connectionId: string }
  googleDrive: { connected: boolean; connectionId: string }
}

export const NO_SOURCES: ImportSources = {
  deviceUpload: true,
  sharepoint: { connected: false, connectionId: '' },
  googleDrive: { connected: false, connectionId: '' },
}

export interface AddFilesAnswer {
  batch: string
  /** only the lines refused before upload (not-added) matter to the card; the rest come from status */
  imports: ImportLine[]
  count: number
  message: string
}

/** add-files' refusal while another upload of the caller's is already running: `busyBatch` is
 *  that upload's batch, so its card can take over in the corner (Atlas LB-864, Pranshu). */
export interface AddFilesRefusal extends RepositoryRefusal {
  busyBatch?: string
}

export type AddFilesResult = ImportParsed<AddFilesAnswer, AddFilesRefusal>

export interface StatusAnswer {
  lines: ImportLine[]
  /** the batch's files the server holds */
  total: number
  added: number
  notAdded: number
  /** files retried from Upload details still being checked: the card keeps reading while > 0 */
  retrying: number
  done: boolean
  /** "Processing completed" once done */
  title: string
  /** "All N files added" or "X of N files added · Y failed" once done */
  result: string
  /** the batch's one current step, 1 to 6 (0 when none) */
  stepNo: number
  stepLabel: string
  /** the bar, 0 to 100 */
  progress: number
  canCancel: boolean
  summary: DetailsSection[]
  detailsSubtitle: string
  retryAll: boolean
  sources?: ImportSources
  /** where the batch's files came from, so a card rebuilt after a reload keeps its title
   *  ("Importing N files from SharePoint"); absent when the server names none */
  source?: RepositoryImportSource
  /** status with no `batch`: the caller's own upload still running, so its card can come back
   *  on a reload; '' when nothing of theirs is running (Atlas LB-864, Pranshu). */
  batch?: string
  /** the asked batch holds files, but none are the caller's: the browser is now signed in as
   *  someone else (legal-repository-import.r.another-sign-in-sees-no-card, Atlas LB-1019) */
  notYours: boolean
}

export type ImportParsed<T, R extends RepositoryRefusal = RepositoryRefusal> = ({ ok: true } & T) | ({ ok: false } & R)

type Raw = Record<string, unknown>
const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const obj = (v: unknown): Raw | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : null)
const SOURCES: readonly RepositoryImportSource[] = ['device-upload', 'sharepoint', 'google-drive']
const sourceOf = (v: unknown): RepositoryImportSource | undefined => SOURCES.find((s) => s === str(v))

export function stateOf(v: unknown): Exclude<LineState, 'sending'> {
  const s = str(v).toLowerCase().replace(/[_\s]/g, '-')
  if (s === 'added') return 'added'
  if (s === 'not-added' || s === 'failed' || s === 'refused') return 'not-added'
  return 'in-process'
}

export function toLine(raw: unknown): ImportLine | null {
  const l = obj(raw)
  if (!l) return null
  const fileName = str(l.fileName) || str(l.name)
  if (!fileName) return null
  return {
    fileName,
    state: stateOf(l.state),
    stepLabel: str(l.stepLabel),
    reasonLabel: str(l.reasonLabel),
    documentName: str(l.documentName),
    retried: l.retried === true,
  }
}

const lines = (v: unknown) => arr(v).map(toLine).filter((l): l is ImportLine => l !== null)

const RESULTS: readonly RetryResult[] = ['retrying', 'added', 'failed-again']

function toFile(raw: unknown): DetailsFile | null {
  const f = obj(raw)
  const fileName = typeof raw === 'string' ? raw : str(f?.fileName) || str(f?.name)
  if (!fileName) return null
  const result = str(f?.result) as RetryResult
  return { importId: str(f?.importId), fileName, retryable: f?.retryable === true, result: RESULTS.includes(result) ? result : '' }
}

function toSection(raw: unknown): DetailsSection | null {
  const g = obj(raw)
  if (!g) return null
  const files = arr(g.files)
    .map(toFile)
    .filter((f): f is DetailsFile => f !== null)
  const label = str(g.label) || str(g.reason)
  if (!label && !files.length) return null
  const count = num(g.count) || files.length
  return {
    reason: str(g.reason),
    label,
    heading: str(g.heading) || sectionHeading(label, count),
    retry: g.retry === true,
    left: typeof g.left === 'number' ? g.left : files.filter((f) => f.retryable).length,
    files,
  }
}

function toSource(raw: unknown): { connected: boolean; connectionId: string } {
  const s = obj(raw)
  return { connected: s?.connected === true, connectionId: str(s?.connectionId) }
}

function toSources(raw: unknown): ImportSources | undefined {
  const s = obj(raw)
  if (!s) return undefined
  return { deviceUpload: s.deviceUpload !== false, sharepoint: toSource(s.sharepoint), googleDrive: toSource(s.googleDrive) }
}

export function parseAddFiles(envelope: unknown): AddFilesResult {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The files could not be added.')
  if (refused) {
    const busyBatch = str(out.busyBatch)
    return { ok: false, ...refused, ...(busyBatch ? { busyBatch } : {}) }
  }
  return { ok: true, batch: str(out.batch), imports: lines(out.imports), count: num(out.count), message: str(out.message) }
}

export function parseStatus(envelope: unknown): ImportParsed<StatusAnswer> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The upload could not be read.')
  if (refused) return { ok: false, ...refused }
  const ls = lines(out.lines)
  const stepNo = Math.min(Math.max(Math.floor(num(out.stepNo)), 0), CHECK_STEPS.length)
  return {
    ok: true,
    lines: ls,
    total: num(out.total) || ls.length,
    added: num(out.added),
    notAdded: num(out.notAdded),
    retrying: num(out.retrying),
    done: out.done === true,
    title: str(out.title),
    result: str(out.result),
    stepNo,
    stepLabel: str(out.stepLabel) || (stepNo ? CHECK_STEPS[stepNo - 1]! : ''),
    progress: Math.min(Math.max(num(out.progress), 0), 100),
    canCancel: out.canCancel === true,
    summary: arr(out.summary)
      .map(toSection)
      .filter((g): g is DetailsSection => g !== null),
    detailsSubtitle: str(out.detailsSubtitle),
    retryAll: out.retryAll === true,
    notYours: out.notYours === true,
    ...(out.sources !== undefined ? { sources: toSources(out.sources) } : {}),
    ...(sourceOf(out.source) ? { source: sourceOf(out.source) } : {}),
    ...(str(out.batch) ? { batch: str(out.batch) } : {}),
  }
}

/** A status read's words when the answer gives none (legal-repository-import.r.hiding-the-card). */
export const READ_FAILED = 'The upload could not be read.'

/**
 * A status read as the card shows it: the bar never shrinks and the step never goes back for one
 * batch (proof.repository-upload-card-shows-at-once-in-the-corner,
 * proof.repository-upload-one-file-runs-the-six-steps-in-order), so a read that reports less than
 * `prev` (the last read of the same batch) keeps prev's bar and step. Everything else is the new read's.
 */
export function keepForward(prev: StatusAnswer | undefined, next: StatusAnswer): StatusAnswer {
  if (!prev) return next
  const progress = Math.max(prev.progress, next.progress)
  // a running read with no step (0) is not a step forward either; once done the card shows no step
  const back = !next.done && prev.stepNo > 0 && next.stepNo < prev.stepNo
  return back ? { ...next, progress, stepNo: prev.stepNo, stepLabel: prev.stepLabel } : { ...next, progress }
}

/** Cancel answers its message (legal-repository-import.r.cancel-adds-nothing). */
export function parseCancel(envelope: unknown): ImportParsed<{ message: string }> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The upload could not be cancelled.')
  return refused ? { ok: false, ...refused } : { ok: true, message: str(out.message) || CANCELLED }
}

/** retry's input: mode "all" for Retry all (a new batch), none for one file or a reason. */
export const retryParams = (batch: string, files: readonly LegalFile[], all?: boolean) =>
  all ? { op: 'retry', batch, files, mode: 'all' } : { op: 'retry', batch, files }

/** retry answers as add-files does; Retry all's `batch` is the new batch the card moves to. */
export function parseRetry(envelope: unknown): ImportParsed<AddFilesAnswer> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The files could not be sent again.')
  if (refused) return { ok: false, ...refused }
  return { ok: true, batch: str(out.batch), imports: lines(out.imports), count: num(out.count), message: str(out.message) }
}

/** Ack answers only whether it was taken. */
export function parseOk(envelope: unknown, fallback: string): ImportParsed<object> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, fallback)
  return refused ? { ok: false, ...refused } : { ok: true }
}

// ─── The card's arithmetic ────────────────────────────────────────────────────

/**
 * The card's lines: the server's, then every line it cannot know: the files refused before
 * upload (only in add-files' `imports`, with no stored line) and the files the uploader itself
 * could not send. A server line wins over a local one of the same name, one line for one line:
 * two files both named Signed.pdf are two files, so a local Signed.pdf still sending stays while
 * the server holds only the other one (hp.which-n).
 */
export function mergeLines(server: readonly ImportLine[], local: readonly ImportLine[]): ImportLine[] {
  const cover = new Map<string, number>()
  for (const l of server) cover.set(l.fileName, (cover.get(l.fileName) ?? 0) + 1)
  const rest = local.filter((l) => {
    const n = cover.get(l.fileName) ?? 0
    if (!n) return true
    cover.set(l.fileName, n - 1)
    return false
  })
  return [...server, ...rest]
}

/** A line the card draws for a file no server line covers. */
export const localLine = (fileName: string, state: LineState, reasonLabel = ''): ImportLine => ({
  fileName,
  state,
  stepLabel: '',
  reasonLabel,
  documentName: '',
  retried: false,
})

/** What the finished card and Upload details show: the server's words, joined with the files only this page knows. */
export interface Finished {
  /** every file that was added */
  allAdded: boolean
  result: string
  subtitle: string
  sections: DetailsSection[]
}

/**
 * The finished card and its Upload details (r.the-finished-card, r.the-failed-files-summary-words).
 * The server's result, subtitle and sections as it sends them; a file the uploader could not send,
 * or a part add-files refused, has no server line, so it joins N, the failed count and Could not
 * be read, with no retry (nothing of it is stored, so the server cannot retry it).
 */
export function finishedOf(status: StatusAnswer | undefined, local: readonly ImportLine[], n: number): Finished {
  const server = status?.lines ?? []
  const known = new Set([...server.map((l) => l.fileName), ...(status?.summary ?? []).flatMap((g) => g.files.map((f) => f.fileName))])
  const lost = local.filter((l) => l.state === 'not-added' && !known.has(l.fileName))
  const total = (status?.total ?? 0) + lost.length || n
  const added = status?.added ?? 0
  const sections = (status?.summary ?? []).map((g) => ({ ...g, files: [...g.files] }))
  if (lost.length) {
    const files = lost.map((l): DetailsFile => ({ importId: '', fileName: l.fileName, retryable: false, result: '' }))
    const unread = sections.find((g) => g.label === SEND_FAILED)
    if (unread) {
      unread.files.push(...files)
      unread.heading = sectionHeading(unread.label, unread.files.length)
    } else sections.push({ reason: 'unreadable', label: SEND_FAILED, heading: sectionHeading(SEND_FAILED, files.length), retry: false, left: 0, files })
  }
  const own = !lost.length && !!status
  return {
    allAdded: total > 0 && added >= total,
    result: own && status.result ? status.result : resultLine(total, added),
    subtitle: own && status.detailsSubtitle ? status.detailsSubtitle : detailsSubtitle(total, added),
    sections,
  }
}

/** The label of a file not signed by every party: its section is never retried. */
export const NOT_SIGNED = 'Not signed by all parties'

/**
 * Upload details' failure sections while the batch still runs (LB-906: "the failure sections
 * found so far"). The server sends its summary only once no file is in process, so these come
 * from the lines already Not added, one section per reason, in the summary's order. No file of
 * them is retried before the batch ends.
 */
export function sectionsSoFar(status: StatusAnswer | undefined, local: readonly ImportLine[]): DetailsSection[] {
  const failed = mergeLines(status?.lines ?? [], local).filter((l) => l.state === 'not-added' && !l.retried)
  const labels = [...new Set(failed.map((l) => l.reasonLabel || SEND_FAILED))].sort((a, b) => Number(b === NOT_SIGNED) - Number(a === NOT_SIGNED))
  return labels.map((label) => {
    const files = failed.filter((l) => (l.reasonLabel || SEND_FAILED) === label)
    return {
      reason: label === NOT_SIGNED ? 'not-signed' : 'unreadable',
      label,
      heading: sectionHeading(label, files.length),
      retry: false,
      left: 0,
      files: files.map((l): DetailsFile => ({ importId: '', fileName: l.fileName, retryable: false, result: '' })),
    }
  })
}

/** Where one failed file stands in Upload details: its server result wins; a press not yet answered spins. */
export type FileView = 'retry' | 'none' | 'busy' | 'added' | 'failed'

export function fileView(f: DetailsFile, pending: ReadonlySet<string>): FileView {
  if (f.result === 'added') return 'added'
  if (f.result === 'failed-again') return 'failed'
  if (f.result === 'retrying' || pending.has(f.fileName)) return 'busy'
  return f.retryable ? 'retry' : 'none'
}

/** The files a reason's Retry sends: its retryable files not already pressed (retry.r.a-reason-retry). */
export const sectionRetryNames = (g: DetailsSection, pending: ReadonlySet<string>) =>
  g.retry ? g.files.filter((f) => fileView(f, pending) === 'retry').map((f) => f.fileName) : []

/** The files Retry all sends: every retryable file left, never one not signed by all parties (retry.r.retry-all). */
export const retryAllNames = (sections: readonly DetailsSection[], pending: ReadonlySet<string>) => [
  ...new Set(sections.flatMap((g) => sectionRetryNames(g, pending))),
]

/** The kept Files for those names: a name sent twice in one batch resends both. */
export function filesFor<F>(kept: ReadonlyMap<string, readonly F[]>, names: readonly string[]): F[] {
  return names.flatMap((n) => [...(kept.get(n) ?? [])])
}

/**
 * A fresh copy of each File for a retry: same bytes, name and type, a new last change. The app's
 * uploader keys a file on its name, type, size and last change, and quietly skips one it has
 * already seen, so the very File sent a second time never left the browser.
 */
export function freshCopies(files: readonly File[], now: number = Date.now()): File[] {
  return files.map((f, i) => new File([f], f.name, { type: f.type, lastModified: now + i }))
}

/** Whether any line moved to another state (a new In process row, an Added one, a refusal). */
export function statesChanged(before: readonly ImportLine[], after: readonly ImportLine[]): boolean {
  const was = new Map(before.map((l) => [l.fileName, l.state]))
  return after.length !== before.length || after.some((l) => was.get(l.fileName) !== l.state)
}

/**
 * A finished upload as the file descriptor the Legal automations read (intakeActions
 * toLegalFile's shape and rule), named as the person named it: the uploader hands back a
 * cleaned name ("My NDA.pdf" → "My_NDA.pdf"), and the Repository names a document from its file.
 */
export function toImportFile(file: UploadedFile, name = file.name): LegalFile {
  if (file.status !== 'success' || !file.url) throw new Error(file.error ?? 'The upload did not finish.')
  const byUrl = !file.key || (REPOSITORY_FILE_SCOPE as string) === 'PUBLIC'
  return {
    name,
    url: file.url,
    source: byUrl ? file.url : file.key!,
    sourceType: byUrl ? 'URL' : 'CLOUD_STORAGE',
    fileType: name.split('.').pop()?.toLowerCase() ?? '',
    mimeType: file.type,
    size: file.size,
  }
}

// ─── Calling ──────────────────────────────────────────────────────────────────

export interface ImportCalls {
  /** `batch`: the batch an earlier part of the same choice was given */
  addFiles: (files: LegalFile[], source: RepositoryImportSource, batch?: string) => Promise<AddFilesResult>
  status: (batch?: string) => Promise<ImportParsed<StatusAnswer>>
  /** one file or a reason's files, in the same batch; `all` (Retry all) answers a new batch */
  retry: (batch: string, files: LegalFile[], all?: boolean) => Promise<ImportParsed<AddFilesAnswer>>
  cancel: (batch: string) => Promise<ImportParsed<{ message: string }>>
  ack: (batch: string) => Promise<ImportParsed<object>>
  /** reads every list page again, so new In process and Added rows show (In process comes from List) */
  rereadList: () => void
}

/** A call that has not answered within `ms` fails with `why`, so a hung call counts as failed. */
export function withTimeLimit<T>(work: Promise<T>, ms: number, why: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(why)), ms)
  })
  return Promise.race([work, late]).finally(() => clearTimeout(timer))
}

/** A call that never landed is a refusal with the network's readable reason. */
async function landed<T>(run: () => Promise<unknown>, parse: (e: unknown) => ImportParsed<T>, fallback: string): Promise<ImportParsed<T>> {
  try {
    return parse(await run())
  } catch (failure) {
    return { ok: false, forbidden: false, error: failureMessage(failure, fallback) }
  }
}

/** True for a query of the Repository list in mode `list` (not the names or the switcher). */
export function isListQuery(query: Pick<Query, 'queryKey'>, listId: string | undefined): boolean {
  const req = query.queryKey[1] as { id?: unknown; inputs?: { parameters?: { mode?: unknown } } } | undefined
  return !!listId && req?.id === listId && (req.inputs?.parameters?.mode ?? 'list') === 'list'
}

export function useImportCalls(): ImportCalls {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  return useMemo(() => {
    const binding = REPOSITORY_IMPORT
    const send = (parameters: object) => {
      if (!binding) return Promise.reject(new Error('Upload is not available yet.'))
      return mutateAsync({ data: callRequest(binding, parameters) })
    }
    return {
      addFiles: (files, source, batch) => landed(() => send(addFilesParams(files, source, batch)), parseAddFiles, 'The files could not be added.'),
      // a read that has not answered within STATUS_READ_LIMIT_MS is a failed read (rv1.03)
      status: (batch) =>
        landed(() => withTimeLimit(send(batch ? { op: 'status', batch } : { op: 'status' }), STATUS_READ_LIMIT_MS, READ_FAILED), parseStatus, 'The upload could not be read.'),
      retry: (batch, files, all) =>
        landed(() => send(retryParams(batch, files, all)), parseRetry, 'The files could not be sent again.'),
      cancel: (batch) => landed(() => send({ op: 'cancel', batch }), parseCancel, 'The upload could not be cancelled.'),
      ack: (batch) => landed(() => send({ op: 'ack', batch }), (e) => parseOk(e, 'The upload could not be closed.'), 'The upload could not be closed.'),
      rereadList: () => void queryClient.invalidateQueries({ predicate: (q) => isListQuery(q, REPOSITORY_LIST?.id) }),
    }
  }, [mutateAsync, queryClient])
}
