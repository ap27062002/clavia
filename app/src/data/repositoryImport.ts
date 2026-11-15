// Adding files to the Repository (feat.repository-add): `Legal Repository | Import`
// (6af6f0e9f3a78544d06d173a), through data source e_6af78154bba6107ebbf1bd8f. The contract is
// the backend's "Repository UI asks" page (Adding files, The progress card, Failed files and
// Retry); the behaviour is the book's (legal-repository-import, add-from-device, check, retry).
//
// One callable, four ops:
//   add-files  {op, files: [LegalFile…], source, batch?}
//                                                 → {batch, imports, count, message}
//              (a later part of the same choice passes the batch the first part answered)
//   status     {op, batch}                        → {lines, added, notAdded, result, done,
//                                                    summary, retryAll, retry, sources}
//   retry      {op, batch, files: [LegalFile…]}   → ok, or ok:false + error
//   ack        {op, batch}                        → ok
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

/**
 * The start message, shown once, as soon as the files are chosen, N being the accepted files
 * chosen (legal-repository-import.add-from-device.r.the-start-message, one-file-reads-uploading-1-file).
 * add-files' own `message` says the same for the files of one call, so it is never shown.
 */
export const startMessage = (n: number) =>
  n === 1 ? 'Uploading 1 file. It shows as In process until done.' : `Uploading ${n} files. They show as In process until done.`

/** The card's title (legal-repository-import.r.progress-is-one-card-per-batch). */
export const cardTitle = (n: number) => `Uploading ${files(n)}`

/** The card's line under the title (the prototype's rpCard). */
export const cardSub = (source: RepositoryImportSource) =>
  source === 'device-upload' ? 'From your computer' : source === 'sharepoint' ? 'From SharePoint' : 'From Google Drive'

/** A group's heading (legal-repository-import.r.the-failed-files-summary-words). */
export const groupTitle = (count: number, label: string) => `${files(count)} couldn't be uploaded: ${label}`

/** The words under the result once a batch added anything (pm:request-2026-11-12-repository.md). */
export const READY_LINE = 'Upload finished. Documents are ready in the repository.'

/** The message after a retry, when the server sends none (legal-repository-import.retry.r.the-message-after-a-retry). */
export function retryMessage(passed: number, failed: number): string {
  const parts: string[] = []
  if (passed) parts.push(`${files(passed)} uploaded successfully`)
  if (failed) parts.push(`${files(failed)} failed again on retry`)
  return parts.join('. ')
}

/** The reason a file shows when the uploader itself could not send it (no server line). */
export const SEND_FAILED = 'Could not be uploaded'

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
export function partLines(sent: readonly string[], failed: readonly string[], answer: ImportParsed<AddFilesAnswer>): ImportLine[] {
  const notSent = failed.map((n) => localLine(n, 'not-added', SEND_FAILED))
  if (!answer.ok) return [...sent.map((n) => localLine(n, 'not-added', SEND_FAILED)), ...notSent]
  const imports = answer.imports.length ? answer.imports : sent.map((n) => localLine(n, 'in-process'))
  return [...imports, ...notSent]
}

/**
 * What a status answer does to a card. While parts of its choice are still being sent or added,
 * `done` speaks only for the files the server has so far: the card keeps going. Once every part
 * is in and the batch is done, the result shows, also on a card closed while its files were
 * checked, so no result or failure is missed (legal-repository-import.r.progress-is-one-card-per-batch,
 * screen.repository-upload-progress.close).
 */
export function afterStatus(card: { adding: boolean; hidden: boolean }, done: boolean): 'update' | 'result' {
  // `hidden` never changes the answer: a closed card is not dropped when its batch ends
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
  addFiles: (files: LegalFile[], batch?: string) => Promise<ImportParsed<AddFilesAnswer>>
  /** a part is sent: its Files can be kept and its lines drawn In process */
  onSent: (i: number, sent: PartSent<F>) => void
  /** a part's add-files answered (or none was needed): its lines, from partLines */
  onAdded: (i: number, lines: ImportLine[], answer: ImportParsed<AddFilesAnswer> | null) => void
  /** the first add-files gave the batch */
  onBatch: (batch: string) => void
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
    const got = await sends[i]!
    o.onSent(i, got)
    const sentNames = got.sent.map((s) => s.legal.name)
    const failedNames = got.failed.map((f) => f.name)
    if (!got.sent.length) {
      o.onAdded(i, partLines([], failedNames, { ok: true, batch: '', imports: [], count: 0, message: '' }), null)
      continue
    }
    adding = adding.then(async () => {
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
  /** e.g. the past-retention warning (legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning) */
  warning: string
  retried: boolean
}

/** One reason's group of the summary. */
export interface SummaryGroup {
  reason: string
  label: string
  count: number
  title: string
  files: string[]
  retry: boolean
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

export interface StatusAnswer {
  lines: ImportLine[]
  added: number
  notAdded: number
  result: string
  done: boolean
  summary: SummaryGroup[]
  retryAll: boolean
  retry?: { done: boolean; message: string }
  sources?: ImportSources
}

export type ImportParsed<T> = ({ ok: true } & T) | ({ ok: false } & RepositoryRefusal)

type Raw = Record<string, unknown>
const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const obj = (v: unknown): Raw | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : null)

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
    warning: str(l.warning),
    retried: l.retried === true,
  }
}

const lines = (v: unknown) => arr(v).map(toLine).filter((l): l is ImportLine => l !== null)

function toGroup(raw: unknown): SummaryGroup | null {
  const g = obj(raw)
  if (!g) return null
  const names = arr(g.files).flatMap((f) => {
    const name = typeof f === 'string' ? f : str(obj(f)?.fileName) || str(obj(f)?.name)
    return name ? [name] : []
  })
  const label = str(g.label) || str(g.reason)
  const count = num(g.count) || names.length
  if (!label && !count) return null
  return { reason: str(g.reason), label, count, title: str(g.title) || groupTitle(count, label), files: names, retry: g.retry === true }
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

export function parseAddFiles(envelope: unknown): ImportParsed<AddFilesAnswer> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The files could not be added.')
  if (refused) return { ok: false, ...refused }
  return { ok: true, batch: str(out.batch), imports: lines(out.imports), count: num(out.count), message: str(out.message) }
}

export function parseStatus(envelope: unknown): ImportParsed<StatusAnswer> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The upload could not be read.')
  if (refused) return { ok: false, ...refused }
  const retry = obj(out.retry)
  return {
    ok: true,
    lines: lines(out.lines),
    added: num(out.added),
    notAdded: num(out.notAdded),
    result: str(out.result),
    done: out.done === true,
    summary: arr(out.summary).map(toGroup).filter((g): g is SummaryGroup => g !== null),
    retryAll: out.retryAll === true,
    ...(retry ? { retry: { done: retry.done === true, message: str(retry.message) } } : {}),
    ...(out.sources !== undefined ? { sources: toSources(out.sources) } : {}),
  }
}

/** Retry and ack answer only whether they were taken. */
export function parseOk(envelope: unknown, fallback: string): ImportParsed<object> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, fallback)
  return refused ? { ok: false, ...refused } : { ok: true }
}

// ─── The card's arithmetic ────────────────────────────────────────────────────

/**
 * The card's lines: the server's, then every line it cannot know: the files refused before
 * upload (only in add-files' `imports`, with no stored line) and the files the uploader itself
 * could not send. A server line wins over a local one of the same name.
 */
export function mergeLines(server: readonly ImportLine[], local: readonly ImportLine[]): ImportLine[] {
  const seen = new Set(server.map((l) => l.fileName))
  return [...server, ...local.filter((l) => !seen.has(l.fileName))]
}

/** A line the card draws for a file no server line covers. */
export const localLine = (fileName: string, state: LineState, reasonLabel = ''): ImportLine => ({
  fileName,
  state,
  stepLabel: '',
  reasonLabel,
  documentName: '',
  warning: '',
  retried: false,
})

/** "3 added · 1 not added", or "3 added" when every file got in (the book's words). */
export function resultText(all: readonly ImportLine[]): string {
  const added = all.filter((l) => l.state === 'added').length
  const not = all.filter((l) => l.state === 'not-added').length
  return not ? `${added} added · ${not} not added` : `${added} added`
}

/**
 * The summary: the server's groups, Could not be read first as it sends them, and a group for
 * each reason of the local not-added lines it never held, with no Retry (nothing of them is
 * stored, so the server cannot retry them).
 */
export function summaryGroups(server: readonly SummaryGroup[], localNotAdded: readonly ImportLine[]): SummaryGroup[] {
  const out = server.map((g) => ({ ...g, files: [...g.files] }))
  for (const l of localNotAdded) {
    if (l.state !== 'not-added') continue
    const label = l.reasonLabel || SEND_FAILED
    const g = out.find((x) => x.label === label && !x.retry)
    if (g) {
      if (g.files.includes(l.fileName)) continue
      g.files.push(l.fileName)
      g.count += 1
      g.title = groupTitle(g.count, g.label)
    } else out.push({ reason: '', label, count: 1, title: groupTitle(1, label), files: [l.fileName], retry: false })
  }
  return out
}

/** The files a retry sends again: the named groups' (or every retryable group's), each name once. */
export function retryNames(groups: readonly SummaryGroup[], only?: SummaryGroup): string[] {
  const chosen = only ? [only] : groups
  return [...new Set(chosen.filter((g) => g.retry).flatMap((g) => g.files))]
}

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

export type StepState = 'done' | 'active' | 'pending'

/** Where one line stands on the six steps: 6 when it is over, its step's index while it runs. */
function stepAt(l: ImportLine): number {
  if (l.state === 'added' || l.state === 'not-added') return CHECK_STEPS.length
  if (l.state === 'sending') return 0
  const i = (CHECK_STEPS as readonly string[]).indexOf(l.stepLabel)
  return i < 0 ? 0 : i
}

/** Each of the six steps, from the lines: done once every file is past it, turning while one is on it. */
export function stepStates(all: readonly ImportLine[]): StepState[] {
  const running = all.filter((l) => l.state === 'in-process')
  return CHECK_STEPS.map((_, i) => {
    if (all.length && all.every((l) => stepAt(l) > i)) return 'done'
    if (running.some((l) => stepAt(l) === i)) return 'active'
    return 'pending'
  })
}

/** The overall bar, 0 to 1. */
export function progressOf(all: readonly ImportLine[]): number {
  if (!all.length) return 0
  return all.reduce((n, l) => n + stepAt(l), 0) / (all.length * CHECK_STEPS.length)
}

/** How many lines turned Added since the last read: the list is read again when any did. */
export function newlyAdded(before: readonly ImportLine[], after: readonly ImportLine[]): number {
  const was = new Set(before.filter((l) => l.state === 'added').map((l) => l.fileName))
  return after.filter((l) => l.state === 'added' && !was.has(l.fileName)).length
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
  addFiles: (files: LegalFile[], source: RepositoryImportSource, batch?: string) => Promise<ImportParsed<AddFilesAnswer>>
  status: (batch?: string) => Promise<ImportParsed<StatusAnswer>>
  retry: (batch: string, files: LegalFile[]) => Promise<ImportParsed<object>>
  ack: (batch: string) => Promise<ImportParsed<object>>
  /** reads every list page again, so new In process and Added rows show (In process comes from List) */
  rereadList: () => void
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
      status: (batch) => landed(() => send(batch ? { op: 'status', batch } : { op: 'status' }), parseStatus, 'The upload could not be read.'),
      retry: (batch, files) => landed(() => send({ op: 'retry', batch, files }), (e) => parseOk(e, 'The files could not be sent again.'), 'The files could not be sent again.'),
      ack: (batch) => landed(() => send({ op: 'ack', batch }), (e) => parseOk(e, 'The upload could not be closed.'), 'The upload could not be closed.'),
      rereadList: () => void queryClient.invalidateQueries({ predicate: (q) => isListQuery(q, REPOSITORY_LIST?.id) }),
    }
  }, [mutateAsync, queryClient])
}
