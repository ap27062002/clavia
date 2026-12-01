// Google Drive, OneDrive and Dropbox in the composer's Add menu: each row's state, the picker
// that is open, and the copy of what was picked into chat storage (data/cloudDrives.ts). Every
// copy lands as the same chip as an upload, with no second upload (useComposerAttachments.ts), several
// at once with a count toast (chat-thread.attach-context.r.every-attachment-is-the-same-chip).
// A service not connected opens Settings › Connectors, as Connect SharePoint does.
import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import {
  CLOUD_APPS,
  CLOUD_TEXT,
  cloudFailure,
  cloudRowState,
  copyFailureToast,
  useCloudConnections,
  useCloudCopyFile,
  type CloudApp,
  type CloudRow,
  type CloudRowState,
} from '@/data/cloudDrives'
import type { useComposerAttachments } from '@/clavia/chat/useComposerAttachments'

type Chips = Pick<ReturnType<typeof useComposerAttachments>, 'holdUploadedFiles' | 'addUploadedFiles' | 'dropUploadedFiles'>

/** `enabled`: the Add menu is open; nothing is read before it opens. */
export function useCloudDrives(enabled: boolean, chips: Chips) {
  const status = useCloudConnections(enabled)
  const copy = useCloudCopyFile()
  const openSettings = useSettingsModal((s) => s.open)
  const [open, setOpen] = useState<CloudApp | null>(null)

  const rows = CLOUD_APPS.map((app) => ({
    app,
    state: cloudRowState({ loading: status.loading, failed: status.failed, service: status.service(app) }),
    reason: status.reason,
  }))

  const pick = useCallback(
    (app: CloudApp, state: CloudRowState) => {
      // never a connect page here: Settings › Connectors, where SharePoint's Connect goes
      if (state === 'connect') openSettings('connectors')
      else if (state === 'add') setOpen(app)
    },
    [openSettings],
  )

  // copies still running when the box goes away stop and add nothing
  const live = useRef(new Set<AbortController>())
  useEffect(() => {
    const all = live.current
    return () => all.forEach((c) => c.abort())
  }, [])

  const { holdUploadedFiles, addUploadedFiles, dropUploadedFiles } = chips
  const addPicked = useCallback(
    async (app: CloudApp, all: readonly CloudRow[]) => {
      if (!all.length) return
      // past the box's count the rest are refused, with its toast, and not copied
      const ids = holdUploadedFiles(all.map((r) => r.name))
      const picked = all.slice(0, ids.length)
      if (!picked.length) return
      const stop = new AbortController()
      live.current.add(stop)
      const connectionId = status.service(app)?.connectionId
      // all at once; each held chip shows its spinner and holds Send until it lands
      const tries = await Promise.allSettled(picked.map((r) => copy(app, r, connectionId)))
      live.current.delete(stop)
      if (stop.signal.aborted) return
      const done = tries.flatMap((t, i) => (t.status === 'fulfilled' ? [{ id: ids[i]!, file: t.value, name: picked[i]!.name }] : []))
      const failed = tries.flatMap((t, i) =>
        t.status === 'rejected' ? [{ id: ids[i]!, name: picked[i]!.name, words: cloudFailure(t.reason, app, CLOUD_TEXT.copyFailed).words }] : [],
      )
      // a copy over the size rule is refused there, in the disk upload's words
      const landed = done.length ? addUploadedFiles(done) : 0
      if (failed.length) {
        dropUploadedFiles(failed.map((f) => f.id))
        toast.error(copyFailureToast(failed))
      }
      if (landed > 1) toast(CLOUD_TEXT.added(landed))
    },
    [copy, holdUploadedFiles, addUploadedFiles, dropUploadedFiles, status.service],
  )

  return {
    rows,
    open,
    account: open ? status.service(open)?.account : undefined,
    connectionId: open ? status.service(open)?.connectionId : undefined,
    /** a service's connection, for its recent files in New Chat's drive submenu */
    connectionOf: (app: CloudApp) => status.service(app)?.connectionId,
    pick,
    close: () => setOpen(null),
    addPicked,
  }
}
