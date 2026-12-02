// Which items a playbook's title menu offers, and what each of its calls says when it answers:
// testable without rendering the canvas.
//
// The book's title menu (prd/screens/part-2-playbooks.md, "Playbook header and title menu"),
// as the 17 Nov decision leaves it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook):
// - Rename, on the newest version, while the playbook is not archived (screen.playbook-artifact.rename):
//   the owner, or a Legal Admin on any playbook.
// - Versions, once there is a version (screen.playbook-artifact.versions): every editor — the
//   owner, a chat editor, or a Legal Admin on any playbook. The full page draws no header
//   switcher for an editor, so without it a chat editor could never reach an older version to
//   restore (LB-1375). Anyone else who may see it switches with the header's switcher.
// - Restore version, beside Versions, while an older version is on screen, for the owner and
//   every editor — a Legal Admin included, since `canEdit` now counts them too — never on an
//   archived playbook (obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu,
//   .r.which-version-is-restored, .r.an-archived-playbook-is-not-restored).
// - No Clone: the PM took it out of the playbook view (LB-600,
//   obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone). A copy is made from the
//   list's Duplicate, or the chat gate's Clone.
// - Archive, on a playbook that is not archived, for a Legal Admin ALONE — its own owner
//   included among those refused (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives,
//   decided 2026-11-17, reversing PR #773's owner-archive); on an archived one the same place
//   offers Restore instead, which stayed the owner's or a Legal Admin's
//   (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores).
// - Delete, below a rule, for a Legal Admin ALONE, its own owner included among those refused
//   (screen.playbook-artifact.delete, obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes).
// - A Legal Admin who is not the owner gets this whole menu on someone else's playbook too,
//   not a restricted one: they edit it in place like the owner (rename, versions, restore
//   version), and archive/restore/delete it, but Edit with Chat and Publish follow their own
//   tests (an actual chat right, and `mayPublishPlaybook`, in PlaybookArtifact.tsx).

import type { ArchiveResult, RestoreResult } from '@/data/playbookActions'

export type TitleMenuItem = 'rename' | 'versions' | 'restore-version' | 'archive' | 'restore' | 'delete'

export interface TitleMenuState {
  /** may edit it in place (`canEdit`: the owner, a chat editor, or a Legal Admin), and not on
   *  its link page */
  editor: boolean
  /** the owner, or a Legal Admin on any playbook: gets Rename, Versions and Restore directly
   *  (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook), and not on its link page */
  ownerOrAdmin: boolean
  /** the newest version is on screen and it may be typed into */
  editable: boolean
  /** the playbook has at least one version */
  hasVersions: boolean
  /** an editor is reading an older version, opened from Versions */
  viewingOld: boolean
  /** the playbook is archived */
  archived: boolean
  /** may archive or delete it: a Legal Admin alone (`mayArchiveOrDeletePlaybook`), and not on
   *  its link page */
  archiverOrDeleter: boolean
}

export function titleMenuItems(s: TitleMenuState): TitleMenuItem[] {
  const restoreVersion = s.editor && s.viewingOld && !s.archived
  const archiveOrRestore = s.archived
    ? (s.ownerOrAdmin ? (['restore'] as const) : [])
    : s.archiverOrDeleter
      ? (['archive'] as const)
      : []
  return [
    // every editor renames (screen.playbook-artifact.rename: "Decided: for every editor")
    ...(s.editor && s.editable ? (['rename'] as const) : []),
    // every editor opens older versions here, so Restore version can be reached (LB-1375)
    ...((s.editor || s.ownerOrAdmin) && s.hasVersions ? (['versions'] as const) : []),
    ...(restoreVersion ? (['restore-version'] as const) : []),
    ...archiveOrRestore,
    ...(s.archiverOrDeleter ? (['delete'] as const) : []),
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
