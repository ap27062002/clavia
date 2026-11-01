---
id: book.answer-legal-document-delete
kind: generated
title: What happens when someone does this: Delete a document
status: generated
---

# What happens when: Delete a document

Action `legal-document.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/delete.md](../part-4-requests/legal-document/delete.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Delete" on Request page (the same ⋯ menu, drawn as a danger item).
- **Where the code starts it:** `screen.request-page.delete-document`.
- **Its own rules:** 5 (1 decided, 4 today).
- **Linked things it reaches:** 8 rows. **People part way through:** 0 rows.
- **At a glance:** legal-comment.l.document → cascade; legal-email.l.attachment-document → keep; legal-email.l.document → keep; legal-request.l.main-document → keep; legal-comment.l.document → cascade; legal-email.l.attachment-document → keep; legal-email.l.document → keep; legal-request.l.main-document → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Document | Change`, called with `op: 'delete'`, sets `removed` true and writes an activity
line. **The code treats this as reversible on purpose** — the same automation's `op: 'restore'`
clears the flag, and the delete's own success toast carries an Undo that calls it, rather than
asking for confirmation first. The book's own decided rule,
[legal-document.r.a-documents-own-delete-is-permanent](../part-4-requests/legal-document/00-about.md), says a document's own delete
must be permanent, with no restore, the same as a request's. This page is the code as it runs
today; it does not re-decide that rule.

(from [part-4-requests/legal-document/delete.md](../part-4-requests/legal-document/delete.md))

## 2. Rules it follows

#### legal-document.delete.r.a-missing-document-is-refused · A document that does not exist is refused
**If** `documentId` names no row, **the system shall** refuse with "no such document" and write nothing — the same refusal rename and restore both get, since all three ops share the one check.
- Status: today.
- Example legal-document.delete.x.no-such-document: Given a caller sends a documentId no row matches. When Legal Document | Change runs with op delete. Then it refuses with "no such document".

#### legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete · Deleting an already-deleted document is refused
**If** the document is already marked removed, **the system shall** refuse a second delete with "already deleted".
- Status: today.
- Example legal-document.delete.x.already-deleted: Given the Northwind NDA was deleted yesterday. When Ana presses Delete on it again (for instance by sending the call by hand). Then it refuses with "already deleted".

#### legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo · Today's delete sets the removed flag; the delete's own toast offers Undo rather than asking first
**When** Delete is pressed, **the system shall** set `removed` true, write one activity line reading "deleted {title}", and show a success toast carrying Undo for 10 seconds, rather than a confirmation dialog beforehand — the deliberate choice the developer's own comment states, in tension with the book's decided rule that a document's own delete is permanent.
- Status: today.
- Example legal-document.delete.x.delete-sets-the-flag: Given the Northwind NDA is live, with three versions. When Ana presses Delete. Then removed is set true; the row and all three versions stay in the store; an activity line reads "deleted Northwind NDA"; a toast reads "Northwind NDA deleted" with an Undo button, for 10 seconds — no confirmation was asked first; read back: reopening the document list a minute later no longer shows the Northwind NDA among the live documents, and reopening the request's activity thread still shows the "deleted Northwind NDA" line.

#### legal-document.delete.r.undo-is-the-only-way-back-and-has-no-control-of-its-own · Undo on the delete toast is the only way back, and there is no standalone Restore control
**When** a document is deleted, **the system shall** offer Undo on that one toast only, for 10 seconds, calling `op: 'restore'` on the same documentId; there is no Restore button anywhere else, so a document deleted more than 10 seconds ago, or whose toast was dismissed, has no way back through the app at all.
- Status: today; open: q.legal-document-delete-no-restore-after-the-toast.
- Example legal-document.delete.x.undo-after-the-toast-is-gone: Given Ana deleted the Northwind NDA 20 seconds ago; its toast is gone. When she looks for a way to bring it back. Then there is no Restore button on the document pane, the document list, or anywhere else; the document stays removed; only a hand-sent call to Legal Document | Change with op restore could bring it back, which no screen offers; read back: reopening the document list later still shows no Northwind NDA among the live documents, and no control anywhere on the request page offers to bring it back.

#### legal-document.delete.r.the-decided-rule-is-permanent-not-this · A document's own delete is decided to be permanent, confirmed before it runs, not undone after
**The system shall** be built so a document's own Delete asks for confirmation first — the same shape [legal-request.delete](../part-4-requests/legal-request/delete.md) already uses, and the one the 2026-10-30 spec names for a document too — and, once confirmed, destroys the row and every version on it for good, with no restore and no Undo toast afterwards. [legal-document.r.a-documents-own-delete-is-permanent](../part-4-requests/legal-document/00-about.md) already settled the permanence under [dec.2026-10-28.delete-is-a-hard-delete](../decisions/dec.2026-10-28.delete-is-a-hard-delete.md); the PM confirmed again on 2026-10-31, against today's reversible-for-10-seconds code, that the confirm-first shape is the target and not the toast-and-Undo one. The rules above describe what runs today; they do not reopen the decided one.
- Status: decided.
- Example legal-document.delete.x.the-decided-rule-versus-today: Given the Northwind NDA has three versions. When Ana deletes it, meaning for it to be gone for good. Then the decided rule says the row and all three versions are destroyed, with no restore; today's code instead sets removed true and keeps every version, with Undo for 10 seconds; read back: under the decided rule, reopening the request's document list afterward would show no trace of the Northwind NDA at all; reading it back today still returns the row and all three versions, marked removed.

## 3. What happens to linked things

### Links this action changes

- **legal-comment.l.document** (legal-comment → legal-document): **cascade**. Every comment thread on the document is destroyed too — the decided rule, which no code performs: `Legal Document | Change` writes only `legal_document` and `legal_activity`, and touches no `legal_comment` row at all.
  - Rule [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) (decided): **When** a document or a request is deleted, **the system shall** destroy every comment thread on it in the same run and for good, so nothing of a thread is left hidden or orphaned behind a record that has gone.
- **legal-email.l.attachment-document** (legal-email → legal-document): **keep**. An email's attachment list keeps naming the deleted document and the version it actually sent, for the same reason.
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) (decided): **The system shall** keep an email's row and its activity line unchanged when the document it was sent from, or any document it attached, is later deleted, because the email is the record of what already left the mailbox, not a live view of the document today.
- **legal-email.l.document** (legal-email → legal-document): **keep**. An email already sent or drafted from this document keeps naming it by id; the email is the record of what already left the mailbox, not a live view of the document, so deleting the document does not unsend or change it.
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
- **legal-request.l.main-document** (legal-request → legal-document): **keep**. The request keeps pointing at the deleted document's id on `mainDocumentId`; `Legal Document | Change` never touches `legal_request`.
  - Rule [legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo](../part-4-requests/legal-document/delete.md) · Today's delete sets the removed flag; the delete's own toast offers Undo rather than asking first (its words are above).

### Things that point at this legal-document, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-comment.l.document** (legal-comment stores it at `documentId`): **cascade**. Home: [legal-comment.l.document](../part-4-requests/legal-comment/00-about.md).
  - Rule [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) · Deleting a document or a request destroys its comments for good (its words are above).
- **legal-email.l.attachment-document** (legal-email stores it at `attachments[].docId`): **keep**. Home: [legal-email.l.attachment-document](../part-4-requests/legal-email/00-about.md).
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
- **legal-email.l.document** (legal-email stores it at `documentId`): **keep**. Home: [legal-email.l.document](../part-4-requests/legal-email/00-about.md).
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
- **legal-request.l.main-document** (legal-request stores it at `mainDocumentId`): **keep**. Home: [legal-request.l.main-document](../part-4-requests/legal-request/00-about.md).
  - Rule [legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo](../part-4-requests/legal-document/delete.md) · Today's delete sets the removed flag; the delete's own toast offers Undo rather than asking first (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **changed-while-open**: n/a, the request page reloads its document list after the delete call, so the deleted document simply disappears from the tab; there is no unsaved edit on the Delete menu item itself to lose.
- **copy**: n/a, deleting copies nothing.
- **input-while-busy**: n/a, `docGate` gates the whole document pane to one call at a time, so a second Delete (or any other document action) while one is still running does not start a second call.
- **outside**: [legal-document.delete.x.undo-after-the-toast-is-gone](../part-4-requests/legal-document/delete.md). Given Ana deleted the Northwind NDA 20 seconds ago; its toast is gone. When she looks for a way to bring it back. Then there is no Restore button on the document pane, the document list, or anywhere else; the document stays removed; only a hand-sent call to Legal Document | Change with op restore could bring it back, which no screen offers; read back: reopening the document list later still shows no Northwind NDA among the live documents, and no control anywhere on the request page offers to bring it back.
- **same-time**: [legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete](../part-4-requests/legal-document/delete.md) · Deleting an already-deleted document is refused (today).
- **time**: n/a, it takes effect the moment Delete is pressed; the only timing that matters is the toast's own 10-second Undo window, covered above.
- **who-may**: n/a, the automation itself tests nobody — see legal-document.conflict.change-tests-nobody; the screen gates the Delete menu item to a lawyer or a legal admin.

## 8. Where the screen says something else

- screen.request-page.delete-document shows: "Delete". What really happens: sets `removed`, offers Undo for 10 seconds; nothing is destroyed, and the book's own decided rule says it should be (rule [legal-document.delete.r.the-decided-rule-is-permanent-not-this](../part-4-requests/legal-document/delete.md)).

## 9. Rules on other pages that decide part of this

- [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) · Deleting a document or a request destroys its comments for good (decided).
- [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (decided).

## 10. Open questions on the way

- [q.legal-document-delete-is-reversible-after-all](../part-4-requests/legal-document/delete.md) (one-way door, answered): Answering the Restore question just above, the PM accepted the 10-second Undo window as enough and the loss past it as acceptable — which only makes sense if a document's own delete is meant to be reversible for those 10 seconds. That is the opposite of legal-document.delete.r.the-decided-rule-is-permanent-not-this, decided on 2026-10-28 and confirmed on 2026-10-30, which says a document's own delete must destroy the row and every version for good, with no undo at all — not even for 10 seconds. Does today's answer quietly reverse that decision for a document's own delete, or does the permanent rule still stand as the target and this answer only settles what happens inside a 10-second window a future permanent delete will not have? If no answer: wait.
- [q.legal-document-delete-no-restore-after-the-toast](../part-4-requests/legal-document/delete.md) (one-way door, answered): Once the delete toast is gone (10 seconds, or the person navigates away, or dismisses it), there is no way back to an undeleted document through the app, even though the automation's own `restore` op still works. Is a standalone Restore control owed somewhere — a filtered "Deleted" view, a row on the document list — or does closing this gap mean building the decided permanent delete instead, which would remove restore altogether rather than exposing it further? If no answer: wait.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
