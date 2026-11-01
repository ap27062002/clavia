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
// NO DELETE ON A REPLY. `deleteReply` takes the reply out of the stored thread for good, and
// the PM keeps every reply for ever (`legal-comment.r.a-thread-is-kept-whole-and-for-ever`,
// decided). A thread's delete only marks it removed and keeps every word
// (`legal-comment.r.a-deleted-thread-is-kept-and-hidden`), so it is offered; a reply's is not
// until the PM settles the conflict (prd-work/findings.md, f.delete-reply-erases-a-kept-reply).

import type { CommentRow, CommentStatus } from '@/data'

export type ThreadWayKey = 'edit' | 'resolve' | 'reopen' | 'delete'
export type ReplyWayKey = 'edit'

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

/** Reply: legal on any thread; anyone else on a thread that mentions them or that they wrote. */
export function mayReply(c: Who, legal: boolean, me: string | null | undefined): boolean {
  return legal || wroteIt(c, me) || c.mentions.some((m) => isAuthor(me, m.user_id))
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

/** A reply's ⋯: Edit, for its author only. Nothing for anyone else, so no ⋯ at all. */
export function replyWays(mine: boolean): ReplyWayKey[] {
  return mine ? ['edit'] : []
}
