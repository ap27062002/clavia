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
}

/** A batch is processing until it ends or Cancel stops it: Upload is off (add-from-device.r.a-second-upload-while-one-runs). */
export const isProcessing = (b: UploadBatch | null | undefined) => !!b && b.phase !== 'done'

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
}

export interface UploadsHub {
  api: UploadsApi | null
  /** mounts the uploader: called by the Repository screen, so nobody else boots it */
  want: () => void
}

export const UploadsContext = createContext<UploadsHub | null>(null)

/** The uploads, for the Repository screen; `null` until the uploader is mounted, or with no provider. */
export function useRepositoryUploads(): UploadsApi | null {
  const hub = useContext(UploadsContext)
  const want = hub?.want
  useEffect(() => want?.(), [want])
  return hub?.api ?? null
}
