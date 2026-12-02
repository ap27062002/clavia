// Area A — the list's actions: clone, archive, restore, delete, and their Undo.
// Book: legal-template/clone.md, archive.md, restore.md, delete.md; feat.templates-list, feat.templates-library;
// legal-template/00-about.md (what-undo-takes-back, what-an-undo-writes, a-status-change-and-last-updated).
//
// LB-1544: each function is now one call to Legal Template | Manage, through the caller the Templates screen binds
// (data/templateCall.ts). The server decides who may, what is copied, the owner, the Activity lines and the final
// erase; a refusal comes back as a TemplateError with the server's own words. Messages, Undo timers and highlights
// stay the screen's (list/statusActions.tsx). After each write every Templates read is read again.
//
// Gone with the stand-in, because the server does them itself (the wiring guide's "no call" rows):
//   finishArchive — the server writes the "archived" line about 12 s on, unless Undo came first;
//   finishDelete, takeDeleteNotices, setDeleteFault — the server erases about 15 s on, retries, and when the erase
//   fails 3 times brings the template back with the Activity line "could not be fully deleted, so it is back".
import type { TemplateStatus } from '@/clavia/data/templates'
import { TemplateError, sameName } from '@/clavia/templates/api/_shared'
import type { LegalTemplateManageInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_MANAGE } from '@/data/callables'
import { callTemplate, templateRefused, templateRemoved, templateWritten } from '@/data/templateCall'

/** legal-template.r.undo-messages-stay-ten-seconds */
export const UNDO_MS = 10_000

/**
 * One Manage call; every Templates read is read again once it lands (a refusal changes nothing, so it re-reads
 * nothing). An `ok: true` answer with no `data` still landed: it reads as an empty answer, never as a failure, so
 * a screen never retries a write that went through (a second clone).
 */
async function manage<T extends object>(input: LegalTemplateManageInput, after: () => void = templateWritten): Promise<Partial<T>> {
  try {
    const data = await callTemplate<Partial<T> | null | undefined>(LEGAL_TEMPLATE_MANAGE, input)
    after()
    return data && typeof data === 'object' ? data : {}
  } catch (e) {
    // a template already gone drops the cached page reads, so an open page reads it again and says deleted
    // (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends)
    templateRefused(e)
    throw e
  }
}

/**
 * The name the Clone dialog starts with: "<name> (copy)", then "(copy 2)", "(copy 3)" when taken
 * (legal-template.clone.r.the-copy-sits-under-the-original-highlighted). Kept in the UI: the server keeps the
 * copy's name exactly as sent. `taken` is the names the list has loaded.
 */
export function cloneNameFor(name: string, taken: readonly string[]): string {
  const base = name || 'Untitled template'
  const isTaken = (n: string) => taken.some((x) => sameName(x, n))
  let out = `${base} (copy)`
  for (let k = 2; isTaken(out); k++) out = `${base} (copy ${k})`
  return out
}

/** The copy Manage clone made: open it by its key. */
export type ClonedTemplate = { key: string; name: string; artifactId?: string }

/**
 * legal-template.clone: a new Draft at v1 owned by the cloner. The call carries only the template and the name;
 * the server sets the owner and what is copied (the owner gets the draft as it stands, anyone else the last
 * published version). An empty name is refused here, before any call, as the dialog's Clone is off for it.
 */
export async function cloneTemplate(id: string, name: string): Promise<ClonedTemplate> {
  if (!name.trim()) throw new TemplateError('empty', 'Give the copy a name.', 'legal-template.clone.r.the-name-starts-as-a-copy')
  const data = await manage<ClonedTemplate>({ op: 'clone', templateId: id, name: name.trim() })
  return { key: data.key ?? '', name: data.name ?? name.trim(), artifactId: data.artifactId }
}

/** What Undo of an archive sends back, unchanged: the server keeps the status the template had. */
export type ArchiveUndo = Record<string, unknown>

/**
 * legal-template.archive: no dialog, set at once, with Undo. Returns the undo token for the Undo message, or null
 * when the server sent none: then there is nothing to send back, and the message offers no Undo.
 */
export async function archiveTemplate(id: string): Promise<{ undo: ArchiveUndo | null }> {
  const data = await manage<{ undo?: ArchiveUndo }>({ op: 'archive', templateId: id })
  return { undo: data.undo && typeof data.undo === 'object' ? data.undo : null }
}

/** Undo of Archive: the status it had comes back; the server logs nothing (legal-template.r.what-an-undo-writes). */
export async function undoArchive(id: string, undo: ArchiveUndo): Promise<{ status?: TemplateStatus }> {
  const data = await manage<{ status?: TemplateStatus }>({ op: 'archive-undo', templateId: id, undo })
  return { status: data.status }
}

/**
 * legal-template.restore: always back as a Draft. A restore of a template that is no longer Archived changes
 * nothing and is no error: `false` back (`data.nothing`), and the list shows the template as it is now
 * (legal-template.restore.r.only-an-archived-template-is-restored).
 */
export async function restoreTemplate(id: string): Promise<boolean> {
  const data = await manage<{ nothing?: boolean; status?: TemplateStatus }>({ op: 'restore', templateId: id })
  return !data.nothing
}

/**
 * legal-template.delete: after the dialog, the template leaves every list at once and comes back on Undo while the
 * message shows (UNDO_MS from when this returns). A page read of it held in the cache is dropped, so an open link
 * reads it again and says it is gone.
 */
export async function deleteTemplate(id: string): Promise<void> {
  await manage({ op: 'delete', templateId: id }, templateRemoved)
}

/**
 * Undo of Delete: the template back where it was, as it was before (legal-template.r.what-undo-takes-back). A
 * `restored` of 0 or false says it could not come back; an answer with no `restored` at all landed as asked.
 */
export async function undoDelete(id: string): Promise<void> {
  const data = await manage<{ restored?: boolean | number }>({ op: 'delete-undo', templateId: id })
  if ('restored' in data && !data.restored) throw new TemplateError('not-found', 'This template can no longer be brought back.', 'legal-template.r.what-undo-takes-back')
}
