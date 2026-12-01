// Google Drive, OneDrive and Dropbox in the composer's Add menu (feat.chat-composer,
// chat-thread.attach-context.r.every-attachment-is-the-same-chip), through three automations
// (backend/docs/features/chat-input, ledger-cloud.json):
//   `LB | Cloud Connections` — which of the three the caller has connected, and the account;
//   `LB | Cloud List Files` — one page of a folder, or of a search, folders first;
//   `LB | Cloud Copy File` — copies one picked file into chat storage and answers its stored link,
//   so the file lands as a chip with no second upload from the browser.
// Only the caller's own connections are read, as the enterprise chat's pickers do.
import { useQuery } from '@tanstack/react-query'
import { useCallback } from 'react'
import { failureMessage, failureResult, useCallable, type AutomationOutcome } from './callable'
import { LB_CLOUD_CONNECTIONS, LB_CLOUD_COPY_FILE, LB_CLOUD_LIST_FILES } from './callables'
import { fileTypeName } from './composerAttachments'
import { formatDay } from './repository'

export type CloudApp = 'gdrive' | 'microsoft_onedrive' | 'dropbox'

/** The order the PRD lists them in, after SharePoint. */
export const CLOUD_APPS: readonly CloudApp[] = ['gdrive', 'microsoft_onedrive', 'dropbox']

export const CLOUD_NAME: Record<CloudApp, string> = {
  gdrive: 'Google Drive',
  microsoft_onedrive: 'OneDrive',
  dropbox: 'Dropbox',
}

/** One page of a list; the server caps it. */
export const CLOUD_PAGE_SIZE = 30
/** The largest file a copy takes, in MB (the composer's own upload limit). */
export const CLOUD_MAX_FILE_MB = 50

export const CLOUD_TEXT = {
  add: (app: CloudApp) => CLOUD_NAME[app],
  connect: (app: CloudApp) => `Connect ${CLOUD_NAME[app]}`,
  unavailable: (app: CloudApp) => `${CLOUD_NAME[app]} isn’t available`,
  readFailed: 'The connected drives could not be checked.',
  listFailed: 'The files could not be read.',
  copyFailed: 'The file could not be added.',
  myFiles: 'My files',
  searchResults: 'Search results',
  search: (app: CloudApp) => `Search ${CLOUD_NAME[app]}`,
  loading: 'Loading files…',
  empty: 'This folder is empty.',
  noMatch: (q: string) => `No files match “${q}”.`,
  tryAgain: 'Try again',
  loadMore: 'Load more',
  cancel: 'Cancel',
  confirm: (n: number) => (n > 1 ? `Add ${n} to chat` : 'Add to chat'),
  count: (n: number, more: boolean) => `${n}${more ? '+' : ''} ${n === 1 && !more ? 'item' : 'items'}`,
  picked: (n: number) => `${n} selected`,
  /** the foot's one line, as the prototype's: what is picked once anything is, else the count */
  foot: (picked: number, items: number, more: boolean) => (picked ? `${picked} selected` : `${items}${more ? '+' : ''} ${items === 1 && !more ? 'item' : 'items'}`),
  tooMany: (n: number) => `You can add ${n} more ${n === 1 ? 'file' : 'files'} to this message.`,
  folder: 'Folder',
  adding: (n: number) => `Adding ${n} ${n === 1 ? 'file' : 'files'}…`,
  added: (n: number) => `${n} files attached`,
} as const

// ─── answers ──────────────────────────────────────────────────────────────

export interface CloudService {
  appName?: string
  connected?: boolean
  connectionId?: string
  account?: string
}
interface ConnectionsAnswer extends AutomationOutcome {
  services?: CloudService[]
}

export interface CloudFileRaw {
  id?: string
  name?: string
  mimeType?: string | null
  driveId?: string | null
  size?: number | null
  modifiedAt?: string | null
  isFolder?: boolean
  exportMimeType?: string | null
}
interface ListAnswer extends AutomationOutcome {
  reason?: string
  errorCode?: string
  account?: string
  files?: CloudFileRaw[]
  hasMore?: boolean
  cursor?: string | null
}
interface ListInput {
  appName: CloudApp
  connectionId?: string
  search?: string
  folderId?: string
  cursor?: string
  pageSize?: number
  /** only files, newest first, at most `limit`, in the same answer shape (the Add menu's drive submenu) */
  recent?: boolean
  limit?: number
}

/** What Copy File answers for the stored copy. */
export interface CopiedFile {
  name?: string
  link?: string
  source?: string
  sourceType?: string
  mimeType?: string
  size?: number
  fileType?: string
}
interface CopyAnswer extends AutomationOutcome {
  reason?: string
  errorCode?: string
  file?: CopiedFile
}
interface CopyInput {
  appName: CloudApp
  connectionId?: string
  file: { id: string; name: string; driveId?: string; exportMimeType?: string }
  maxFileSizeInMB: number
}

// ─── pure mapping ─────────────────────────────────────────────────────────

/** A row as the picker draws it. */
export interface CloudRow {
  id: string
  name: string
  isFolder: boolean
  /** plain grey words: Folder, Microsoft Word, PDF… */
  typeText: string
  /** the day it was last changed, or "—" */
  modified: string
  driveId?: string
  exportMimeType?: string
}

/** One listed file as a picker row; a row with no id is dropped. */
export function toCloudRow(raw: CloudFileRaw): CloudRow | null {
  const id = raw.id?.toString()
  if (!id) return null
  const name = raw.name?.trim() || 'Untitled'
  const isFolder = raw.isFolder === true
  return {
    id,
    name,
    isFolder,
    typeText: isFolder ? CLOUD_TEXT.folder : fileTypeName(name, raw.mimeType ?? '') || 'File',
    modified: formatDay(raw.modifiedAt ?? null),
    ...(raw.driveId ? { driveId: raw.driveId } : {}),
    ...(raw.exportMimeType ? { exportMimeType: raw.exportMimeType } : {}),
  }
}

/** A page's rows, folders first, each kind in the order the service gave. */
export function toCloudRows(files: readonly CloudFileRaw[] | undefined): CloudRow[] {
  const rows = (files ?? []).map(toCloudRow).filter((r): r is CloudRow => !!r)
  return [...rows.filter((r) => r.isFolder), ...rows.filter((r) => !r.isFolder)]
}

/** Pages joined in order, a row the service repeats across pages kept once. */
export function joinCloudPages(prev: readonly CloudRow[], next: readonly CloudRow[]): CloudRow[] {
  const seen = new Set(prev.map((r) => r.id))
  return [...prev, ...next.filter((r) => !seen.has(r.id))]
}

/** What Copy File is sent for one picked row. */
export function copyInputOf(row: CloudRow): CopyInput['file'] {
  return {
    id: row.id,
    name: row.name,
    ...(row.driveId ? { driveId: row.driveId } : {}),
    ...(row.exportMimeType ? { exportMimeType: row.exportMimeType } : {}),
  }
}

/**
 * An automation's errorCode in plain words, for a person. The automation's own message is used
 * only for a code we do not know, and then only when it reads as a sentence.
 */
export function cloudErrorWords(errorCode: string | undefined, app: CloudApp, message?: string): string {
  const name = CLOUD_NAME[app]
  switch (errorCode) {
    case 'TOO_LARGE':
      return `It is larger than ${CLOUD_MAX_FILE_MB} MB.`
    case 'EXPORT_TOO_LARGE':
      return 'Google can’t export a file this large.'
    case 'NOT_FOUND':
      return 'It was not found. It may have been moved or deleted.'
    case 'CONNECTION_NOT_FOUND':
      return `${name} is not connected.`
    case 'RECONNECT_NEEDED':
      return `${name} needs to be signed in again.`
    case 'NOT_SUPPORTED':
      return `${name} can’t be used here.`
    case 'BAD_CURSOR':
      return 'The list changed. Try again.'
    case 'COPY_FAILED':
      return `${name} didn’t send the file.`
    case 'LIST_FAILED':
      return `${name} didn’t answer.`
    default:
      return message?.trim() || `${name} returned an error.`
  }
}

/** The toast for picked files that did not arrive: one names the file, several are counted. */
export function copyFailureToast(failures: readonly { name: string; words: string }[]): string {
  if (!failures.length) return ''
  if (failures.length === 1) return `${failures[0]!.name} could not be added. ${failures[0]!.words}`
  const same = failures.every((f) => f.words === failures[0]!.words)
  return `${failures.length} files could not be added.${same ? ` ${failures[0]!.words}` : ''}`
}

/** The menu row one service calls for. */
export type CloudRowState = 'loading' | 'add' | 'connect' | 'unavailable'

export function cloudRowState(s: { loading: boolean; failed: boolean; service: CloudService | undefined }): CloudRowState {
  if (s.loading) return 'loading'
  if (s.failed) return 'unavailable'
  return s.service?.connected ? 'add' : 'connect'
}

/** A refusal's errorCode and words, or the network layer's words. */
export function cloudFailure(failure: unknown, app: CloudApp, fallback: string): { code?: string; words: string } {
  const out = failureResult<AutomationOutcome & { errorCode?: string }>(failure)
  if (out) return { code: out.errorCode || undefined, words: cloudErrorWords(out.errorCode || undefined, app, out.message) }
  return { words: failureMessage(failure, fallback) }
}

// ─── the calls ────────────────────────────────────────────────────────────

/** `enabled`: the Add menu is open; nothing is read before it opens. */
export function useCloudConnections(enabled: boolean) {
  const { call } = useCallable<ConnectionsAnswer, Record<string, never>>(LB_CLOUD_CONNECTIONS, CLOUD_TEXT.readFailed)
  const status = useQuery({
    queryKey: ['cloud-connections'],
    enabled,
    staleTime: 0,
    retry: 1,
    queryFn: () => call({}),
  })
  const service = (app: CloudApp) => status.data?.services?.find((s) => s.appName === app)
  return {
    loading: status.isPending && status.fetchStatus !== 'idle',
    failed: status.isError,
    reason: status.isError ? failureMessage(status.error, CLOUD_TEXT.readFailed) : undefined,
    service,
  }
}

export interface CloudPage {
  rows: CloudRow[]
  account?: string
  hasMore: boolean
  cursor?: string
}

/** One page of a folder (no folderId: the top), or of a search. */
export function useCloudListFiles() {
  const { call } = useCallable<ListAnswer, ListInput>(LB_CLOUD_LIST_FILES, CLOUD_TEXT.listFailed)
  const list = useCallback(
    async (input: ListInput): Promise<CloudPage> => {
      const out = await call({ pageSize: CLOUD_PAGE_SIZE, ...input })
      return {
        rows: toCloudRows(out.files),
        account: out.account || undefined,
        hasMore: out.hasMore === true && !!out.cursor,
        cursor: out.cursor || undefined,
      }
    },
    [call],
  )
  return list
}

/** How many recent files a drive's submenu in the Add menu lists. */
export const CLOUD_RECENT_LIMIT = 3

/** What `LB | Cloud List Files` is sent for a drive's most recent files. */
export function recentListInput(app: CloudApp, connectionId?: string): ListInput {
  return { appName: app, ...(connectionId ? { connectionId } : {}), recent: true, limit: CLOUD_RECENT_LIMIT }
}

/**
 * A connected drive's most recent files, for its submenu in the Add menu, read once the submenu
 * opens (`enabled`). Folders are left out here too, in case the list answers some.
 */
export function useRecentCloudFiles(app: CloudApp | null, connectionId: string | undefined, enabled: boolean) {
  const list = useCloudListFiles()
  return useQuery({
    queryKey: ['cloud-recent', app, connectionId ?? ''],
    enabled: enabled && !!app,
    staleTime: 30_000,
    retry: 0,
    queryFn: async () => (await list(recentListInput(app!, connectionId))).rows,
  })
}

/** Copies one picked file into chat storage; answers the stored copy. */
export function useCloudCopyFile() {
  const { call } = useCallable<CopyAnswer, CopyInput>(LB_CLOUD_COPY_FILE, CLOUD_TEXT.copyFailed)
  return useCallback(
    async (app: CloudApp, row: CloudRow, connectionId?: string): Promise<CopiedFile> => {
      const out = await call({
        appName: app,
        ...(connectionId ? { connectionId } : {}),
        file: copyInputOf(row),
        maxFileSizeInMB: CLOUD_MAX_FILE_MB,
      })
      if (!out.file?.link) throw Object.assign(new Error(CLOUD_TEXT.copyFailed), { result: { success: false, errorCode: 'COPY_FAILED' } })
      return out.file
    },
    [call],
  )
}
