// Delete a playbook: the confirm dialog has asked, so it leaves the screen at once and the
// delete automation goes out at once, with no Undo (LB-599). It still goes through the queue
// in pendingDelete.ts, so a sign out waits for its answer. This is the screen half — the
// row's slide out, the toasts, and reading the result.
//
// The result still has to be read: every delete is real now
// (obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional), but a refusal
// (not the owner or a legal admin, already gone, rows left) brings the row back with its words.
import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'

import { ENTITY, failureMessage, type ArchiveResult } from '@/data'
import {
  hiddenPlaybooks,
  hidePlaybook,
  scheduleDelete,
  showPlaybook,
  subscribeHidden,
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

/** A row's arrival: it glows once, as a new one does (a Duplicate's copy, a rename's Undo). */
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
}

export function deletePlaybook({ key, name, archive, refresh, row }: Options) {
  const label = name || 'Untitled playbook'
  let leaving: ReturnType<typeof setTimeout> | undefined
  if (row?.isConnected) leaving = leave(row, () => hidePlaybook(key))
  else hidePlaybook(key)
  // a refusal can answer before the slide out ends: stop it, or its end hides the row again
  const back = () => {
    clearTimeout(leaving)
    if (row) {
      row.classList.remove('is-leaving')
      row.style.height = ''
    }
    showPlaybook(key)
  }

  scheduleDelete(key, async () => {
    try {
      const result = await archive({ playbookKey: key, action: 'delete' })
      await refresh(ENTITY.playbook, ENTITY.playbookClause)
      // deleted, it stays hidden: a list read from the cache before its refetch
      // would otherwise show it for a moment. Anything else, it is back.
      if (result.action_taken === 'delete') return void toast(`Deleted “${label}”`)
      back()
      toast(result.message || 'Nothing was changed.')
    } catch (failure) {
      back()
      toast(failureMessage(failure, `“${label}” could not be deleted.`))
    }
  }, 0)
}
