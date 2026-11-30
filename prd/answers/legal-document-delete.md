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
- **Its own rules:** 11 (4 decided, 1 removed, 6 today).
- **Linked things it reaches:** 9 rows. **People part way through:** 0 rows.
- **At a glance:** legal-comment.l.document → cascade; legal-document.l.artifact → cascade; legal-email.l.attachment-document → keep; legal-email.l.document → keep; legal-request.l.main-document → clear; legal-comment.l.document → cascade; legal-email.l.attachment-document → keep; legal-email.l.document → keep; legal-request.l.main-document → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Document | Change`, called with `op: 'delete'`, first reads the caller's app roles and refuses
anyone without a Legal role. It then deletes the document's comment threads, then the document row
with every version on it, clears the request's main document when it named this one, and writes one
activity line, "deleted {title}". `op: 'restore'` is refused. Who may delete is now read as the Legal side:
the Legal access role, read against `legalSideRoleIds` in the settings row's `legalAccess`
(dec.2026-11-19.side-and-level-roles-given-by-six-teams, which answers
q.legal-request-whether-the-role-gated-actions-move-to-the-team for a document's Delete). Until the code
reads that role, its check is a gap. Since 2026-11-03 (LB-329) the server
does what [legal-document.r.a-documents-own-delete-is-permanent](../part-4-requests/legal-document/00-about.md) decided, under
dec.2026-11-03.a-document-delete-is-permanent-and-legal-only.

Since LB-329 the screen asks first: Delete opens "Delete {title}?", which warns when the document
is out for signature or signed, and only its own Delete button sends the call. The toast that
follows offers no Undo. Delete is offered today only to a holder of the app's Legal role, as the server checks; the decided reading is the Legal side (legal-document.delete.r.only-legal-may-delete). The uploaded file of each version also stays in cloud storage
(`f.2026-11-03-delete-leaves-stored-files`).

(from [part-4-requests/legal-document/delete.md](../part-4-requests/legal-document/delete.md))

## 2. Rules it follows

#### legal-document.delete.r.a-missing-document-is-refused · A document that does not exist is refused
**If** `documentId` names no row, **the system shall** refuse with "no such document" and write nothing — the same refusal rename and restore both get, since all three ops share the one check. A document deleted since 2026-11-03 is one of these: its row is gone.
- Status: today.
- Example legal-document.delete.x.no-such-document: Given a caller sends a documentId no row matches. When Legal Document | Change runs with op delete. Then it refuses with "no such document".

#### legal-document.delete.r.only-legal-may-delete · Only someone with a Legal role may delete a document
**If** the caller holds none of the app's Legal roles, **the system shall** refuse the delete with "Only legal can delete a document." and write nothing. A failed roles read stops the run before anything is deleted.
- Status: today; answered: q.legal-document-delete-who-may.
- Example legal-document.delete.x.a-requester-cannot-delete: Given Nora asked for RQ-1004 and is on the Non-Legal side (no Legal access role). When she sends a delete for initech-msa by hand. Then it refuses with "Only legal can delete a document."; read back: the document, its versions and its comment threads are all still there.

#### legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete · A document hidden by the old flag refuses a second delete
**If** the document still carries `removed` true — only documents hidden before 2026-11-03 do — **the system shall** refuse a delete with "already deleted" and leave it as it is.
- Status: today; answered: q.legal-document-delete-already-hidden.
- Example legal-document.delete.x.already-deleted: Given the Northwind NDA was hidden by the old flag before 2026-11-03. When Ana sends a delete for it again. Then it refuses with "already deleted", and the row stays hidden as it was.

#### legal-document.delete.r.a-delete-takes-the-threads-and-the-row · A delete takes the comment threads and the row with every version, for good
**When** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document, **the system shall** delete every comment thread on it, then the document row with every version on it, clear `mainDocumentId` on the request when it named this document, and write one activity line reading "deleted {title}", in that order, so a run that stops part way can be run again and finishes the rest.
- Status: today.
- Example legal-document.delete.x.delete-takes-the-row: Given the Northwind NDA is RQ-1052's main document, with three versions and two comment threads. When Ana, who holds the Legal access role, deletes it. Then both comment threads, the row and all three versions are gone; RQ-1052 no longer names a main document; an activity line reads "deleted Northwind NDA"; read back: the document, its threads and its versions read back as not found.

#### legal-document.delete.r.a-delete-erases-every-versions-editable-doc · A delete erases every version's editable doc too
**When** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document, **the system shall** erase every version's own editable doc with it, the newest version's live doc among them, in the same run and before the document row goes, so a run that stops part way can be run again and finishes the rest, as legal-document.delete.r.a-delete-takes-the-threads-and-the-row does. The platform still has no doc delete call (o.06: `DELETE /api/doc` answers 405), so the run deletes each version's doc record (`e_artifact_doc`, found by the version's handle); once it is gone, a read or a write of that handle answers 404 for everyone. Built on QA on 2026-11-30 (dec.2026-11-30.a-delete-erases-each-versions-doc-record): Legal Document | Change (`6add049ef14ba609d4f9200e`) v34, deployment 24. Evidence: test run 6b0c92bda101da58109db6cf erased both copies, and the Doc API reads after it (6b0c92d791f33f70ab7e2695, 6b0c92d8a101da58109dbfcf, 6b0c92daa101da58109dbffd, 6b0c92dba101da58109dc04e) each answered 404. A document deleted before that deploy keeps its copies (F-2026-11-30-861134).
- Status: today; answered: q.every-version-editable-history-and-delete.
- Example legal-document.delete.x.every-versions-doc-goes: Given RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable, and Ana typed into v1 and v3. When Ana deletes the Northwind NDA and confirms. Then the row, all three versions and each version's editable doc are gone in the same run; read back: a read of any of the three editable docs by its handle finds nothing, and RQ-1750's Documents tab no longer lists the NDA.

#### legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A delete goes ahead while the platform cannot erase a version's copy
**If** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document and the platform cannot erase one of its versions' editable copies, **then the system shall** still delete the document as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says, so it leaves the app and nobody can open its copies from the app, and **shall** leave each copy with its saved history inside the platform until the platform supports a doc delete, when it is purged. The platform has no supported doc delete call (o.06: `DELETE /api/doc` answers 405); since 2026-11-30 the delete erases each version's doc record instead (legal-document.delete.r.a-delete-erases-every-versions-editable-doc). When that erase itself fails, the run on QA now stops before the document row goes, which is not what this rule says; that difference waits on a person (F-2026-11-30-927783). Built on QA on 2026-11-14: Legal Document | Change (`6add049ef14ba609d4f9200e`) deployed v9 (saved v10) no longer refuses such a delete, and still refuses while a version is out for signature. Evidence: test run 6af75d4bebff035f1a4f96a9 (a three-version document deleted), live run 6af75e11ebff035f1a500b35, and the envelope-out refusal 6af75d32ebff035f1a4f7af8. The delete is permanent: a restore answers "A deleted document cannot be brought back.". Each version's working Word file still stays in the request's SharePoint folder (legal-document.delete.r.each-versions-word-file-on-delete is not built: f.2026-11-14-the-platform-has-no-doc-delete).
- Status: decided; answered: q.legal-document-delete-with-no-platform-doc-delete.
- Example legal-document.delete.x.a-copy-that-cannot-be-erased: Given RQ-1750's Northwind NDA has v1 to v3, all added after every version became editable, and the platform cannot delete a doc. When Ana deletes the Northwind NDA and confirms. Then the delete goes through: the NDA, its three versions and its threads are gone, and the Activity tab shows "deleted Northwind NDA"; no "cannot be deleted yet" message is shown; read back: RQ-1750's Documents tab no longer lists the NDA, and no screen or call of the app opens any of the three versions' editable docs.

#### legal-document.delete.r.refused-until-every-copy-can-be-erased · Removed 2026-11-14: a delete was refused until every version's copy could be fully erased
**If** someone deleted a document and the platform could not fully erase one of its versions' editable copies, **then the system would** refuse the delete. The PM's "9B" of 2026-11-11 said so. He overruled it on 2026-11-14 (q.legal-document-delete-with-no-platform-doc-delete): legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased holds now. Kept as the record.
- Status: removed.

#### legal-document.delete.r.each-versions-word-file-on-delete · A delete removes each version's working Word file
**When** a document whose versions have working Word files in the request's folder is deleted, **the system shall** delete each version's working Word file from the request's folder in the same run, and a Word session open on one of them **shall** end with the file. Not built yet.
- Status: decided; answered: q.legal-document-delete-each-versions-word-file.
- Example legal-document.delete.x.the-word-files-of-a-deleted-nda: Given v1 and v3 of the Northwind NDA were each opened in Word, so the request's SharePoint folder holds a working file for each. When Ana deletes the Northwind NDA and confirms. Then both working files are deleted from the request's folder in the same run; read back: the request's SharePoint folder, listed after the delete, shows neither file.

#### legal-document.delete.r.nothing-brings-a-deleted-document-back · Nothing brings a deleted document back
**If** anyone asks to restore a document, **the system shall** refuse: a document that still exists answers "A deleted document cannot be brought back.", and one deleted since 2026-11-03 answers "no such document". The delete's toast offers no Undo (LB-329), so the app never asks.
- Status: today; answered: q.legal-document-delete-no-restore-after-the-toast.
- Example legal-document.delete.x.undo-on-the-toast-fails: Given Ana deleted the Northwind NDA 4 seconds ago; its toast offers no Undo. When a call asks `Legal Document | Change` to restore it. Then the restore is refused with "no such document", and the document stays gone.

#### legal-document.delete.r.the-decided-rule-is-permanent-not-this · A document's own delete is decided to be permanent, confirmed before it runs, not undone after
**The system shall** be built so a document's own Delete asks for confirmation first — the same shape [legal-request.delete](../part-4-requests/legal-request/delete.md) uses — and, once confirmed, destroys the row and every version on it for good, with no restore and no Undo toast afterwards. [legal-document.r.a-documents-own-delete-is-permanent](../part-4-requests/legal-document/00-about.md) settled the permanence under [dec.2026-10-28.delete-is-a-hard-delete](../decisions/dec.2026-10-28.delete-is-a-hard-delete.md); the PM confirmed the confirm-first shape on 2026-10-31. The server half runs since 2026-11-03; the screen half — the question first, no Undo — since LB-329.
- Status: decided.
- Example legal-document.delete.x.the-decided-rule-versus-today: Given the Northwind NDA has three versions. When Ana deletes it, meaning for it to be gone for good. Then the server destroys the row and all three versions, and nothing offers to put them back; the screen asks "Delete Northwind NDA?" first, and its toast offers no Undo; read back: reopening the request's document list afterward shows no trace of the Northwind NDA, and its activity thread shows "deleted Northwind NDA".

#### legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first · A document out for signature or signed may be deleted, after a warning
**When** someone deletes a document that is out for signature or signed, **the system shall** say so in the question before it runs — that the document is out for signature, or signed — and delete it only once they confirm. The server does not block it. This is kept knowingly against q.legal-request-signing-the-envelope-locks-the-documents, which blocks the delete until the envelope is voided, for the PM to confirm (`f.2026-11-03-document-delete-against-the-envelope-lock`).
- Status: decided; answered: q.legal-document-delete-out-for-signature.
- Example legal-document.delete.x.a-signed-document-warns: Given the Initech MSA on RQ-1004 is signed. When Ana presses Delete on it. Then the question says it is signed before anything is deleted; once she confirms, it is deleted like any other document.

## 3. What happens to linked things

### Links this action changes

- **legal-comment.l.document** (legal-comment → legal-document): **cascade**. Every comment thread on the document is deleted in the same run, before the document row.
  - Rule [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) · A delete takes the comment threads and the row with every version, for good (its words are above).
- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **cascade**. The app's handle to every version's editable doc goes with the row, so nobody can open a copy from the app; each version's doc record is erased in the same run, before the row (dec.2026-11-30.a-delete-erases-each-versions-doc-record); a copy that cannot be erased stays inside the platform to be purged (dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge).
  - Rule [legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased](../part-4-requests/legal-document/delete.md) · A delete goes ahead while the platform cannot erase a version's copy (its words are above).
- **legal-email.l.attachment-document** (legal-email → legal-document): **keep**. An email's attachment list keeps naming the deleted document and the version it actually sent, for the same reason.
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) (decided): **The system shall** keep an email's row and its activity line unchanged when the document it was sent from, or any document it attached, is later deleted, because the email is the record of what already left the mailbox, not a live view of the document today.
- **legal-email.l.document** (legal-email → legal-document): **keep**. An email already sent or drafted from this document keeps naming it by id; the email is the record of what already left the mailbox, not a live view of the document, so deleting the document does not unsend or change it.
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
- **legal-request.l.main-document** (legal-request → legal-document): **clear**. When the request's `mainDocumentId` named the deleted document it is cleared, so the request never points at a document that has gone.
  - Rule [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) · A delete takes the comment threads and the row with every version, for good (its words are above).

### Things that point at this legal-document, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-comment.l.document** (legal-comment stores it at `documentId`): **cascade**. Home: [legal-comment.l.document](../part-4-requests/legal-comment/00-about.md).
  - Rule [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) (decided): **When** a document or a request is deleted, **the system shall** destroy every comment thread on it in the same run and for good, so nothing of a thread is left hidden or orphaned behind a record that has gone.
- **legal-email.l.attachment-document** (legal-email stores it at `attachments[].docId`): **keep**. Home: [legal-email.l.attachment-document](../part-4-requests/legal-email/00-about.md).
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
- **legal-email.l.document** (legal-email stores it at `documentId`): **keep**. Home: [legal-email.l.document](../part-4-requests/legal-email/00-about.md).
  - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
- **legal-request.l.main-document** (legal-request stores it at `mainDocumentId`): **clear**. Home: [legal-request.l.main-document](../part-4-requests/legal-request/00-about.md).
  - Rule [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) · A delete takes the comment threads and the row with every version, for good (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased](../part-4-requests/legal-document/delete.md) · A delete goes ahead while the platform cannot erase a version's copy (decided; answered: q.legal-document-delete-with-no-platform-doc-delete).
- **changed-while-open**: n/a, the request page reloads its document list after the delete call, so the deleted document simply disappears from the tab; there is no unsaved edit on the Delete menu item itself to lose.
- **copy**: n/a, deleting copies nothing.
- **input-while-busy**: n/a, `docGate` gates the whole document pane to one call at a time, so a second Delete (or any other document action) while one is still running does not start a second call.
- **outside**: [legal-document.delete.x.undo-on-the-toast-fails](../part-4-requests/legal-document/delete.md). Given Ana deleted the Northwind NDA 4 seconds ago; its toast offers no Undo. When a call asks `Legal Document | Change` to restore it. Then the restore is refused with "no such document", and the document stays gone.
- **part-done**: [legal-document.delete.r.a-delete-erases-every-versions-editable-doc](../part-4-requests/legal-document/delete.md) · A delete erases every version's editable doc too (today; answered: q.every-version-editable-history-and-delete).
- **same-time**: [legal-document.delete.r.a-missing-document-is-refused](../part-4-requests/legal-document/delete.md) · A document that does not exist is refused (today).
- **time**: n/a, it takes effect the moment the question's Delete is pressed; the toast offers no Undo.
- **who-may**: [legal-document.delete.r.only-legal-may-delete](../part-4-requests/legal-document/delete.md) · Only someone with a Legal role may delete a document (today; answered: q.legal-document-delete-who-may).

## 8. Where the screen says something else

- screen.request-page.delete-document shows: "Delete". What really happens: opens the question below first; once confirmed, deletes for good with no Undo; offered only to the Legal side (legal-document.delete.r.only-legal-may-delete, under dec.2026-11-03.a-document-delete-is-permanent-and-legal-only; the side read as the Legal access role, dec.2026-11-19.side-and-level-roles-given-by-six-teams) (rule [legal-document.delete.r.the-decided-rule-is-permanent-not-this](../part-4-requests/legal-document/delete.md)).

## 9. Rules on other pages that decide part of this

- [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (decided).
- [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) · Deleting a document or a request destroys its comments for good (decided).

## 10. Open questions on the way

- [q.every-version-editable-history-and-delete](../part-0-front/features.md) (one-way door, answered): History and delete, once every version has its own copy. Asked in the same comment, question 10. If no answer: wait.
- [q.legal-document-delete-already-hidden](../part-4-requests/legal-document/delete.md) (one-way door, answered): Documents hidden by the old removed flag still hold every version. Are they destroyed now too? If no answer: wait.
- [q.legal-document-delete-and-request-delete-alike](../part-4-requests/legal-document/delete.md) (one-way door, answered): A document's delete is becoming permanent while a request's delete is reversible for now (dec.2026-10-30.delete-is-reversible-for-now). May the two differ? If no answer: wait.
- [q.legal-document-delete-comparison-documents](../part-4-requests/legal-document/delete.md) (one-way door, answered): A comparison of two versions can be saved as its own document. When a document is deleted, do comparisons made from it go too? If no answer: wait.
- [q.legal-document-delete-each-versions-word-file](../part-4-requests/legal-document/delete.md) (one-way door, answered): Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment? If no answer: wait.
- [q.legal-document-delete-is-reversible-after-all](../part-4-requests/legal-document/delete.md) (one-way door, answered): Answering the Restore question just above, the PM accepted the 10-second Undo window as enough and the loss past it as acceptable — which only makes sense if a document's own delete is meant to be reversible for those 10 seconds. That is the opposite of legal-document.delete.r.the-decided-rule-is-permanent-not-this, decided on 2026-10-28 and confirmed on 2026-10-30, which says a document's own delete must destroy the row and every version for good, with no undo at all — not even for 10 seconds. Does today's answer quietly reverse that decision for a document's own delete, or does the permanent rule still stand as the target and this answer only settles what happens inside a 10-second window a future permanent delete will not have? If no answer: wait.
- [q.legal-document-delete-no-restore-after-the-toast](../part-4-requests/legal-document/delete.md) (one-way door, answered): Once the delete toast is gone (10 seconds, or the person navigates away, or dismisses it), there is no way back to an undeleted document through the app, even though the automation's own `restore` op still works. Is a standalone Restore control owed somewhere — a filtered "Deleted" view, a row on the document list — or does closing this gap mean building the decided permanent delete instead, which would remove restore altogether rather than exposing it further? If no answer: wait.
- [q.legal-document-delete-out-for-signature](../part-4-requests/legal-document/delete.md) (one-way door, answered): May a document that is out for signature, or signed, be deleted? If no answer: wait.
- [q.legal-document-delete-when-a-copy-cannot-be-erased](../part-4-requests/legal-document/delete.md) (one-way door, open): Since LB-1322 (Legal Document | Change v34 on QA, 2026-11-30) a document's delete erases each version's own editable doc (legal-document.delete.r.a-delete-erases-every-versions-editable-doc) in a step that stops the run on failure, before the document row goes. legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased says the delete goes ahead while a copy cannot be erased, so when that erase itself fails the code and the rule differ (F-2026-11-30-927783). When a version's doc record cannot be erased, does the delete still go ahead, or stop and say so? If no answer: wait.
- [q.legal-document-delete-who-may](../part-4-requests/legal-document/delete.md) (one-way door, answered): The server tests nobody: anyone with a documentId could delete. Once the delete is permanent, who may run it? If no answer: wait.
- [q.legal-document-delete-with-no-platform-doc-delete](../part-4-requests/legal-document/delete.md) (one-way door, answered): The platform has no supported doc delete: `DELETE /api/doc` answers 405, and Naman Kumar confirmed there is none (o.06). Under 9B no document added since every version became editable can ever be deleted, and no request holding one. What does deleting a document, or a request with such a document, do? If no answer: wait.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
