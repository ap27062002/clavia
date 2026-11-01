// What a comment's ⋯ offers, and to whom — kept apart from the pane so it can be tested
// without a DOM.
//
// WHO MAY. `legal-comment.r.only-its-author-may-edit-or-delete-it`: only the person who wrote a
// comment or a reply may change or delete it, and `Legal Intake | Change Comment` refuses
// anyone else (`only its author can edit a comment`). So Edit and Delete are offered to the
// author and to nobody else — offering them to a stranger would be a control that is always
// refused. Resolve and reopen are offered to everyone, as the automation tests nobody for them.
//
// NO DELETE ON A REPLY. `deleteReply` takes the reply out of the stored thread for good, and
// the PM keeps every reply for ever (`legal-comment.r.a-thread-is-kept-whole-and-for-ever`,
// decided). A thread's delete only marks it removed and keeps every word
// (`legal-comment.r.a-deleted-thread-is-kept-and-hidden`), so it is offered; a reply's is not
// until the PM settles the conflict (prd-work/findings.md, f.delete-reply-erases-a-kept-reply).

import type { CommentStatus } from '@/data'

export type ThreadWayKey = 'edit' | 'resolve' | 'reopen' | 'delete'
export type ReplyWayKey = 'edit'

/** True only when both ids are present and the same — a missing id is never "me". */
export function isAuthor(me: string | null | undefined, author: string | null | undefined): boolean {
  const a = me?.trim()
  return !!a && a === author?.trim()
}

/** The thread's ⋯: Edit (author), Resolve or Reopen (anyone), Delete thread (author). */
export function threadWays(status: CommentStatus, mine: boolean): ThreadWayKey[] {
  return [
    ...(mine ? (['edit'] as const) : []),
    status === 'resolved' ? 'reopen' : 'resolve',
    ...(mine ? (['delete'] as const) : []),
  ]
}

/** A reply's ⋯: Edit, for its author only. Nothing for anyone else, so no ⋯ at all. */
export function replyWays(mine: boolean): ReplyWayKey[] {
  return mine ? ['edit'] : []
}
