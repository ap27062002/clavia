// Which items a playbook's title menu offers, and what each of its calls says when it answers:
// testable without rendering the canvas.
//
// The book's title menu (prd/screens/part-2-playbooks.md, "Playbook header and title menu"):
// - Rename, on the newest version, while the playbook is not archived (screen.playbook-artifact.rename).
// - Versions, once there is a version (screen.playbook-artifact.versions).
// - Restore version, beside Versions, while an older version is on screen, for the owner and
//   every editor, never on an archived playbook
//   (obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu,
//   .r.which-version-is-restored, .r.an-archived-playbook-is-not-restored). An editor is the
//   owner today (`canEdit` is `isOwner`), as the restore automation's own gate is.
// - No Clone: the PM took it out of the playbook view (LB-600,
//   obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone). A copy is made from the
//   list's Duplicate, or the chat gate's Clone.
// - Archive, for the owner, on a playbook that is not archived
//   (obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu);
//   on an archived one the same place offers Restore instead.
// - Delete, for the owner and for a legal admin on any playbook, below a rule
//   (screen.playbook-artifact.delete, obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes).
// - A legal admin who is not the owner and may not edit it still gets Archive (or Restore) and
//   Delete, the same `deleter` test as Delete's: no field to type in, no Publish, Rename or
//   Share, but the playbook is theirs to put away (obj-lb-playbook.r.an-admin-reads-drafts-too).

import type { ArchiveResult, RestoreResult } from '@/data/playbookActions'

export type TitleMenuItem = 'rename' | 'versions' | 'restore-version' | 'archive' | 'restore' | 'delete'

export interface TitleMenuState {
  /** the signed-in person owns the playbook (and is not on its link page) */
  mine: boolean
  /** the signed-in person may edit it (`canEdit`, and not on its link page) */
  editor: boolean
  /** the newest version is on screen and it may be typed into */
  editable: boolean
  /** the playbook has at least one version */
  hasVersions: boolean
  /** an editor is reading an older version, opened from Versions */
  viewingOld: boolean
  /** the playbook is archived */
  archived: boolean
  /** the signed-in person may delete it (`mayDeletePlaybook`, and not on its link page) */
  deleter: boolean
}

export function titleMenuItems(s: TitleMenuState): TitleMenuItem[] {
  const restoreVersion = s.editor && s.viewingOld && !s.archived
  const del = s.deleter ? (['delete'] as const) : []
  if (!s.mine) {
    // a legal admin who is not the owner still archives or restores, the same test as Delete
    // (obj-lb-playbook.r.an-admin-reads-drafts-too); nobody else gets either without owning it
    const archiveOrRestore = s.deleter ? ([s.archived ? 'restore' : 'archive'] as const) : []
    return [...(restoreVersion ? (['restore-version'] as const) : []), ...archiveOrRestore, ...del]
  }
  return [
    ...(s.editable ? (['rename'] as const) : []),
    ...(s.hasVersions ? (['versions'] as const) : []),
    ...(restoreVersion ? (['restore-version'] as const) : []),
    s.archived ? 'restore' : 'archive',
    ...del,
  ]
}

/**
 * Runs `task` unless one is already out: a second press while the first call runs does nothing
 * (it answers false at once). `busy` is read and set in one step, so two presses in one tick
 * still make one call; `mark` names the running item for the screen ("Archiving…") and clears it
 * when the task ends, failed or not.
 */
export async function oneAtATime<K extends string>(
  busy: { current: boolean },
  mark: (running: K | null) => void,
  kind: K,
  task: () => Promise<void>,
): Promise<boolean> {
  if (busy.current) return false
  busy.current = true
  mark(kind)
  try {
    await task()
  } finally {
    busy.current = false
    mark(null)
  }
  return true
}

/** What the archive automation's calls say when nothing was done and it gave no words. */
export const NOT_CHANGED = 'This playbook could not be changed.'

/**
 * Restore on an archived playbook (obj-lb-playbook.lb-playbook-archive-unarchive): the automation
 * always brings it back as a draft, so the words are "Restored to drafts." every time — and only
 * when its answer says it unarchived. An answer with no success, or one that did something else,
 * is not a restore: it says the automation's own words, or that nothing changed
 * (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so).
 */
export const RESTORED_TO_DRAFTS = 'Restored to drafts.'
export function unarchiveWords(result: ArchiveResult | undefined): { ok: boolean; words: string } {
  if (result?.success === true && result.action_taken === 'unarchive') return { ok: true, words: RESTORED_TO_DRAFTS }
  return { ok: false, words: result?.message?.trim() || NOT_CHANGED }
}

/**
 * Archive from the title menu says so, by name, only when the automation answers that it
 * archived (obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu).
 */
export const archivedWords = (name: string | undefined) => `“${name || 'Untitled playbook'}” was archived.`
export function archiveWords(result: ArchiveResult | undefined, name: string | undefined): { ok: boolean; words: string } {
  if (result?.success === true && result.action_taken === 'archive') return { ok: true, words: archivedWords(name) }
  return { ok: false, words: result?.message?.trim() || NOT_CHANGED }
}

/**
 * Restore version says which version the draft now holds; nothing is published
 * (obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft).
 * The book leaves the words to the developers. The live automation still keeps a clause a
 * review cites and lists its key in `kept_cited` (the decided rule removes it, a stored-shape
 * step that waits: f.review-clause-fk-blocks-clause-delete), so while it answers any, the toast
 * names them; `titleOf` turns a clause key into the title on screen.
 */
export function restoredVersionWords(n: number, result?: Pick<RestoreResult, 'kept_cited'>, titleOf: (key: string) => string | undefined = () => undefined): string {
  const kept = (result?.kept_cited ?? []).filter(Boolean).map((k) => titleOf(k)?.trim() || k)
  const keptWords = kept.length
    ? ` Kept because a review cites ${kept.length === 1 ? 'it' : 'them'}: ${kept.join(', ')}.`
    : ''
  return `Restored v${n} into the draft.${keptWords} Publish to make it live.`
}
