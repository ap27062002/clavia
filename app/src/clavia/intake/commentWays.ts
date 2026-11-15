// What a comment's ⋯ offers, and to whom — kept apart from the pane so it can be tested
// without a DOM.
//
// WHO MAY. `legal-comment.r.only-its-author-may-edit-or-delete-it`: only the person who wrote a
// comment or a reply may change or delete it, and `Legal Intake | Change Comment` refuses
// anyone else (`only its author can edit a comment`). So Edit and Delete are offered to the
// author and to nobody else — offering them to a stranger would be a control that is always
// refused.
//
// LEGAL OR NOT. `legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned`: legal (the
// app's Legal or Admin role) may do everything; anyone else may reply only to a thread that
// mentions them or that they wrote, and resolve or reopen only their own. Change Comment refuses
// the rest (`you can reply only to a comment that mentions you`, `only legal can resolve or
// reopen a comment`), so the pane shows only what the person can use.
//
// A REPLY'S DELETE HIDES IT AND KEEPS ITS WORDS. Decided by Sujal Aggarwal, 2026-11-02 (LB-278):
// a deleted reply is hidden and its words kept, like a deleted thread
// (`legal-comment.r.a-deleted-thread-is-kept-and-hidden`), so a delete still keeps the thread
// whole (`legal-comment.r.a-thread-is-kept-whole-and-for-ever`). `Change Comment`'s `deleteReply`
// marks the reply `deleted` (with `deletedAt` and `deletedBy`) and keeps its text, and the reader
// drops a deleted reply (`shownReplies` in data/intakeRecords.ts). This settles
// prd-work/findings/before-2026-11-15.md, f.delete-reply-erases-a-kept-reply. Like Edit, it is offered to the
// reply's author only (`only its author can change a reply`).

import type { IntakeDocument } from '@/clavia/data/intake'
import type { CommentRow, CommentStatus } from '@/data'

export type ThreadWayKey = 'edit' | 'resolve' | 'reopen' | 'delete'
export type ReplyWayKey = 'edit' | 'delete'

/** True only when both ids are present and the same — a missing id is never "me". */
export function isAuthor(me: string | null | undefined, author: string | null | undefined): boolean {
  const a = me?.trim()
  return !!a && a === author?.trim()
}

type Who = Pick<CommentRow, 'who_user_id' | 'owner_user_id' | 'mentions'>

/** The person wrote the thread: its author, or the row's owner when no author is stored. */
export function wroteIt(c: Pick<CommentRow, 'who_user_id' | 'owner_user_id'>, me: string | null | undefined): boolean {
  return isAuthor(me, c.who_user_id) || isAuthor(me, c.owner_user_id)
}

/**
 * The thread reaches someone outside legal: it mentions them or they wrote it. This is what
 * `List Comments (gated)` sends them today, so legal's preview of the requester view draws these.
 */
export function reachesNonLegal(c: Who, me: string | null | undefined): boolean {
  return wroteIt(c, me) || c.mentions.some((m) => isAuthor(me, m.user_id))
}

/**
 * Reply: legal on any thread; anyone else on a thread that mentions them or that they wrote. Not
 * the thread's assignee on that alone: whether a Non-Legal assignee may read and reply is open with
 * the PM (q.legal-comment-a-non-legal-assignee-may-reply, LB-523).
 */
export function mayReply(c: Who, legal: boolean, me: string | null | undefined): boolean {
  return legal || reachesNonLegal(c, me)
}

/** Resolve or reopen: legal on any thread; anyone else only on their own. */
export function mayChangeStatus(c: Who, legal: boolean, me: string | null | undefined): boolean {
  return legal || wroteIt(c, me)
}

/** The thread's ⋯: Edit (author), Resolve or Reopen (who may change its status), Delete thread (author). */
export function threadWays(status: CommentStatus, mine: boolean, canChangeStatus = true): ThreadWayKey[] {
  return [
    ...(mine ? (['edit'] as const) : []),
    ...(canChangeStatus ? [status === 'resolved' ? ('reopen' as const) : ('resolve' as const)] : []),
    ...(mine ? (['delete'] as const) : []),
  ]
}

/** A reply's ⋯: Edit and Delete, for its author only. Nothing for anyone else, so no ⋯ at all. */
export function replyWays(mine: boolean): ReplyWayKey[] {
  return mine ? ['edit', 'delete'] : []
}

/**
 * A commenter's name without the position Word carries after it: "Priya Nair (Customer Counsel)"
 * reads as "Priya Nair" (LB-423). A Word author is stored by the name the file gives, and a
 * counterparty's file often puts the job in brackets after it; the pane shows the person only.
 * Only bracketed parts at the END go ("Ana Flores (Counsel) (Acme)" too), and a name that is nothing but
 * brackets is kept as it is.
 */
export function withoutPosition(name: string): string
export function withoutPosition(name: string | undefined): string | undefined
export function withoutPosition(name: string | undefined): string | undefined {
  if (!name) return name
  const bare = name.replace(/(\s*\([^()]*\))+\s*$/, '').trim()
  return bare || name
}

/** The PM's words for a resolve while the document is open in Word (Apoorva Ankit, 2026-11-05, LB-433). */
export const RESOLVED_WHILE_IN_WORD =
  'Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word.'

/**
 * The version the document's Word file holds while somebody has it open in Word, else undefined.
 *
 * "OPEN IN WORD" is the document's live editor session (`editor`, drawn from `liveEditorFile`), the
 * same test that draws the "Editing in Word since … by …" band, so the note and the band agree.
 * `Change Comment` does not answer whether its push reached the file, so nothing better is known.
 * The file holds one version, `editorFile.version`, the newest when it is not stored (as
 * `Legal Document | SharePoint` reads it); a thread on any other version is not in the file at all.
 */
export function wordVersionOf(
  doc: Pick<IntakeDocument, 'editor' | 'versions' | 'wordSessions'> | null | undefined,
  shown?: number,
): number | undefined {
  // LB-561: each version opens as its own Word file, so the version on show is in Word when a
  // session of its own is open (a thread stays on its version, legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited)
  if (shown != null && doc?.wordSessions?.some((s) => s.version === shown && !s.paused)) return shown
  if (!doc?.editor) return undefined
  return doc.editor.version ?? (doc.versions.length || undefined)
}

/** The thread is in the Word file that somebody has open: its version is the one the file holds. */
export function heldByWord(threadVersion: number | undefined, wordVersion: number | undefined): boolean {
  return wordVersion != null && threadVersion === wordVersion
}

/**
 * What the toast says once a resolve or reopen is saved
 * (legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait).
 *
 * WHY THE NOTE. While a document is open in Word, SharePoint locks its file and refuses Clavia's
 * write, so a resolve reaches Word only after everyone has closed it (`Legal Document | SharePoint`
 * retries in the background). The PM chose to say so on screen rather than look as if Word has it.
 *
 * A REOPEN keeps its plain words: the PM's answer names a resolve only, and what a reopen says
 * while the file is open is asked (q.legal-comment-a-reopen-while-open-in-word).
 */
export function statusSavedMessage(to: 'resolve' | 'reopen', inWord: boolean): string {
  if (to === 'reopen') return 'Thread reopened.'
  return inWord ? RESOLVED_WHILE_IN_WORD : 'Thread resolved.'
}
