// What the Repository's uploads share with the list screen (RepositoryUploads.tsx keeps them).
// A file of its own so the provider's file exports components only.
import { createContext, useContext, useEffect } from 'react'
import type { ImportLine, ImportSources, RepositoryImportSource, StatusAnswer } from '@/data/repositoryImport'

/** 'sending': parts of the choice are still being sent or added (the batch's done is not final
 *  yet); 'cancelling': Cancel was pressed and the server not yet answered */
export type BatchPhase = 'sending' | 'checking' | 'cancelling' | 'done'

/** One upload: the corner card (legal-repository-import.r.progress-is-one-card-per-batch). */
export interface UploadBatch {
  /** this page's own key for the card */
  key: string
  source: RepositoryImportSource
  /** how many files were chosen (the ones the Repository takes), or Retry all sent: the title's N */
  n: number
  /** how many chosen files were left out as not PDF, DOC or DOCX */
  skipped: number
  /** the server's batch, once the first part's add-files answers; later parts join it */
  batch: string
  phase: BatchPhase
  /** bytes are still leaving the computer, or a sent part's add-files is on its way: leaving the
   *  page warns (add-from-device.r.leaving-while-files-are-sent) */
  sending: boolean
  /** lines the server does not hold: files still sending, refused before upload, or the uploader could not send */
  local: ImportLine[]
  status?: StatusAnswer
  /** files retried from Upload details whose result the server has not yet given: a spinner */
  pending: string[]
  /** add-files refused a part of the choice */
  error?: string
  /** the last status read failed: its reason shows until a read works again (the card keeps reading) */
  readError?: string
  /** hidden with its × (legal-repository-import.r.hiding-the-card): the card draws nothing until
   *  the batch ends and its notice is closed; a refused part or a minute of failed reads brings it back */
  hidden?: boolean
  /** a status read asked for after every part was sent has landed, so its total counts the
   *  whole choice (batchN); a read asked for while parts were still sent may land later and hold
   *  only some of them */
  counted?: boolean
}

/** The upload notice: one per server batch, raised when this page watched the batch end out of
 *  the card's sight (legal-repository-import.r.the-upload-notice). */
export interface UploadNotice {
  /** the card it points to */
  key: string
  batch: string
}

/** A batch is processing until it ends or Cancel stops it: Upload is off (add-from-device.r.a-second-upload-while-one-runs). */
export const isProcessing = (b: UploadBatch | null | undefined) => !!b && b.phase !== 'done'

/**
 * The card's N. Until a status read asked for after every part was sent has landed (`counted`),
 * the server's total may hold only the parts added so far, so N is the files chosen in this tab
 * (a total of 4 or 5 of 9 must not show "Uploading 4 files"). From then on N comes from the latest
 * status read, so a file whose document was deleted drops out
 * (dec.2026-11-17.the-upload-card-counts-from-its-latest-read). A card rebuilt after a reload has
 * no chosen count (n 0), so the server's total names it; a card switched to another upload keeps its
 * count until that upload's first read lands (never "Uploading 0 files").
 */
export const batchN = (b: UploadBatch): number => (b.counted ? b.status?.total || b.n : b.n || b.status?.total || 0)

export interface UploadsApi {
  /** the uploader has started and Import is connected */
  ready: boolean
  /** the one card in the corner, or null */
  card: UploadBatch | null
  sources: ImportSources
  /** answers whether an upload started (some chosen file is PDF, DOC or DOCX) */
  choose: (files: File[]) => boolean
  /** a SharePoint or Google Drive pick, already downloaded and filtered by its own source
   *  (repositorySharePoint.ts): answers whether an upload started */
  importFrom: (source: RepositoryImportSource, files: File[], skipped: number, failed: string[]) => boolean
  cancel: (key: string) => void
  /** Close on the finished card */
  close: (key: string) => void
  /** a file's retry icon, or a reason's Retry: these files, in the same batch */
  retry: (key: string, names: string[]) => void
  /** Retry all: these files, as a new batch the card moves to */
  retryAll: (key: string, names: string[]) => void
  /** the running card's ×: hides it until the batch ends; it sends no call, so nothing is
   *  cancelled, closed or acked (hp.x-must-not-ack) */
  hide: (key: string) => void
  /** the upload notice, or null */
  notice: UploadNotice | null
  /** the notice's ×: the finished card shows on the Repository list, now or the next time */
  closeNotice: () => void
  /** the notice's status: the notice closes and the finished card shows (the link opens the list) */
  openStatus: () => void
}

export interface UploadsHub {
  api: UploadsApi | null
  /** mounts the uploader: called by the Repository screen; the provider also boots it by itself
   *  while this tab holds a batch it watches (readWatch) */
  want: () => void
  /** the Repository list is on screen (true) or gone (false): the card is in sight there unless hidden */
  onList: (on: boolean) => void
}

export const UploadsContext = createContext<UploadsHub | null>(null)

/** The uploads, for the Repository screen; `null` until the uploader is mounted, or with no provider. */
export function useRepositoryUploads(): UploadsApi | null {
  const hub = useContext(UploadsContext)
  const want = hub?.want
  useEffect(() => want?.(), [want])
  return hub?.api ?? null
}

/**
 * Called by the Repository list only, on its own route: while it is mounted the card is in sight
 * unless hidden, also under Upload details, so a batch that ends there turns the card and raises no
 * notice. A document's details page is another route and does not call it, so a batch that ends
 * there raises the notice (hp.document-page-is-not-the-list, check.k.end-under-upload-details).
 */
export function useUploadsListInSight(): void {
  const onList = useContext(UploadsContext)?.onList
  useEffect(() => {
    if (!onList) return
    onList(true)
    return () => onList(false)
  }, [onList])
}

// ─── What this browser tab keeps of a running batch ───────────────────────────
// The server batch's id and a yes/no hide flag, no file name, in this tab's session storage only
// (o.01, hp.hide-and-notice-keyed-by-batch): a reload of any page but the Repository list keeps a
// hidden card hidden until the batch ends (r.hiding-the-card), and any Shell page of this tab boots the uploads to watch the batch's end
// (hp.notice-needs-a-watcher-on-every-shell-page). Each browser tab has its own (hp.two-browser-tabs).
// It goes when the batch ends, on Cancel and on Close. Storage may be missing or refuse a write
// (a private window): the page then works as before, without surviving a reload.

export interface Watched {
  batch: string
  hidden: boolean
}

export const WATCH_KEY = 'lb.repository-upload.watch'

export function readWatch(): Watched | null {
  try {
    const raw = sessionStorage.getItem(WATCH_KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as Partial<Watched> | null
    return v && typeof v.batch === 'string' && v.batch ? { batch: v.batch, hidden: v.hidden === true } : null
  } catch {
    return null
  }
}

export function writeWatch(w: Watched): void {
  try {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: w.batch, hidden: w.hidden }))
  } catch {
    // no storage: the hide holds until a reload only
  }
}

/** The last batch this tab closed with the finished card's Close: a reload that beats the ack
 *  call does not bring that card back here. The server is told nothing new. */
export const CLOSED_KEY = 'lb.repository-upload.closed'

export function readClosed(): string {
  try {
    return sessionStorage.getItem(CLOSED_KEY) ?? ''
  } catch {
    return ''
  }
}

export function writeClosed(batch: string): void {
  try {
    sessionStorage.setItem(CLOSED_KEY, batch)
  } catch {
    // no storage: a reload before the ack lands may show the card once more
  }
}

export function clearWatch(): void {
  try {
    sessionStorage.removeItem(WATCH_KEY)
  } catch {
    // nothing kept
  }
}
