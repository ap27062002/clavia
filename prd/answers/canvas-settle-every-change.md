---
id: book.answer-canvas-settle-every-change
kind: generated
title: What happens when someone does this: Accept every change, reject every change, or reset the review, from the editor's More menu
status: generated
---

# What happens when: Accept every change, reject every change, or reset the review, from the editor's More menu

Action `canvas.settle-every-change`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/settle-every-change.md](../part-1-chat/canvas/settle-every-change.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Accept all" on The document editor, the target (ours: not built yet. the More menu); "Reject all" on The document editor, the target (ours: not built yet. the More menu); "Reset review" on The document editor, the target (ours: not built yet. the More menu).
- **Where the code starts it:** `screen.document-editor.more-accept-all`, `screen.document-editor.more-reject-all`, `screen.document-editor.more-reset-review`.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). In the document editor beside the chat, the More menu has three items that
act on the whole review at once: Accept all, Reject all and Reset review. A person who has read every change
does not have to press Accept nine times. The other three items of the same menu only copy or show the review,
and are canvas.copy-or-show-a-clean-copy.

This page was made on 2026-11-19 (chg.2026-11-19.chat-panel-actions), because the rule sat on the canvas thing
page and no ticket was made from it. Whose edits Accept all and Reset review touch are one-way doors for the PM.

(from [part-1-chat/canvas/settle-every-change.md](../part-1-chat/canvas/settle-every-change.md))

## 2. Rules it follows

#### canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole · The whole review can be accepted, rejected or reset in one move
**The system shall** offer, from the editor's More menu, a way to accept every change at once, to reject every change at once, and to put the review back as it was drafted, so a person who has read the whole thing is not made to press Accept nine times.
- Status: decided.
- Example canvas.x.a-redline-is-read-and-worked-through: Given a lawyer has sent northwind-nda.docx with the NDA playbook, and the redline has come back. When they open the editor, read the changes, accept one, then open the list of playbook positions. Then the editor is titled "northwind-nda (Clavia redline).docx", with a note under it naming the source file and the playbook version it was reviewed against; each change is struck through and underlined in the page, with a card beside it carrying the edit, the playbook position behind it and its fallback, a Reject and an Accept; the accepted one collapses to a line naming its clause, with Undo; the positions list shows every position that was checked, including the ones that already matched and the one that was not found in this document; the whole review can be accepted, rejected or put back as drafted from one menu; read back: reopening the editor shows the accepted change settled and the rest still proposed, and the positions list says the same.
- Example canvas.settle-every-change.x.nine-changes-are-accepted-in-one-press: Given a redline of the Northwind NDA with nine changes, all still open, beside the chat. When the lawyer opens More and presses Accept all, then opens More again and presses Reset review. Then after Accept all, all nine changes are accepted at once, and each card folds to its accepted line; after Reset review, all nine changes are open again, as Clavia drafted them; read back: the change column shows nine open cards, and pressing Reject all then rejects all nine.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md). Answered question: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- **copy**: n/a, it copies nothing; it settles the changes of the one document in the panel.
- **deleted-link**: n/a, it reads no other stored thing; it acts on the changes of the document in the panel.
- **empty-input**: [q.canvas-accept-all-also-takes-the-persons-own-edits](../part-1-chat/canvas/00-about.md). Answered question: In the shared Chat prototype Accept all and Reject all decide Clavia's open changes and also keep or drop the person's own tracked edits, so Reject all deletes what the person typed. Each says how many it decided, or "No open changes". Reject all is described as "Keep the counterparty's wording". On the request page's editor, Accept all and Reject all act on Clavia's changes only, and the person's own marks have their own menu items (q.legal-document-show-changes-lists-clavias-only, q.legal-document-manual-marks-settled-from-the-menu). Deleting the person's work waits for you. What do Accept all and Reject all touch?
- **outside**: n/a, it changes the document in the app and sends nothing out.
- **same-time**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.canvas-accept-all-also-takes-the-persons-own-edits](../part-1-chat/canvas/00-about.md) (one-way door, answered): In the shared Chat prototype Accept all and Reject all decide Clavia's open changes and also keep or drop the person's own tracked edits, so Reject all deletes what the person typed. Each says how many it decided, or "No open changes". Reject all is described as "Keep the counterparty's wording". On the request page's editor, Accept all and Reject all act on Clavia's changes only, and the person's own marks have their own menu items (q.legal-document-show-changes-lists-clavias-only, q.legal-document-manual-marks-settled-from-the-menu). Deleting the person's work waits for you. What do Accept all and Reject all touch? If no answer: wait.
- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, answered): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
