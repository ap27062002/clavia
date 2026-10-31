// Who a comment on a document can name (LB-162).
//
// The note composer on the request page offers PLATFORM USERS, because an internal note is
// addressed to whoever works here. A comment on a document is a conversation on one request, so
// it offers the people ON that request — the same list `Assign to` offers one control away, and
// the reference's own rule for its comment box ("legal and the deal team, not you",
// proto src/modules-work.js:3478).
//
// This is only the ADAPTER from a member row to the shape the picker takes. Who the list then
// narrows to, and what survives an edit, stay in `mentions.ts`: one answer to those, for both
// composers.

import type { MentionPerson } from './mentions'

/** The part of a member row that decides whether, and as whom, they can be named. */
export interface MentionableMember {
  platform_user_id?: string
  full_name?: string
  member_key?: string
  email?: string
}

/**
 * The people on a request who can be named, as the picker takes them.
 *
 * A MEMBER WITH NO PLATFORM USER ID IS LEFT OUT, and that is the whole reason this is a function
 * rather than a `.map`. A mention is an id and a name together
 * (`dec.2026-10-31.a-mention-is-an-id-and-a-name`); a row with no id could still be written into
 * the words, but nothing could ever be stored for them and nothing could ever reach them, so
 * offering them in a list headed "Mention someone" would be the picker promising what the data
 * cannot keep. They are not offered. The same test decides who can be assigned, one control
 * away, which is why the two lists agree.
 *
 * The name is `full_name`, falling back to `member_key` — the key is a poor name but it is the
 * only one some rows have, and a row that can be reached should be reachable.
 */
export function mentionableMembers(members: readonly MentionableMember[]): MentionPerson[] {
  return members.flatMap((m) => {
    const id = m.platform_user_id?.trim()
    const name = m.full_name?.trim() || m.member_key?.trim()
    return id && name ? [{ id, name, email: m.email }] : []
  })
}
