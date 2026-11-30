---
id: book.answer-legal-review-row-remove
kind: generated
title: What happens when someone does this: Remove documents from a review table
status: generated
---

# What happens when: Remove documents from a review table

Action `legal-review-row.remove`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/remove.md](../part-10-review-tables/legal-review-row/remove.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Remove, under Remove this document from the table? or Remove N documents from the table?" on Remove from table dialog (ours: the dialog's footer, last); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)).
- **Where the code starts it:** `screen.review-remove-rows-dialog.remove`.
- **Its own rules:** 6 (4 decided, 2 unknown).
- **Linked things it reaches:** 10 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-answer.l.row → cascade; legal-review-reading.l.rows → unknown; legal-review-row.l.added-by → keep; legal-review-row.l.assignee → keep; legal-review-row.l.repository-document → keep; legal-review-row.l.table → keep; legal-review-row.l.watched-folder → keep; legal-review-answer.l.row → cascade; legal-review-reading.l.rows → unknown; people in legal-review-row.s.assigned → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin removes one row from its ⋯ (Remove from table), or the
ticked rows from the selection bar. The screen asks first. On **Remove** the rows leave the table
with their answers, and those answers' comments and history; the documents themselves stay where they
came from (the Repository, SharePoint, Google Drive or the person's computer). A message with Undo
follows for 10 seconds. The same remove is asked for in the chat by legal-review-row.remove-from-chat.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/remove.md](../part-10-review-tables/legal-review-row/remove.md))

## 2. Rules it follows

#### legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from · Remove from table asks first; the row and its answers leave, the document stays
**When** a person who may remove documents picks Remove from table on a row's ⋯, **the system shall** ask legal-review-row.remove.t.remove-this-document with Cancel and Remove, and on Remove take the row and its answers (with their comments and history) out of the table for everyone, leave the document where it came from, and say legal-review-row.remove.t.removed-from-the-table with Undo.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.remove.x.grace-removes-the-gale-nda: Given "Supplier renewals" has a row "Gale NDA.pdf" from the Repository, with 7 answers and one comment thread. When Grace picks ⋯ › Remove from table on it, reads "Remove this document from the table?" and "Gale NDA.pdf and its 7 answers leave this table. The document stays where it came from.", and picks Remove. Then the row, its 7 answers and the thread are gone from the table; "Removed from the table." shows with Undo; read back: Matt reopens the table and there is no Gale NDA.pdf row; the Repository still holds Gale NDA.pdf.
- Example legal-review-row.remove.x.nina-loses-a-row: Given rows 2 and 5 are assigned to Nina. When Grace removes row 5 and lets the 10 seconds pass. Then Nina's grid has no row 5, live, and N assigned to you reads 1; read back: Nina reopens the table and has only row 2 to review.

#### legal-review-row.remove.r.several-rows-ask-first · Removing ticked rows asks first, with the count
**When** a person who may remove documents picks Remove from table on the selection bar, **the system shall** ask legal-review-row.remove.t.remove-n-documents with Remove, and on Remove take every ticked row and its answers out, leave the documents where they came from, clear the selection, and say legal-review-row.remove.t.n-documents-removed with Undo.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.remove.x.matt-removes-four: Given Matt has Edit; he ticks 4 rows, one of them assigned to Nina with 2 Verified answers. When he picks Remove from table on the selection bar and Remove, then presses Undo within 10 seconds. Then the dialog read "Remove 4 documents from the table?" and "Their answers leave this table. The documents stay where they came from."; "4 documents removed." showed with Undo; after Undo the 4 rows are back in their places; Nina's row is hers again, with its 2 Verified answers; read back: Grace reopens the table and has every row, and Nina's progress line still counts that row.

#### legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove · Only the owner, Edit and Legal Admins remove documents
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to remove a row, or the table is archived, **then the system shall** show them no Remove from table, on the row's ⋯ or the selection bar, and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.remove.x.nina-cannot-remove: Given Nina has Review on "Supplier renewals" with row 2 assigned to her. When she opens row 2's ⋯ and ticks it, and a remove is sent in her name. Then her ⋯ and selection bar have no Remove from table; the server refuses the call and the row stays; read back: Grace reopens the table and row 2 is there.
- Example legal-review-row.remove.x.grace-removes-the-gale-nda: Given "Supplier renewals" has a row "Gale NDA.pdf" from the Repository, with 7 answers and one comment thread. When Grace picks ⋯ › Remove from table on it, reads "Remove this document from the table?" and "Gale NDA.pdf and its 7 answers leave this table. The document stays where it came from.", and picks Remove. Then the row, its 7 answers and the thread are gone from the table; "Removed from the table." shows with Undo; read back: Matt reopens the table and there is no Gale NDA.pdf row; the Repository still holds Gale NDA.pdf.

#### legal-review-row.remove.r.undo-puts-the-rows-back · Undo puts the rows back as they were
**When** the person presses Undo on a remove's message within its 10 seconds, **the system shall** put the rows back at their places, with their answers, review states, comments, history and assignee, as they were before the remove (legal-review-table.r.undo-stays-10-seconds).
- Status: decided.
- Example legal-review-row.remove.x.matt-removes-four: Given Matt has Edit; he ticks 4 rows, one of them assigned to Nina with 2 Verified answers. When he picks Remove from table on the selection bar and Remove, then presses Undo within 10 seconds. Then the dialog read "Remove 4 documents from the table?" and "Their answers leave this table. The documents stay where they came from."; "4 documents removed." showed with Undo; after Undo the 4 rows are back in their places; Nina's row is hers again, with its 2 Verified answers; read back: Grace reopens the table and has every row, and Nina's progress line still counts that row.

#### legal-review-row.remove.r.a-removed-watched-file-is-not-new-again · A file removed from the table is not counted as new in its folder
**While** a removed row's file is still in its watched folder, **the system shall** not count it towards N new; only a new version of it counts towards M changed.
- Status: unknown; open: q.legal-review-row-a-removed-watched-file.
- Example legal-review-row.remove.x.a-folder-file-is-removed: Given row "Ridge SOW.pdf" came from the watched SharePoint folder "Legal / SOWs". When Grace removes the row, and the next day the folder is checked again. Then "Ridge SOW.pdf" is still in the folder and does not count as new; read back: Grace's list shows no "1 new" beside the table.

#### legal-review-row.remove.r.a-row-removed-while-someone-works-on-it · A row removed while someone has it open
**When** a row is removed while another person has one of its answers open, is editing it, or removes it too, **the system shall** remove it once, close their card or edit with the row gone, and refuse their later save or remove of it.
- Status: unknown; open: q.legal-review-row-removed-while-open.
- Example legal-review-row.remove.x.nina-is-editing: Given Nina is editing the Notice period of row 2 in its card. When Grace removes row 2. Then Nina's card closes, the row is gone from her grid, and her save is refused; read back: Nina reopens the table and there is no row 2.

## 3. What happens to linked things

### Links this action changes

- **legal-review-answer.l.row** (legal-review-answer → legal-review-row): **cascade**. Every answer of the row goes with it, with its comments and history; Undo within 10 seconds puts them back.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **unknown**. A reading running or waiting over the row: whether it skips the row or stops is the question.
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
- **legal-review-row.l.added-by** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The user record of who added the row is not touched.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The assignee's user record is not touched; they no longer have the row to review.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. The Repository document stays in the Repository, untouched.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table stays, with its other rows and its columns; its Last updated moves.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **keep**. The watched folder and its file stay; the folder is still watched; whether the file then counts as new is q.legal-review-row-a-removed-watched-file.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
  - Not decided: [q.legal-review-row-a-removed-watched-file](../part-10-review-tables/legal-review-row/remove.md). Open question: A row that came from a watched folder is removed from the table, and its file is still in the folder. Does the file then count as N new?

### Things that point at this legal-review-row, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-review-answer.l.row** (legal-review-answer stores it at planned row id on the answer): **cascade**. Home: [legal-review-answer.l.row](../part-10-review-tables/legal-review-answer/00-about.md).
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
  - **legal-review-comment.l.answer** (legal-review-comment stores it at planned answer id on the thread): n/a, an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column).
- **legal-review-reading.l.rows** (legal-review-reading stores it at planned `rows[]` row ids): **unknown**. Home: [legal-review-reading.l.rows](../part-10-review-tables/legal-review-reading/00-about.md).
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **clear**. The assignee no longer has the row: it leaves their grid and their counts live; Undo gives it back to them.
  - Rule [legal-review-row.remove.r.undo-puts-the-rows-back](../part-10-review-tables/legal-review-row/remove.md) · Undo puts the rows back as they were (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **confirm-first**: [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (decided).
- **copy**: n/a, a removed row is gone and cannot be copied; a duplicate made before the remove keeps its own copy of the row.
- **deleted-link**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **empty-input**: n/a, Remove from table acts on its row or on the ticked rows; the selection bar shows only while a row is ticked.
- **input-while-busy**: n/a, the remove sends nothing out (its outside case is n/a), and the dialog closes on Remove.
- **outside**: n/a, nothing is sent out; the documents stay where they came from and are not touched.
- **read-cap**: n/a, it reads only the table the rows are in, to check who may remove them.
- **same-time**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **server-check**: [legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove](../part-10-review-tables/legal-review-row/remove.md) · Only the owner, Edit and Legal Admins remove documents (decided).
- **time**: [legal-review-row.remove.r.undo-puts-the-rows-back](../part-10-review-tables/legal-review-row/remove.md) · Undo puts the rows back as they were (decided).
- **who-may**: [legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove](../part-10-review-tables/legal-review-row/remove.md) · Only the owner, Edit and Legal Admins remove documents (decided).

## 8. Where the screen says something else

- screen.review-remove-rows-dialog.remove shows: Remove this document from the table? <name> and its N answers leave this table. The document stays where it came from. Cancel · Remove. What really happens: the row, its N answers and their comments and history leave the table for everyone; the document is not touched in the Repository, SharePoint, Google Drive or on the computer (rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md)).
- screen.review-remove-rows-dialog.remove shows: Removed from the table. Undo. What really happens: the row is gone; Undo (screen.review-toast.undo) within 10 seconds puts it back with its answers (rule [legal-review-row.remove.r.undo-puts-the-rows-back](../part-10-review-tables/legal-review-row/remove.md)).
- screen.review-remove-rows-dialog.remove shows: Remove N documents from the table? Their answers leave this table. The documents stay where they came from. Remove. What really happens: every ticked row and its answers leave the table; the documents are not touched (rule [legal-review-row.remove.r.several-rows-ask-first](../part-10-review-tables/legal-review-row/remove.md)).
- screen.review-remove-rows-dialog.remove shows: N documents removed. Undo. What really happens: the ticked rows are gone and the selection is cleared; Undo (screen.review-toast.undo) within 10 seconds puts them back (rule [legal-review-row.remove.r.undo-puts-the-rows-back](../part-10-review-tables/legal-review-row/remove.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): A column or a row a reading has not finished is removed while the reading runs. What happens to the reading? If no answer: the removed cells leave the reading and its total drops; the rest goes on.
- [q.legal-review-row-a-removed-watched-file](../part-10-review-tables/legal-review-row/remove.md) (two-way door, open): A row that came from a watched folder is removed from the table, and its file is still in the folder. Does the file then count as N new? If no answer: no: the table remembers it was removed; only a new version of it counts, as M changed.
- [q.legal-review-row-removed-while-open](../part-10-review-tables/legal-review-row/remove.md) (two-way door, open): A row is removed while someone else has one of its answers open or is editing it, or removes it too. What do they see? If no answer: their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
