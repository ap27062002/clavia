// The Repository's own filtering of a SharePoint pick (legal-repository-import.add-from-connection,
// feat.repository-add.scope.add-from-drive): a picked file is taken when it is PDF, DOC or DOCX;
// a picked folder is opened one level in, and only its own PDF, DOC and DOCX children are taken
// (legal-repository-import.add-from-connection.r.what-a-folders-other-files-show) — a folder
// inside it, or any other file type, is left out and counted as skipped, never entered. A file
// that cannot be copied in is named apart so its row can read Not added · Could not be read, and
// the rest of the pick goes on (legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied).
//
// Pure given its network reads as `deps` (sharePoint.ts's own fetchPickedItem, fetchFolderChildren
// and downloadFile), so every rule is asserted in ./repositorySharePoint.test.ts.
import { isAcceptedFile } from './repositoryImport'
import { fulfilled, readDriveItem, type PickedFileMetadata, type PickedItem } from './sharePoint'

export interface RepositoryPickDeps {
  fetchItem: (item: PickedItem, token: string, signal: AbortSignal) => Promise<{ kind: 'file'; meta: PickedFileMetadata } | { kind: 'folder' } | { kind: 'other' }>
  fetchChildren: (item: PickedItem, token: string, signal: AbortSignal) => Promise<unknown[]>
  download: (metadata: PickedFileMetadata, signal: AbortSignal) => Promise<File>
}

export interface RepositoryPickResult {
  /** the files copied in, ready for the same uploader a device pick goes through */
  files: File[]
  /** folders, and files of another type, picked or found one level into a picked folder */
  skipped: number
  /** names that were PDF, DOC or DOCX but could not be copied in (Not added · Could not be read) */
  failed: string[]
}

/** The PDF, DOC and DOCX metadata this pick takes in, and how many other items it leaves out. */
export async function acceptedMetas(
  items: readonly PickedItem[],
  token: string,
  signal: AbortSignal,
  deps: Pick<RepositoryPickDeps, 'fetchItem' | 'fetchChildren'>,
): Promise<{ metas: PickedFileMetadata[]; skipped: number }> {
  let skipped = 0
  const metas: PickedFileMetadata[] = []
  for (const item of items) {
    if (signal.aborted) break
    let got: Awaited<ReturnType<RepositoryPickDeps['fetchItem']>>
    try {
      got = await deps.fetchItem(item, token, signal)
    } catch {
      // the item itself could not be read: nothing taken from it, and it is not a file we can
      // name apart as Not added either, so it is left out like any other item we cannot use
      skipped++
      continue
    }
    if (got.kind === 'file') {
      if (isAcceptedFile(got.meta.name)) metas.push(got.meta)
      else skipped++
      continue
    }
    if (got.kind === 'other') {
      skipped++
      continue
    }
    // a folder: only its immediate PDF, DOC and DOCX children are taken, one level in
    const children = await deps.fetchChildren(item, token, signal).catch(() => [] as unknown[])
    for (const child of children) {
      const meta = readDriveItem(child)
      if (meta && isAcceptedFile(meta.name)) metas.push(meta)
      else skipped++
    }
  }
  return { metas, skipped }
}

/** Downloads every accepted file; one that cannot be copied in is named apart, the rest go on. */
export async function downloadAccepted(
  metas: readonly PickedFileMetadata[],
  signal: AbortSignal,
  download: RepositoryPickDeps['download'],
): Promise<{ files: File[]; failed: string[] }> {
  const results = await Promise.allSettled(metas.map((m) => download(m, signal)))
  const files = fulfilled(results)
  const failed = metas.filter((_, i) => results[i]?.status === 'rejected').map((m) => m.name)
  return { files, failed }
}

/** One confirmed pick, from the picker's items to what the Repository's uploader takes in. */
export async function pickRepositoryFiles(
  items: readonly PickedItem[],
  token: string,
  signal: AbortSignal,
  deps: RepositoryPickDeps,
): Promise<RepositoryPickResult> {
  const { metas, skipped } = await acceptedMetas(items, token, signal, deps)
  if (signal.aborted || !metas.length) return { files: [], skipped, failed: [] }
  const { files, failed } = await downloadAccepted(metas, signal, deps.download)
  return { files, skipped, failed }
}
