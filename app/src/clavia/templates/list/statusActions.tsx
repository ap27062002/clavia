// Area A — Archive, Restore and Delete, from the row ⋯, the Status cell and Name ▾ on the template page
// (feat.templates-library.scope.archive/restore/delete/status-changes), with the book's messages and Undo.
// Book: legal-template/archive.md, restore.md, delete.md; legal-template.r.only-the-allowed-status-changes-are-offered,
// legal-template.r.what-undo-takes-back, legal-template.r.what-an-undo-writes, legal-template.r.undo-messages-stay-ten-seconds.
import { toast } from 'sonner'
import { create } from 'zustand'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import type { Template, TemplateStatus } from '@/clavia/data/templates'
import { UNDO_MS, archiveTemplate, finishArchive, finishDelete, restoreTemplate, undoArchive, undoDelete } from '@/clavia/templates/api/list'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { flashTemplate } from '@/clavia/templates/list/listUi'
import { can, type Viewer } from '@/clavia/templates/who'

export const say = (e: unknown) => toast(isTemplateError(e) ? e.message : 'That did not go through. Try again.')
export const nameOf = (t: Pick<Template, 'name'>) => t.name || 'Untitled template'

/**
 * Archive: no dialog, at once, "<name> is archived." with Undo for 10 seconds. Undo puts back the status it had,
 * highlighted; the "archived" line is written only when the message goes without Undo.
 */
export function archive(t: Template) {
  return archiveTemplate(t.id)
    .then(({ statusBefore }) => {
      let undone = false
      const gone = () => void (!undone && finishArchive(t.id).catch(() => undefined))
      toast(`${nameOf(t)} is archived.`, {
        duration: UNDO_MS,
        onAutoClose: gone,
        onDismiss: gone,
        action: {
          label: 'Undo',
          onClick: () => {
            undone = true
            void undoArchive(t.id, statusBefore)
              .then(() => flashTemplate(t.id))
              .catch(say)
          },
        },
      })
    })
    .catch(say)
}

/**
 * Restore: always back as a Draft, "<name> is restored as a draft." with no Undo. A restore of a template that is
 * no longer Archived changes nothing and says nothing: the screen already shows it as it is now.
 */
export function restore(t: Template) {
  return restoreTemplate(t.id)
    .then((restored) => {
      // PM: should a restore that found the template already restored say so? The book says change nothing and show it as it is.
      if (restored) toast(`${nameOf(t)} is restored as a draft.`)
    })
    .catch(say)
}

/**
 * After the Delete dialog's call: "<name> deleted." with Undo for 10 seconds; Undo puts the template back where it
 * was, highlighted. When the message goes without Undo the delete is made final; a final delete that cannot finish
 * is retried by the server and, failing that, brings the template back with a notice on the list.
 */
export function afterDelete(t: Template) {
  let undone = false
  const gone = () => {
    if (undone) return
    void finishDelete(t.id).catch(() => undefined)
  }
  toast(`${nameOf(t)} deleted.`, {
    duration: UNDO_MS,
    onAutoClose: gone,
    onDismiss: gone,
    action: {
      label: 'Undo',
      onClick: () => {
        undone = true
        void undoDelete(t.id)
          .then(() => flashTemplate(t.id))
          .catch(say)
      },
    },
  })
}

/* ------------------------------------------------------------------ the Delete dialog, from anywhere */

/** Which template the Delete dialog asks about, and what runs once it is deleted (the page goes back to the list). */
export const useDeleteAsk = create<{ t: Template | null; after?: () => void }>(() => ({ t: null }))
export const askDelete = (t: Template, after?: () => void) => useDeleteAsk.setState({ t, after })
export const closeDeleteAsk = () => useDeleteAsk.setState({ t: null, after: undefined })

/* ------------------------------------------------------------------ the Status cell and the Status row */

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
export function pickStatus(t: Template, to: TemplateStatus) {
  const p = statusPick(t.status, to)
  if ('same' in p) return
  if ('refuse' in p) return void toast(p.refuse)
  return p.run === 'archive' ? archive(t) : restore(t)
}

/** May this person change the status here? Only the owner and Legal Admins; everyone else sees a plain mark and word. */
export const mayChangeStatus = (t: Template, viewer: Viewer) => can('archive', t, viewer) || can('restore', t, viewer)

/* ------------------------------------------------------------------ Name ▾ on the template page */

/** Name ▾ entries: Archive or Restore, then Delete, each only for who may (legal-template.archive.r.who-may, …). */
export function statusEntries(t: Template, viewer: Viewer, onDeleted: () => void): MenuEntry[] {
  const out: MenuEntry[] = []
  if (can('archive', t, viewer)) out.push({ label: 'Archive', icon: 'archive', run: () => void archive(t) })
  if (can('restore', t, viewer)) out.push({ label: 'Restore', icon: 'archive', run: () => void restore(t) })
  if (can('delete', t, viewer)) out.push({ rule: true }, { label: 'Delete', icon: 'trash', danger: true, run: () => askDelete(t, onDeleted) })
  return out
}
