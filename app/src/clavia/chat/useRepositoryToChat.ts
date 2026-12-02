// The composer's Repository add: the picked documents are copied into chat storage on the server
// (`Legal Repository | Copy To Chat`, data/repositoryPicker.ts) and land as the same chips an
// upload makes, with nothing downloaded into the browser. While the copy runs the composer holds
// Send (`fetchingRepo`); the documents it could not copy are named in one toast.
// Book: chat-thread.attach-context.r.every-attachment-is-the-same-chip.
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { failureMessage } from '@/data/callable'
import { copyFailedNote, useRepositoryCopyToChat } from '@/data/repositoryPicker'

export function useRepositoryToChat(addUploaded: (files: readonly UploadedFile[]) => number, done: () => void) {
  const copy = useRepositoryCopyToChat()
  const [fetchingRepo, setFetchingRepo] = useState(0)
  // a Repository add still being copied when its box goes away adds nothing
  // (chat-thread.attach-context.k.fetch-after-box-gone)
  const gone = useRef(false)
  useEffect(() => {
    gone.current = false
    return () => {
      gone.current = true
    }
  }, [])

  const addFromRepository = async (docIds: string[]) => {
    if (!docIds.length) return
    setFetchingRepo(docIds.length)
    try {
      const { files, failed } = await copy(docIds)
      if (gone.current) return
      const n = files.length ? addUploaded(files) : 0
      if (n > 1) toast(`${n} files attached`)
      if (failed.length) toast.error(copyFailedNote(failed))
    } catch (failure) {
      if (gone.current) return
      toast.error(failureMessage(failure, 'The Repository documents could not be added.'))
    } finally {
      if (!gone.current) {
        setFetchingRepo(0)
        done()
      }
    }
  }

  return { fetchingRepo, addFromRepository }
}
