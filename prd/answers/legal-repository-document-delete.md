---
id: book.answer-legal-repository-document-delete
kind: generated
title: What happens when someone does this: Delete a document, with Undo while the message shows
status: generated
---

# What happens when: Delete a document, with Undo while the message shows

Action `legal-repository-document.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/delete.md](../part-6-vault/legal-repository-document/delete.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Delete, shown as a dangerous action" on Delete dialog (ours: the dialog's buttons, second).
- **Where the code starts it:** `screen.repository-delete-dialog.delete`.
- **Its own rules:** 10 (9 decided, 1 removed).
- **Linked things it reaches:** 4 rows. **People part way through:** 1 rows.
- **At a glance:** legal-repository-import.l.document → cascade; legal-review-row.l.repository-document → keep; legal-repository-import.l.document → cascade; legal-review-row.l.repository-document → keep; people in legal-repository-document.s.past-retention → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal user picks Delete in a row's ⋯ menu on the list; only the row menu offers it. A dialog asks
first. On Delete, the row leaves the list at once and a message "<name> deleted." offers Undo. Undo,
while the message shows, puts the document back as it was. Once the message is gone, the document,
its custom fields, its import and its stored file are gone for good, for everyone. Nothing of this
is built yet (`ours: no-code-yet`).

There is no restore and no archive (legal-repository-document, section 10). Its counterparty names
go with it: they were kept on the document only (dec.2026-11-15.counterparty-is-free-text-on-each-document). A Clavia document's
envelope, retried by DocuSign after the delete, is q.legal-repository-import-clavia-after-delete.
Where the stored file sits, and so what erasing it takes, is
q.legal-repository-document-where-files-are-stored. The delete writes no history row
(legal-repository-document.history.none). The other way a document goes is
legal-repository-document.erase-after-retention.

(from [part-6-vault/legal-repository-document/delete.md](../part-6-vault/legal-repository-document/delete.md))

## 2. Rules it follows

#### legal-repository-document.delete.r.asks-first · Delete asks first, naming the document
**When** a Legal user picks Delete in a document row's ⋯ menu, **the system shall** ask first, in a dialog titled "Delete "<document name>"?" that says "It is removed from the repository for everyone.", with Cancel and a Delete button shown as a dangerous action; Cancel closes the dialog and changes nothing.
- Status: decided.
- Example legal-repository-document.delete.x.raj-cancels: Given "Orbit SOW" is on the list. When Raj, a Legal Junior, opens its row's ⋯ menu, picks Delete, then presses Cancel. Then the dialog read "Delete “Orbit SOW”?" and "It is removed from the repository for everyone."; it closes and nothing changes; read back: Raj's list still shows "Orbit SOW", and opening it shows every field as before.

#### legal-repository-document.delete.r.the-row-goes-and-undo-shows · Delete takes the row off at once and offers Undo while the message shows
**When** a Legal user presses Delete in the dialog, **the system shall** take the row off their list at once and show "<name> deleted." with Undo; Undo, pressed while the message is on screen, puts the document back exactly as it was.
- Status: decided.
- Example legal-repository-document.delete.x.ana-deletes-and-undoes: Given "Acme MSA" has 3 custom fields. When Ana, a Legal Senior, deletes it in the dialog, then presses Undo while "Acme MSA deleted." shows. Then the row left her list at once, and comes back in its place; read back: Ana opens "Acme MSA"; its 3 custom fields, its file and its Last updated are as before.

#### legal-repository-document.delete.r.gone-for-good-once-the-message-goes · Once the message is gone, the document is gone for good
**When** the "<name> deleted." message leaves the screen without Undo, **the system shall** treat the document as deleted for good for every Legal user: no Undo, no restore, and no person or role can bring it back.
- Status: decided.
- Example legal-repository-document.delete.x.ana-deletes-for-good: Given "Acme MSA" is Active, has 3 custom fields, the import it came from, and its stored PDF. When Ana deletes it and lets "Acme MSA deleted." leave the screen. Then the document, its 3 custom fields, its import and its PDF are all deleted; read back: Raj reloads the list; "Acme MSA" is not there, a search for it finds nothing, the switcher does not list it, and the Counterparty chip no longer counts it; no screen offers to bring it back.

#### legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file · A delete takes the document's custom fields, its import and its stored file with it
**When** a document is deleted, **the system shall** delete the document row with the list of custom fields it holds, the import it came from, its stored file and, for a Clavia document, its certificate of completion, together and for good, so nothing of the document is left to open, find, list or download; the Intake request keeps its own copy of the certificate.
- Status: decided.
- Example legal-repository-document.delete.x.ana-deletes-for-good: Given "Acme MSA" is Active, has 3 custom fields, the import it came from, and its stored PDF. When Ana deletes it and lets "Acme MSA deleted." leave the screen. Then the document, its 3 custom fields, its import and its PDF are all deleted; read back: Raj reloads the list; "Acme MSA" is not there, a search for it finds nothing, the switcher does not list it, and the Counterparty chip no longer counts it; no screen offers to bring it back.
- Example legal-repository-document.delete.x.a-document-due-for-the-erase: Given "Birch Labs NDA 2016" expired on 1 Jul 2017; its 7 years have ended and it waits for tonight's retention run. When in the afternoon, Meera, a Legal Admin, deletes it and lets the message go. Then it is deleted with its custom fields, its import and its file at once; read back: that night's retention run finds nothing of it to erase, and the list has no "Birch Labs NDA 2016".

#### legal-repository-document.delete.r.leaving-the-page-sends-it · Leaving the page or closing the browser while the message shows deletes the document
**When** a Legal user leaves the Repository, opens a document, or closes the browser while the "<name> deleted." message still shows, **the system shall** delete the document for good then, as if the message had gone, and the message shall go with it, so Undo is no longer offered.
- Status: decided.
- Example legal-repository-document.delete.x.meera-goes-to-intake: Given Meera, a Legal Admin, deletes "Birch Labs NDA". When while "Birch Labs NDA deleted." still shows, she picks Intake in the rail. Then the document is deleted for good as she leaves; read back: Meera comes back to the Repository; "Birch Labs NDA" is not there, and Raj's list no longer shows it after a reload.
- Example legal-repository-document.delete.x.meera-closes-the-browser: Given Meera, a Legal Admin, deletes "Kestrel DPA". When while "Kestrel DPA deleted." still shows, she closes the browser. Then the document is deleted for good, with its custom fields, its import and its file; read back: Raj reloads the list; "Kestrel DPA" is not there, and Meera, opening the Repository again, sees no message and no Undo.

#### legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows · A browser cut off while the message shows
**If** the browser crashes, or loses its connection, while the "<name> deleted." message still shows, **then the system shall** still delete the document for good once the message's time is up, since no Undo can arrive.
- Status: decided.
- Example legal-repository-document.delete.x.meeras-laptop-loses-wifi: Given Meera deletes "Orion MSA", and her laptop loses its connection while "Orion MSA deleted." shows. When the message's time is up, and Meera's laptop comes back online an hour later. Then "Orion MSA" is deleted for good, as if the message had gone; read back: Raj reloads the list; "Orion MSA" is not there.

#### legal-repository-document.delete.r.when-the-delete-is-made · The delete is made on the server, held from the press until the message goes
**The system shall** hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first, or at once when the person leaves the Repository, opens a document or closes the browser, and until then keep the document stored and shown to other Legal users.
- Status: decided.
- Example legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows: Given Ana deletes "Orbit SOW", and "Orbit SOW deleted." shows on her screen. When Raj reloads his list while her message still shows, and again after it has gone. Then the first time, "Orbit SOW" is still on Raj's list; read back: the second time, it is not, and the server holds no "Orbit SOW".

#### legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends · A gone document refuses what a page still showing it sends
**If** a save, a download or a second delete arrives for a document that is already gone (deleted for good or erased), **then the system shall** refuse it with "This document was deleted.", change nothing, and the page that sent it shall show the document as deleted, with the way back to the list.
- Status: decided.
- Example legal-repository-document.delete.x.raj-edits-a-deleted-document: Given Raj has "Orbit SOW" open on its details page; Ana deletes it, and her Undo message goes. When Raj picks DPA in Type on his open page. Then the save is refused with "This document was deleted." and nothing is stored; his page shows "Orbit SOW" as deleted, with "← Repository" to go back.
- Example legal-repository-document.delete.x.two-people-delete-one-document: Given Ana and Raj both have the list open on "Orbit SOW". When both delete it, and Ana's message goes first. Then Ana's delete takes the document; Raj's, when his message goes, is refused as deleted and changes nothing.

#### legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted · A row still In process cannot be deleted
#### legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted · A row still In process cannot be deleted
- Status: removed.

#### legal-repository-document.delete.r.a-delete-that-stops-part-way · A delete that stops part way retries, then surfaces so a person can finish it by hand
**If** a sent delete stops part way (the document is gone but a custom field, the import or the stored file is not, or the reverse), **then the system shall** retry the rest automatically, for 3 attempts, keeping the document off every list and refusing every read of it as deleted meanwhile; if it is still not finished once those 3 attempts are used up, the system shall bring the document back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand.
- Status: decided.
- Example legal-repository-document.delete.x.the-file-store-times-out: Given Ana's delete of "Acme MSA" is sent; the document row and its custom fields go, and the file store does not answer. When Raj searches the list and the switcher for "Acme MSA" a minute later. Then no list and no switcher shows it; the stored PDF is deleted on a later retry, with nothing for a person to do.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.document** (legal-repository-import → legal-repository-document): **cascade**. The import the document came from is deleted with it, for good; a Clavia document's certificate goes too, as its own file and not by this link (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate).
  - Rule [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. When the deleted document is a row of one or more review tables, each row stays with its answers, comments and History, marked No longer in the Repository under its name; the document no longer opens from it, and the delete is never refused for it.
  - Rule [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading): **When** the Repository document a row reads is deleted from the Repository (legal-repository-document.delete) or erased after its seven years (legal-repository-document.erase-after-retention), **the system shall** keep the row in every table that holds it, with its answers, their comments and their History, show No longer in the Repository under its name, and no longer open the document from the row or from a citation.

### Things that point at this legal-repository-document, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-repository-import.l.document** (legal-repository-import stores it at `repositoryDocumentId`): **cascade**. Home: [legal-repository-import.l.document](../part-6-vault/legal-repository-import/00-about.md).
  - Rule [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row stores it at `repositoryDocumentId`): **keep**. Home: [legal-review-row.l.repository-document](../part-10-review-tables/legal-review-row/00-about.md).
  - Rule [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (its words are above).

## 4. People part way through

- **Waiting for the retention erase on legal-repository-document** (`legal-repository-document.s.past-retention`): **cascade**. A document waiting for the retention erase that a Legal user deletes first is gone at once, with its custom fields, import, file and, for a Clavia document, its certificate (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate); the erase finds nothing of it.
  - Rule [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-document.delete.x.the-file-store-times-out](../part-6-vault/legal-repository-document/delete.md). Given Ana's delete of "Acme MSA" is sent; the document row and its custom fields go, and the file store does not answer. When Raj searches the list and the switcher for "Acme MSA" a minute later. Then no list and no switcher shows it; the stored PDF is deleted on a later retry, with nothing for a person to do.
- **changed-while-open**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **confirm-first**: [legal-repository-document.delete.r.asks-first](../part-6-vault/legal-repository-document/delete.md) · Delete asks first, naming the document (decided).
- **copy**: n/a, a delete copies nothing, and a numbered duplicate keeps its own name (legal-repository-document.add.r.a-number-is-given-once).
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Delete takes no input; it acts on the one row whose menu it is in, and a file still being checked has no row to act on (legal-repository-import.r.a-file-in-process-shows-in-no-row).
- **outside**: n/a, the delete sends nothing out of the app; the stored file is erased where the app keeps it.
- **part-done**: [legal-repository-document.delete.r.a-delete-that-stops-part-way](../part-6-vault/legal-repository-document/delete.md) · A delete that stops part way retries, then surfaces so a person can finish it by hand (decided).
- **read-cap**: n/a, the delete finds a document's custom fields and its one import by the document's id and deletes every one; it lists nothing for a person.
- **same-time**: [legal-repository-document.delete.x.two-people-delete-one-document](../part-6-vault/legal-repository-document/delete.md). Given Ana and Raj both have the list open on "Orbit SOW". When both delete it, and Ana's message goes first. Then Ana's delete takes the document; Raj's, when his message goes, is refused as deleted and changes nothing.
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **sibling-holds-the-same-certificate**: [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (decided).
- **stops-part-way-between-the-two-files**: [legal-repository-document.delete.r.a-delete-that-stops-part-way](../part-6-vault/legal-repository-document/delete.md) · A delete that stops part way retries, then surfaces so a person can finish it by hand (decided).
- **takes-the-certificate**: [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (decided).
- **time**: [legal-repository-document.delete.r.gone-for-good-once-the-message-goes](../part-6-vault/legal-repository-document/delete.md) · Once the message is gone, the document is gone for good (decided).
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

- screen.repository-delete-dialog.delete shows: Delete "<document name>"? It is removed from the repository for everyone.. What really happens: once the message after it goes, the document, its custom fields, its import, its file and, for a Clavia document, its certificate are deleted for good for everyone (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) (rule [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md)).
- screen.repository-delete-dialog.delete shows: <name> deleted. Undo. What really happens: the row is off the list; the document is deleted only when the message goes, or the person leaves the page or closes the browser first, and Undo before then keeps everything (rule [legal-repository-document.delete.r.the-row-goes-and-undo-shows](../part-6-vault/legal-repository-document/delete.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- [legal-repository-document.add.r.a-number-is-given-once](../part-6-vault/legal-repository-document/add.md) · A duplicate's number is given once and never changes (decided).
- [legal-repository-import.r.a-file-in-process-shows-in-no-row](../part-6-vault/legal-repository-import/00-about.md) · A file still being checked shows in no row of the list (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 10. Open questions on the way

- [q.legal-repository-document-delete-is-for-good](../part-6-vault/legal-repository-document/delete.md) (one-way door, answered): Is a deleted document gone for good once the Undo message disappears, with its custom fields, its import and its file? If no answer: wait.
- [q.legal-repository-document-delete-stops-part-way](../part-6-vault/legal-repository-document/delete.md) (one-way door, answered): A sent delete removes four things - the document, its custom fields, its import and its stored file. If one of those steps fails or never answers, what is left? If no answer: wait.
- [q.legal-repository-document-delete-when-the-browser-is-cut-off](../part-6-vault/legal-repository-document/delete.md) (one-way door, answered): When is a deleted document actually removed, and how? The person decided the outcomes - Undo while the message shows keeps it; leaving, opening a document or closing the browser deletes it; it is gone for good once the message goes - and handed the how to the dev team (pm:request-2026-11-12-repository.md "Dev Team"). A browser that crashes or loses its connection cannot say it is closing, and other Legal users may reload meanwhile. If no answer: wait.
- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-a-gone-document-on-an-open-page](../part-6-vault/legal-repository-document/delete.md) (two-way door, answered): Raj has a document's details page open while Ana deletes it for good (or the retention erase removes it). Then Raj saves a field, downloads it, or deletes it too. What happens? If no answer: it is refused with This document was deleted., nothing changes, and Raj's page shows the document as deleted with the way back to the list.
- [q.legal-repository-document-delete-an-in-process-row](../part-6-vault/legal-repository-document/delete.md) (two-way door, answered): An In process row has a ⋯ menu like any row. What does Delete do on it? If no answer: it is refused with <name> is still being imported., as Download is.
- [q.legal-repository-document-delete-when-the-page-is-left](../part-6-vault/legal-repository-document/delete.md) (two-way door, answered): The delete is sent when the "<name> deleted." message leaves the screen. What if the person leaves the Repository, opens a document, or closes the browser while it still shows? If no answer: leaving the Repository or opening a document sends the delete then, and only a browser closed or cut off first keeps the document.
- [q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading](../part-10-review-tables/legal-review-row/00-about.md) (two-way door, open): A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row? If no answer: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
