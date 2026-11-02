// Delete a playbook the prototype's way: gone from the screen at once, "Deleted
// “name”" with Undo for six seconds, and the delete automation sent only when
// the six seconds run out. The queue itself is pendingDelete.ts; this is the
// screen half — the row's slide out, the toasts, and reading the result.
//
// The result still has to be read. The archive automation answers `success:
// true` with `downgraded_to: "archive"` when the playbook was published or a contract
// cites it, so the row comes back (archived) and the toast says so — the first
// "Deleted" would otherwise be a lie someone acts on.
import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'

import { ENTITY, failureMessage, type ArchiveResult } from '@/data'
import {
  hiddenPlaybooks,
  hidePlaybook,
  scheduleDelete,
  showPlaybook,
  subscribeHidden,
  undoDelete,
  UNDO_MS,
} from '@/clavia/playbooks/pendingDelete'

/** The playbooks waiting out their Undo, for a list to leave out. */
export function useHiddenPlaybooks() {
  return useSyncExternalStore(subscribeHidden, hiddenPlaybooks, hiddenPlaybooks)
}

/** The list row a playbook is drawn in, found by the marker its name cell carries. */
export function playbookRow(key: string) {
  return document.querySelector(`[data-pb-key="${CSS.escape(key)}"]`)?.closest<HTMLElement>('.pb-row') ?? null
}

/** The prototype's pbLeave: pin the height (`auto` will not transition), then collapse it. */
const LEAVE_MS = 260
function leave(row: HTMLElement, done: () => void) {
  row.style.height = `${row.offsetHeight}px`
  row.classList.add('is-leaving')
  void row.offsetHeight
  row.style.height = '0px'
  return setTimeout(done, LEAVE_MS)
}

/** An Undo's arrival: the row the list puts back glows once, as a new one does (a Duplicate's copy too). */
export function flash(key: string) {
  let tries = 0
  const look = () => {
    const row = playbookRow(key)
    if (row) {
      row.classList.add('is-new')
      // the glow runs to 1.8s; the first animationend is the arrival's, too early
      setTimeout(() => row.classList.remove('is-new'), 1900)
    // a new copy waits on the list's re-read, which can take a few seconds
    } else if (++tries < 300) requestAnimationFrame(look)
  }
  requestAnimationFrame(look)
}

interface Options {
  key: string
  name: string | undefined
  archive: (input: { playbookKey: string; action: 'delete' }) => Promise<ArchiveResult>
  refresh: (...objects: string[]) => unknown
  /** The list row to slide out; without one the playbook simply leaves the lists. */
  row?: HTMLElement | null
  /** What Undo does besides putting the row back — the page goes back to the list. */
  onUndo?: () => void
}

/**
 * Why a delete came back archived. The automation archives a playbook that was ever
 * published or that any contract cites, open or closed, so a count of open contracts is
 * only the reason when there is one: "0 open contracts still use it" reads as a fault
 * (LB-238).
 */
export function archivedNotDeleted(label: string, open: number) {
  const why =
    open > 0
      ? `${open === 1 ? '1 open contract still uses it' : `${open} open contracts still use it`}`
      : 'it was published, or a contract cites it'
  return `“${label}” was archived, not deleted — ${why}.`
}

export function deleteWithUndo({ key, name, archive, refresh, row, onUndo }: Options) {
  const label = name || 'Untitled playbook'
  let leaving: ReturnType<typeof setTimeout> | undefined
  if (row?.isConnected) leaving = leave(row, () => hidePlaybook(key))
  else hidePlaybook(key)

  scheduleDelete(key, async () => {
    try {
      const result = await archive({ playbookKey: key, action: 'delete' })
      await refresh(ENTITY.playbook, ENTITY.playbookClause)
      // deleted, it stays hidden: a list read from the cache before its refetch
      // would otherwise show it for a moment. Anything else, it is back.
      if (result.action_taken === 'delete' && result.downgraded_to !== 'archive') return
      showPlaybook(key)
      // `downgraded_to` is always present, so it is tested for its VALUE
      if (result.downgraded_to === 'archive') {
        toast(archivedNotDeleted(label, result.open_contracts ?? 0))
      } else {
        toast(result.message || 'Nothing was changed.')
      }
    } catch (failure) {
      showPlaybook(key)
      toast(failureMessage(failure, `“${label}” could not be deleted.`))
    }
  })

  toast(`Deleted “${label}”`, {
    duration: UNDO_MS,
    action: {
      label: 'Undo',
      onClick: () => {
        if (!undoDelete(key)) return void toast('Too late to undo — the delete has already been sent.')
        clearTimeout(leaving)
        if (row) {
          row.classList.remove('is-leaving')
          row.style.height = ''
        }
        showPlaybook(key)
        onUndo?.()
        flash(key)
      },
    },
  })
}
