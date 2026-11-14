---
id: chg.2026-11-14.lb-621-commenter-chat
kind: change
title: A Commenter on a shared chat reads and comments, with no composer
slice: slice.lb-621-commenter-chat
status: open
---

# A Commenter on a shared chat reads and comments, with no composer

## 1. Why
LB-621: a Commenter on a shared playbook chat could prompt the agent, and could not comment on the
playbook. `fe:data/chatShare.ts` now holds each chat right to the person's own grant on the chat as
well as the record's rights (owner and Admin everything, Contributor writes, renames and comments,
Commenter comments only; while the grant is read, or when it cannot be, someone else may only read and
comment). The QA automation Legal Playbook | Comments also lets in anyone with a role on the playbook's
own chat. No book row changes: the book is right (code error).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | n/a | part-2-playbooks/obj-lb-playbook/00-about.md | kept as written; the code now follows it; why: the two gap rows, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-621-commenter-chat
why: a Commenter on a shared chat could prompt and could not comment; the code now follows the book's rule, and the book is kept
decisions: [dec.2026-10-31.legal-request-where-the-read-boundary-sits, dec.2026-11-14.lb-621-commenter-comment-ops, dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current, dec.2026-11-14.lb-621-link-opens-draft-comments]
added: []
changed: []
removed: []
```
