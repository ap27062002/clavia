// The files on a message being written, as the enterprise chat's composer keeps them: each
// goes up the moment it is picked, shows its progress, can be removed or retried, and the
// message waits for every one (composerAttachments.ts has the rules).
import { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { useUppy } from '@unifyapps/app-builder-sdk/hooks/upload'
import { importWithReload } from '@/lib/lazyWithReload'
import {
  ACCEPTED_FILE_TYPES,
  ATTACHMENT_SCOPE,
  MAX_FILES,
  MAX_FILE_MB,
  checkFiles,
  folderNote,
  planFolders,
  sendHeld,
  skippedNote,
  toAttachment,
  uploadName,
  type MessageAttachment,
} from '@/data/composerAttachments'

const renamed = (f: File) => (uploadName(f.name) === f.name ? f : new File([f], uploadName(f.name), { type: f.type, lastModified: f.lastModified }))

export function useComposerAttachments() {
  const uppy = useUppy({
    accessScope: ATTACHMENT_SCOPE,
    allowedFileTypes: [...ACCEPTED_FILE_TYPES],
    maxFileSize: MAX_FILE_MB * 1024 * 1024,
    maxNumberOfFiles: MAX_FILES,
  })
  // a folder's zip, by its upload name: the note under it and the names it left out
  const [notes, setNotes] = useState<Record<string, { note: string; skipped?: string }>>({})

  const refuse = (refused: { name: string; reason: string }[]) => {
    for (const r of refused) toast.error(r.reason)
  }

  const addFiles = useCallback(
    (list: FileList | File[]) => {
      const { take, refused } = checkFiles([...list], uppy.files.length)
      refuse(refused)
      if (take.length) void uppy.addFiles(take.map(renamed)).catch(() => toast.error('Upload failed, please try again'))
    },
    [uppy],
  )

  const addFolder = useCallback(
    async (list: FileList | File[]) => {
      const plans = planFolders([...list])
      if (!plans.length) return
      const { default: JSZip } = await importWithReload(() => import('jszip'))
      const zips: File[] = []
      const made: Record<string, { note: string; skipped?: string }> = {}
      for (const p of plans) {
        try {
          const zip = new JSZip()
          for (const { path, file } of p.files) zip.file(path, file)
          // stored, not compressed, as the enterprise chat's fflate zip
          const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' })
          const name = uploadName(`${p.folder}.zip`)
          zips.push(new File([blob], name, { type: 'application/zip' }))
          made[name] = { note: folderNote(p.files.length, p.skipped.length), skipped: skippedNote(p.skipped) }
        } catch {
          // a folder that cannot be zipped is left out, as there
        }
      }
      const { take, refused } = checkFiles(zips, uppy.files.length)
      refuse(refused)
      if (!take.length) return
      setNotes((n) => ({ ...n, ...made }))
      void uppy.addFiles(take).catch(() => toast.error('Upload failed, please try again'))
    },
    [uppy],
  )

  const attachments = useMemo(
    () => uppy.files.map(toAttachment).filter((a): a is MessageAttachment => !!a),
    [uppy.files],
  )

  return {
    files: uppy.files,
    notes,
    attachments,
    held: sendHeld(uppy.files),
    isUploading: uppy.isUploading,
    slotsLeft: MAX_FILES - uppy.files.length,
    addFiles,
    addFolder,
    remove: uppy.removeFile,
    retry: uppy.retryFile,
    clear: () => {
      uppy.clearFiles()
      setNotes({})
    },
  }
}
