---
id: book.answer-legal-request-delete
kind: generated
title: What happens when someone does this: Delete a request for good
status: generated
---

# What happens when: Delete a request for good

Action `legal-request.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/delete.md](../part-4-requests/legal-request/delete.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Delete" on Intake list (target, no code yet: inside screen.intake-list.row-more, under dec.2026-10-28.prototype-is-the-target. The row menu holds two items today and neither deletes. `Legal Intake | Update Field` takes a `removed` field, a soft delete with an Undo, but the PM answered on 2026-10-29 that the decision stands and the code is the one in the wrong, so Delete still means a permanent delete here and this row is not re-described as a soft one); "Delete Request" on Request page (target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds two items today and neither deletes. The soft-delete field the new automation takes does not make this a soft delete: the PM kept the permanent delete on 2026-10-29 and called the code the gap).
- **Where the code starts it:** `screen.intake-list.row-delete`, `screen.request-page.more-delete`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 7 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → cascade; legal-comment.l.request → cascade; legal-document.l.request → cascade; legal-activity.l.request → cascade; legal-comment.l.request → cascade; legal-document.l.request → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A target. dec.2026-10-28.delete-is-a-hard-delete settles that Delete takes a request away for good, with its thread, its documents and its comments, refuses while a contract opened from it exists, and never hands its number out again. The PM confirmed on 2026-10-29 that this stands and that the code is the gap. No screen deletes today; the only thing in the code is the deleted flag `Legal Intake | Update Field` sets, which hides a request and keeps it (legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps), and which is not what Delete means.

It replaced the retired delete page under chg.2026-10-29.intake-moves-to-legal-objects, carrying its decided rules under new ids. The follower and deal-team lists go with the request, because they are fields of it (dec.2026-10-29.people-are-lists-on-the-request).

(from [part-4-requests/legal-request/delete.md](../part-4-requests/legal-request/delete.md))

## 2. Rules it follows

#### legal-request.delete.r.takes-the-thread · Deleting a request takes its whole thread
**When** a request is deleted, **the system shall** delete every line of its thread in the same run, so no line is left pointing at a request that has gone.
- Status: decided.
- Example legal-request.delete.x.everything-goes: Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract.

#### legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete
**When** a request is deleted, **the system shall** delete every document on it with all its versions and every comment on those documents, and **if** a contract has been opened from the request, **then it shall** refuse the delete and name that contract.
- Status: decided.
- Example legal-request.delete.x.everything-goes: Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract.

#### legal-request.delete.r.a-number-is-never-used-again · A deleted number is never handed out again
**When** a request has been deleted, **the system shall** never give its number to another request. Numbers now come from a counter on the settings row that only moves on, so the code already holds to this.
- Status: decided.
- Example legal-request.delete.x.the-number-stays-used: Given RQ-1060 is the highest number handed out, and it has been deleted. When a new ask is submitted. Then the new request is RQ-1061, because the counter never counts back.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **cascade**. Every line of the thread is deleted in the same run.
  - Rule [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (its words are above).
- **legal-comment.l.request** (legal-comment → legal-request): **cascade**. Every comment on the request's documents is deleted.
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **cascade**. Every document on the request is deleted with its versions.
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).

### Things that point at this legal-request, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-activity.l.request** (legal-activity stores it at `requestId`): **cascade**. Home: [legal-activity.l.request](../part-4-requests/legal-activity/00-about.md).
  - Rule [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (its words are above).
- **legal-comment.l.request** (legal-comment stores it at `requestId`): **cascade**. Home: [legal-comment.l.request](../part-4-requests/legal-comment/00-about.md).
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
- **legal-document.l.request** (legal-document stores it at `requestId`): **cascade**. Home: [legal-document.l.request](../part-4-requests/legal-document/00-about.md).
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
  - **legal-comment.l.document** (legal-comment stores it at `documentId`): n/a, no automation in the export deletes a document; taking one off sets its `removed` flag and keeps the row.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, no automation copies a request, so there is no copy to delete beside it.
- **input-while-busy**: n/a, no Delete control exists in the app yet; this page is ours: no-code-yet.
- **outside**: [legal-request.delete.x.everything-goes](../part-4-requests/legal-request/delete.md). Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract.
- **same-time**: [legal-request.delete.x.the-number-stays-used](../part-4-requests/legal-request/delete.md). Given RQ-1060 is the highest number handed out, and it has been deleted. When a new ask is submitted. Then the new request is RQ-1061, because the counter never counts back.
- **time**: [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (decided).
- **who-may**: [q.obj-lb-request-delete-who-may](../part-4-requests/obj-lb-request/delete.md). Open question: Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it.

## 8. Where the screen says something else

- screen.request-page.more-delete shows: Delete Request. What really happens: a target under dec.2026-10-28.delete-is-a-hard-delete: the request menu has no delete today. Whatever the item says must warn that the thread and the replies the person who asked can read go with it (rule [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-delete-who-may](../part-4-requests/obj-lb-request/delete.md) (two-way door, open): Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it. If no answer: a legal admin only.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
