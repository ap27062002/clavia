// What the Repository's uploads share with the list screen (RepositoryUploads.tsx keeps them).
// A file of its own so the provider's file exports components only.
import { createContext, useContext, useEffect } from 'react'
import type { ImportLine, ImportSources, RepositoryImportSource, StatusAnswer } from '@/data/repositoryImport'

export type BatchPhase = 'sending' | 'checking' | 'done' | 'retrying'

/** One upload: one progress card (legal-repository-import.r.progress-is-one-card-per-batch). */
export interface UploadBatch {
  /** this page's own key for the card */
  key: string
  source: RepositoryImportSource
  /** how many files were chosen (the ones the Repository takes): the title's N */
  n: number
  /** how many chosen files were left out as not PDF, DOC or DOCX */
  skipped: number
  /** the server's batch, once the first part's add-files answers; later parts join it */
  batch: string
  /** 'sending': parts of the choice are still being sent or added (the batch's done is not final yet) */
  phase: BatchPhase
  /** bytes are still leaving the computer, or a sent part's add-files is on its way: leaving the
   *  page warns (add-from-device.r.leaving-while-files-are-sent) */
  sending: boolean
  /** lines the server does not hold: files still sending, refused before upload, or the uploader could not send */
  local: ImportLine[]
  status?: StatusAnswer
  /** closed while its files were still checked: hidden, and back once every file is checked */
  hidden: boolean
  /** add-files refused a part of the choice */
  error?: string
  /** the last status read failed: its reason shows until a read works again (the card keeps reading) */
  readError?: string
}

export interface UploadsApi {
  /** the uploader has started and Import is connected */
  ready: boolean
  /** the cards to draw, newest first */
  cards: UploadBatch[]
  sources: ImportSources
  choose: (files: File[]) => void
  close: (key: string) => void
  skip: (key: string) => void
  /** a group's Retry, or Retry all with no group label */
  retry: (key: string, groupLabel?: string) => void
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
