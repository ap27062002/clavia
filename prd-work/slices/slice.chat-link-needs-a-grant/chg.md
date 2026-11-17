---
id: chg.2026-11-17.chat-link-needs-a-grant
kind: change
title: A chat link opens only for its owner and the people it is shared with
slice: slice.chat-link-needs-a-grant
status: open
---

# A chat link opens only for its owner and the people it is shared with

## 1. Why
Privacy bug (verified on QA 17 Nov by the coordinator): `/chat/c/<caseId>` showed a chat's whole
conversation to anyone signed in, even a chat never shared with them or one whose share had been
removed, because `denied` trusted only whether the case record carried an owner — always true,
thanks to the platform's app-wide VIEW role on every chat record. `fe:data/chatShare.ts` now
reads `canRead` off the chat's own grants (owner, a named `u` row, or the link's `g` row, with
the existing record-read fallback, LB-912) rather than the record's merged rights, and every
mount that can resume a chat by id hides its conversation while that is still loading, so a
stranger's turns never flash on screen first. No book row changes: the book is right (code
error).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.only-the-starter-may-read-it | n/a | part-1-chat/chat-thread/00-about.md | kept as written; the code now follows it; why: bug:chat-link-needs-a-grant, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.chat-link-needs-a-grant
why: a chat link opened in full for a stranger; the code now follows the book's rule, and the book is kept
decisions: [dec.2026-10-31.chat-sharing-follows-the-enterprise-chat]
added: []
changed: []
removed: []
```
