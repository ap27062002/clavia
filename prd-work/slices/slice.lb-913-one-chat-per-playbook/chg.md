---
id: chg.2026-11-17.lb-913-one-chat-per-playbook
kind: change
title: One chat per playbook; a chat from before that rule still opens by its own grant
slice: slice.lb-913-one-chat-per-playbook
status: open
---

# One chat per playbook; a chat from before that rule still opens by its own grant

## 1. Why
LB-913 (verified on QA): sharing the chat an owner is actually working on left the person they
shared it with refused — "You need access" — because the chat page checked access only against
the playbook's STORED chat (`chat_id`), never the chat named in the address, on a playbook that
already had more than one chat from before `chat_id` existed. The coordinator's follow-up QA
matrix test then found two more gaps in the same area: a race that could make a second, untracked
chat on a browser with no local memory of the stored one, and a privacy bug in the chat-sharing
own-row/link-row pick (Remove access leaves an empty row that outranked a later link share).

Sujal Aggarwal decided directly, in chat, 17 Nov 2026: ONE CHAT PER PLAYBOOK stays the rule; the
chat page's access check also honours a grant on the address's own case, but only once it is sure
that case belongs to this playbook. No row changes for the chat-sharing fix: the book is right
(chat-thread.r.only-the-starter-may-read-it); the code's own-row-or-link-row pick was wrong.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant | added | part-2-playbooks/obj-lb-playbook/save-chat-id.md | a grant on the URL's own case also opens the chat page, once it is sure that case is this playbook's (same owner, related chat) |
| obj-lb-playbook.l.chat | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the ripple note: the stored id never changes when the fallback admits a related, unstored chat |
| chat-thread.r.only-the-starter-may-read-it | n/a | part-1-chat/chat-thread/00-about.md | kept as written; the code now follows it (own-row/link-row pick fixed) |
| obj-lb-playbook.c.may-see | n/a | part-2-playbooks/obj-lb-playbook/00-about.md | kept as written (round 3): a chat-shared reader sees the draft, every state; the code now shows it instead of an invalid version index on a never-published playbook |

### Round 3 (found on QA, 17 Nov, same chat): two more code errors, no further row change
A Commenter by link on the playbook's own STORED chat (not the fallback) still saw the chat area
spin forever, and the docked panel showed the published-version empty state on a draft that was
never published. Neither is a book gap: obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id
and obj-lb-playbook.c.may-see already say what should happen; the code's own timing (an unbounded
lookup) and its own version-index arithmetic (`?? last` on an empty `versions` array) were wrong.
Fixed in code only (`useGiveUpAfter`, `viewedVersionIndex`, `isReadOnlyDraftView`); no new row.

### Round 4 (found by the coordinator's security review of round 3's own fix): every access guard must fail closed
Round 3's `useGiveUpAfter`, applied to the chat body's `hiding`, failed OPEN: giving up on an
access check that never resolved would show the conversation anyway, reopening the hole PR #774
closed. Fixed in code only (`useAccessCheckTimedOut`, a second guard that never clears the
condition it watches); no row change — chat-thread.r.only-the-starter-may-read-it already says
what must hold. Open point, not answered here: the Playbooks list and the link page have no
equivalent of the chat page's `?case=` fallback at all — left for Sujal to decide (today.md).

## 3. New and changed rows in full

```change
id: chg.2026-11-17.lb-913-one-chat-per-playbook
why: a playbook that already had several chats refused a person the owner shared their current chat with; a second untracked chat could form on a fresh browser; Remove access then a link share read as denied instead of the link's role
decisions: [dec.2026-11-17.one-chat-per-playbook]
added: [obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant]
changed: [obj-lb-playbook.l.chat]
removed: []
```
