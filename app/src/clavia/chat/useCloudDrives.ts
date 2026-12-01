// Google Drive, OneDrive and Dropbox in the composer's Add menu: each row's state, the picker
// that is open, and the copy of what was picked into chat storage (data/cloudDrives.ts). Every
// copy lands as the same chip as an upload, with no second upload (useComposerAttachments.ts), several
// at once with a count toast (chat-thread.attach-context.r.every-attachment-is-the-same-chip).
// Each drive is the ORGANIZATION's one connection, as SharePoint is
// (dec.2026-12-01.the-drives-are-the-organizations-connections): its state is the organization
// status Settings › Connectors draws, and a drive not connected opens Settings › Connectors on that
// drive's row, as Connect SharePoint does. No connection id is ever sent.
import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import { useOrganizationConnections } from '@/data/organizationConnections'
import {
  CLOUD_APPS,
  CLOUD_CONNECTOR,
  CLOUD_TEXT,
  cloudFailure,
  cloudRowState,
  copyFailureToast,
  useCloudCopyFile,
  type CloudApp,
  type CloudRow,
  type CloudRowState,
} from '@/data/cloudDrives'
import type { useComposerAttachments } from '@/clavia/chat/useComposerAttachments'

type Chips = Pick<ReturnType<typeof useComposerAttachments>, 'holdUploadedFiles' | 'addUploadedFiles' | 'dropUploadedFiles'>

/** `enabled`: the Add menu is open; nothing is read before it opens. */
export function useCloudDrives(enabled: boolean, chips: Chips) {
  const status = useOrganizationConnections(enabled)
  const copy = useCloudCopyFile()
  const openSettings = useSettingsModal((s) => s.open)
  const [open, setOpen] = useState<CloudApp | null>(null)

  const rows = CLOUD_APPS.map((app) => ({
    app,
    state: cloudRowState(app, status),
    reason: CLOUD_TEXT.readFailed,
  }))
  // `reason` is the title a row shows when its state cannot be read; the row only draws it while
  // DRIVE_ROWS_ENABLED (CloudFilePicker.tsx), so flipping the flag restores it with the rest

  const pick = useCallback(
    (app: CloudApp, state: CloudRowState) => {
      // never a connect page here: Settings › Connectors, on this drive's row, as Connect SharePoint does
      if (state === 'connect') openSettings('connectors', CLOUD_CONNECTOR[app])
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
      // all at once; each held chip shows its spinner and holds Send until it lands
      const tries = await Promise.allSettled(picked.map((r) => copy(app, r)))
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
    [copy, holdUploadedFiles, addUploadedFiles, dropUploadedFiles],
  )

  return {
    rows,
    open,
    pick,
    close: () => setOpen(null),
    addPicked,
  }
}
