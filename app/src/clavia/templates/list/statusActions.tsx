// Area A — Archive, Restore and Delete, from the row ⋯, the Status cell and Name ▾ on the template page
// (feat.templates-library.scope.archive/restore/delete/status-changes), with the book's messages and Undo.
// Book: legal-template/archive.md, restore.md, delete.md; legal-template.r.only-the-allowed-status-changes-are-offered,
// legal-template.r.what-undo-takes-back, legal-template.r.what-an-undo-writes, legal-template.r.undo-messages-stay-ten-seconds.
import { toast } from 'sonner'
import { create } from 'zustand'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import type { TemplateStatus } from '@/clavia/data/templates'
import { UNDO_MS, archiveTemplate, restoreTemplate, undoArchive, undoDelete } from '@/clavia/templates/api/list'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { STATUS_LABEL, type StatusTarget } from '@/clavia/templates/list/listModel'
import { flashTemplate } from '@/clavia/templates/list/listUi'

export const say = (e: unknown) => toast(isTemplateError(e) ? e.message : 'That did not go through. Try again.')
export const nameOf = (t: Pick<StatusTarget, 'name'>) => t.name || 'Untitled template'

/**
 * Archive: no dialog, at once, "<name> is archived." with Undo for 10 seconds. Undo puts back the status it had,
 * highlighted; the server writes the "archived" line only once the Undo time has gone without Undo.
 */
export function archive(t: StatusTarget) {
  return archiveTemplate(t.id)
    .then(({ undo }) => {
      // no undo token from the server: nothing to send back, so no Undo is offered
      toast(`${nameOf(t)} is archived.`, {
        duration: UNDO_MS,
        ...(undo
          ? {
              action: {
                label: 'Undo',
                onClick: () => {
                  void undoArchive(t.id, undo)
                    .then(() => flashTemplate(t.id))
                    .catch(say)
                },
              },
            }
          : {}),
      })
    })
    .catch(say)
}

/**
 * Restore: always back as a Draft, "<name> is restored as a draft." with no Undo. A restore of a template that is
 * no longer Archived changes nothing and says nothing: the screen already shows it as it is now.
 */
export function restore(t: StatusTarget) {
  return restoreTemplate(t.id)
    .then((restored) => {
      // PM: should a restore that found the template already restored say so? The book says change nothing and show it as it is.
      if (restored) toast(`${nameOf(t)} is restored as a draft.`)
    })
    .catch(say)
}

/**
 * After the Delete dialog's call: "<name> deleted." with Undo for 10 seconds from when the call returned (never
 * worked out from the server's clock against this browser's); Undo puts the template back where it was,
 * highlighted. The server makes the delete final after it, retries an erase that stops part way and, failing that,
 * brings the template back with its Activity line.
 */
export function afterDelete(t: StatusTarget) {
  toast(`${nameOf(t)} deleted.`, {
    duration: UNDO_MS,
    action: {
      label: 'Undo',
      onClick: () => {
        void undoDelete(t.id)
          .then(() => flashTemplate(t.id))
          .catch(say)
      },
    },
  })
}

/* ------------------------------------------------------------------ the Delete dialog, from anywhere */

/** Which template the Delete dialog asks about, and what runs once it is deleted (the page goes back to the list). */
export const useDeleteAsk = create<{ t: StatusTarget | null; after?: () => void }>(() => ({ t: null }))
export const askDelete = (t: StatusTarget, after?: () => void) => useDeleteAsk.setState({ t, after })
export const closeDeleteAsk = () => useDeleteAsk.setState({ t: null, after: undefined })

/* ------------------------------------------------------------------ the Status cell and the Status row */

/**
 * The changes the Status cell's menu and the Status row's menu offer, by the status the template is in: Archived
 * for a Draft or a Published one, and the way back for an Archived one. Only these are drawn
 * (legal-template.r.only-the-allowed-status-changes-are-offered); the refusals below stay as the server's answer
 * to a change sent anyway, from a page left open or a direct call.
 */
export type StatusChange = { status: TemplateStatus; name: string }
export const STATUS_CHANGES: Record<TemplateStatus, StatusChange[]> = {
  draft: [{ status: 'archived', name: STATUS_LABEL.archived }],
  published: [{ status: 'archived', name: STATUS_LABEL.archived }],
  archived: [{ status: 'draft', name: 'Draft (Restore)' }],
}

/**
 * legal-template.r.only-the-allowed-status-changes-are-offered: Draft → Archived and Published → Archived archive,
 * Archived → Draft restores; Draft → Published, Published → Draft and Archived → Published are refused with
 * their words and change nothing.
 */
export type StatusPick = { run: 'archive' | 'restore' } | { refuse: string } | { same: true }
export function statusPick(from: TemplateStatus, to: TemplateStatus): StatusPick {
  if (from === to) return { same: true }
  if (to === 'archived') return { run: 'archive' }
  if (from === 'archived' && to === 'draft') return { run: 'restore' }
  if (from === 'draft' && to === 'published') return { refuse: 'Use Publish to publish this template.' }
  if (from === 'published' && to === 'draft') return { refuse: 'Archive it, then restore it as a draft.' }
  return { refuse: 'Restore it to a draft first.' }
}

/** Picks a status for a template from its Status cell (or, for area B, the Status row of Details). */
export function pickStatus(t: StatusTarget, to: TemplateStatus) {
  const p = statusPick(t.status, to)
  if ('same' in p) return
  if ('refuse' in p) return void toast(p.refuse)
  return p.run === 'archive' ? archive(t) : restore(t)
}

/* ------------------------------------------------------------------ Name ▾ on the template page */

/** Name ▾ entries: Archive or Restore, then Delete, each only for who may (legal-template.archive.r.who-may, …). */
export function statusEntries(t: StatusTarget, may: (action: 'archive' | 'restore' | 'delete') => boolean, onDeleted: () => void): MenuEntry[] {
  const out: MenuEntry[] = []
  if (may('archive')) out.push({ label: 'Archive', icon: 'archive', run: () => void archive(t) })
  if (may('restore')) out.push({ label: 'Restore', icon: 'archive', run: () => void restore(t) })
  if (may('delete')) out.push({ rule: true }, { label: 'Delete', icon: 'trash', danger: true, run: () => askDelete(t, onDeleted) })
  return out
}
