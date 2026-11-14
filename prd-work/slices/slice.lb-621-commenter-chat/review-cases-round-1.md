---
id: review-cases.slice.lb-621-commenter-chat
kind: review-cases
slice: slice.lb-621-commenter-chat
round: 1
status: done
checked: [chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.team-grant, chat-thread.ask.k.role-changed-while-open, legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies, legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments, chat-thread.ask.k.commenter-other-send-controls]
---

# Review of cases: slice.lb-621-commenter-chat (round 1)

## 1. Sample
Rows checked: 6. One-way rows checked: 5 (every one-way row in `cases.md` section 7; no
`<row id> is two-way: no one is part way through` line exists in section 1 to add any more).
Section 3 to section 7 have only two rows that are not one-way
(`chat-thread.ask.k.commenter-other-send-controls`, `legal-comment.legal-playbook-comments-list.k.playbook-has-no-chat-id`),
fewer than 5, so row number 1 in file order (`chat-thread.ask.k.commenter-other-send-controls`) was checked.

## 2. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.ask.k.team-grant | wrong-fact | fe:data/users.ts "Teams are not offered: the chat's dialog is users-only." · fe:data/chatShare.ts "A space is never offered: a chat has none here." · fe:clavia/chat/ShareChat.tsx (no `ug` or team principal anywhere in the file; `usePeoplePicker`/`toggle` build only `{ principalType: 'u', ... }` keys) | yes | open |

## 3. Notes on the finding
`chat-thread.ask.k.team-grant`'s reason says "the Share dialog also lets the owner share a chat
with a team" and cites `fe:clavia/chat/ShareChat.tsx "Please select at least one user or team"`
as its evidence; `hard-parts.md`'s `hp.team-and-space-grants-give-nothing` makes the same claim,
and the open question `q.lb-621-team-grant-gives-its-role` is written on it ("The Share dialog
also lets the owner share a chat with a team"). Reading the source: that quoted string is the
dialog's own validation message on `invite()` when nothing is staged — boilerplate text, not a
team picker. `ShareChat.tsx`'s `toggle`, `invite` and `buildInvite` calls only ever build
`principalType: 'u'` entries from `usePeoplePicker`'s `PickerPerson` rows; there is no team
(`ug`) or space (`s`) selector anywhere in the file (694 lines, one match for the word "team" —
the error string). `fe:data/users.ts` says so directly, right above the picker it feeds this
dialog: "Teams are not offered: the chat's dialog is users-only." `fe:data/chatShare.ts`'s
`accessLevelOf` says the same for a space: "A space is never offered: a chat has none here." No
other write path in `app/src` or `backend/` sets a `ug` or `s` row on a `service_hub_case`
scope either.

So today nobody can put a team or a space grant on a chat through the product at all — the
scenario the row, the hard part and the PM question describe (a Contributor or Commenter "let in
only by a team grant") cannot happen yet. `grantCapabilitiesOf` reading only `u` and `g` rows
(fe:data/chatShare.ts "their `u` row, or failing that the link's `g` row, by role") is still
accurate as a description of the code, but the row's reason for why it matters, and the question
it sends to the PM, rest on a Share dialog capability that does not exist. The row should not
stay `unknown` behind this reason or this question as written; either the reason and
`q.lb-621-team-grant-gives-its-role`'s wording must drop the "lets the owner share with a team"
claim (there is no reachable case today, so this is `out of slice` until a team-sharing feature
exists, or the row is answered from `grantCapabilitiesOf`'s own behaviour with no live case
behind it), or evidence must be found elsewhere (outside `app/src`/`backend/`, not found here)
that a team grant can land on a chat's role mappings some other way.
