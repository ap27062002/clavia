// The files on a message being written, as the enterprise chat's composer keeps them: each
// goes up the moment it is picked, shows its progress, can be removed or retried, and the
// message waits for every one (composerAttachments.ts has the rules). A file already in chat
// storage (a Repository document or a cloud drive's file, copied on the server) joins them with no
// upload. Both kinds live in one list here: one count of slots, one size rule, one Remove, one clear
// on send, and Send held while any of them is still going up or still being copied.
import { useCallback, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useUppy, type UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { importWithReload } from '@/lib/lazyWithReload'
import {
  ATTACHMENT_SCOPE,
  MAX_FILES,
  MAX_FILE_MB,
  checkFiles,
  folderNote,
  landCopies,
  pendingChip,
  planFolders,
  sendHeld,
  skippedNote,
  toAttachment,
  uploadName,
  type MessageAttachment,
} from '@/data/composerAttachments'
import type { CopiedFile } from '@/data/cloudDrives'

let next = 0
const chipId = () => `stored-${Date.now().toString(36)}-${++next}`

const renamed = (f: File) => (uploadName(f.name) === f.name ? f : new File([f], uploadName(f.name), { type: f.type, lastModified: f.lastModified }))

export function useComposerAttachments() {
  const uppy = useUppy({
    accessScope: ATTACHMENT_SCOPE,
    maxFileSize: MAX_FILE_MB * 1024 * 1024,
    maxNumberOfFiles: MAX_FILES,
  })
  // a folder's zip, by its upload name: the note under it and the names it left out
  const [notes, setNotes] = useState<Record<string, { note: string; skipped?: string }>>({})
  // files the server already put in chat storage, or is still copying there: no upload, so not Uppy's
  const [copied, setCopied] = useState<UploadedFile[]>([])
  const attached = uppy.files.length + copied.length
  // read when a copy answers, which can be after other files came in
  const attachedNow = useRef(attached)
  attachedNow.current = attached
  const copiedNow = useRef(copied)
  copiedNow.current = copied

  const refuse = (refused: { name: string; reason: string }[]) => {
    for (const r of refused) toast.error(r.reason)
  }

  const addFiles = useCallback(
    (list: FileList | File[]): number => {
      const { take, refused } = checkFiles([...list], attachedNow.current)
      refuse(refused)
      if (take.length) void uppy.addFiles(take.map(renamed)).catch(() => toast.error('Upload failed, please try again'))
      return take.length
    },
    [uppy],
  )

  /** Files already up (the server's copy of a Repository document): chips at once, under the same count and size rules. */
  const addUploaded = useCallback(
    (list: readonly UploadedFile[]): number => {
      const { take, refused } = checkFiles(list.map((f) => ({ ...f, file: f })), attachedNow.current)
      refuse(refused)
      if (take.length) setCopied((was) => [...was, ...take.map((t) => t.file)])
      return take.length
    },
    [],
  )

  /**
   * Holds a chip for each name while its copy runs (a cloud drive's file), under the same count:
   * past it, the rest are refused together. Answers the held ids, in order, one per name taken.
   */
  const holdUploadedFiles = useCallback((names: readonly string[]): string[] => {
    const { take, refused } = checkFiles(names.map((name) => ({ name, size: 0, type: '' })), attachedNow.current)
    refuse(refused.slice(0, 1))
    const chips = take.map((t) => pendingChip(chipId(), t.name))
    // counted at once, so a second pick before this one renders cannot pass the count
    attachedNow.current += chips.length
    if (chips.length) setCopied((was) => [...was, ...chips])
    return chips.map((c) => c.id)
  }, [])
  /**
   * Puts finished copies in their held chips; a copy over the size rule is refused in the disk
   * upload's words and its chip dropped. A chip removed meanwhile stays removed. Answers how many landed.
   */
  const addUploadedFiles = useCallback((done: readonly { id: string; file: CopiedFile; name: string }[]): number => {
    const { land, refused } = landCopies(copiedNow.current, done)
    refuse(refused)
    const by = new Map(land.map((f) => [f.id, f]))
    const gone = new Set(refused.map((r) => r.id))
    setCopied((was) => was.filter((f) => !gone.has(f.id)).map((f) => by.get(f.id) ?? f))
    return land.length
  }, [])
  /** Lets go of held chips whose copy failed or was stopped. */
  const dropUploadedFiles = useCallback((ids: readonly string[]) => {
    const gone = new Set(ids)
    setCopied((was) => was.filter((f) => !gone.has(f.id)))
  }, [])

  const addFolder = useCallback(
    async (list: FileList | File[]) => {
      const { loose, folders: plans } = planFolders([...list])
      if (!plans.length && !loose.length) return
      const zips: File[] = loose.map(renamed)
      const made: Record<string, { note: string; skipped?: string }> = {}
      const { default: JSZip } = plans.length ? await importWithReload(() => import('jszip')) : { default: undefined }
      for (const p of plans) {
        try {
          const zip = new JSZip!()
          // no folder entries of their own, as fflate writes none
          for (const { path, file } of p.files) zip.file(path, file, { createFolders: false })
          // stored, not compressed, as the enterprise chat's fflate zip (level 0)
          const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' })
          const name = uploadName(`${p.folder}.zip`)
          zips.push(new File([blob], name, { type: 'application/zip' }))
          made[name] = { note: folderNote(p.files.length, p.skipped.length), skipped: skippedNote(p.skipped) }
        } catch {
          // a folder that cannot be zipped is left out, as there
        }
      }
      const { take, refused } = checkFiles(zips, attachedNow.current)
      refuse(refused)
      if (!take.length) return
      setNotes((n) => ({ ...n, ...made }))
      void uppy.addFiles(take).catch(() => toast.error('Upload failed, please try again'))
    },
    [uppy],
  )

  const files = useMemo(() => (copied.length ? [...uppy.files, ...copied] : uppy.files), [uppy.files, copied])
  const attachments = useMemo(
    () => files.map(toAttachment).filter((a): a is MessageAttachment => !!a),
    [files],
  )

  return {
    files,
    notes,
    attachments,
    held: sendHeld(files),
    isUploading: uppy.isUploading || copied.some((f) => f.status === 'uploading'),
    slotsLeft: MAX_FILES - attached,
    addFiles,
    addFolder,
    addUploaded,
    holdUploadedFiles,
    addUploadedFiles,
    dropUploadedFiles,
    remove: (id: string) => {
      if (copied.some((f) => f.id === id)) setCopied((was) => was.filter((f) => f.id !== id))
      else uppy.removeFile(id)
    },
    retry: uppy.retryFile,
    clear: () => {
      uppy.clearFiles()
      setCopied([])
      setNotes({})
    },
  }
}
