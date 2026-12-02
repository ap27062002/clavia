---
id: book.answer-legal-review-row-add-as-rows
kind: generated
title: What happens when someone does this: Make rows of the documents added to a review table, and read them
status: generated
---

# What happens when: Make rows of the documents added to a review table, and read them

Action `legal-review-row.add-as-rows`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add-as-rows.md](../part-10-review-tables/legal-review-row/add-as-rows.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send, on once there is text or a chip" on New review table page (the Create page) (ours: the ask box's corner); the action Duplicate a review table.
- **Where the code starts it:** `screen.review-create-page.send`.
- **Its own rules:** 15 (14 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.repository-document → keep; legal-review-row.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Since chg.2026-11-30.split-row-add, this page holds the part of legal-review-row.add that every add shares: the
documents become one row each at the end of the table, every column the table already has is read for the new
rows only (legal-review-reading.start), and new rows start Not yet verified with no assignee. Only the owner, an
Edit person or a Legal Admin adds documents, and only PDF, DOC and DOCX become rows. A duplicate adds its rows
through this action (legal-review-table.duplicate), and so does Send on the Create page. Files from the computer
are legal-review-row.add-from-the-computer; documents from the Repository are legal-review-row.add-from-the-repository. SharePoint and Google Drive picks are
legal-review-row.add-from-a-folder-service. Nothing of it is built (`ours: no-code-yet`). The removed page
legal-review-row.add keeps what the whole page said.

(from [part-10-review-tables/legal-review-row/add-as-rows.md](../part-10-review-tables/legal-review-row/add-as-rows.md))

## 2. Rules it follows

#### legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents · Only the owner, Edit and Legal Admins add documents
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add documents, or the table is archived, **then the system shall** show them no Add files, no drop target and no Add from Repository, and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.add-as-rows.x.nina-has-no-add-files: Given Nina has Review on "Supplier renewals"; Tom has View. When each opens the table, and an add call is sent to the server in Nina's name. Then neither sees Add files, and dropping a file on the grid adds nothing; the server refuses Nina's call and no row is made; read back: Grace reopens the table and it still has 54 rows.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-as-rows.r.documents-become-rows-end-table · The documents become rows at the end of the table
**When** documents are added, **the system shall** make one row for each at the end of the table, in the order they were picked, after every row already there, named from the file's name or the Repository document's name.
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources · A way that brings in its first row joins the table's sources
**When** an add brings rows in by a way the table's sources do not list yet (kind.legal-review-source), **the system shall** add that way at the end of legal-review-table.f.sources, once, and leave the list as it is when the way is already there.
- Status: decided.
- Example legal-review-row.add-as-rows.x.sharepoint-joins-the-sources: Given "Supplier renewals" holds 4 uploaded files; its Source reads Uploaded. When Grace adds 2 files from SharePoint, then 1 more upload. Then the table's Source reads Uploaded, SharePoint after the SharePoint add, and stays so after the upload; read back: Matt opens the list and sees Uploaded, SharePoint in the table's Source column.

#### legal-review-row.add-as-rows.r.message-added-documents-filling-every-column · The add says how many documents were added
**When** the rows are made, **the system shall** say legal-review-row.add-as-rows.t.added-n-documents, where N is the number of rows added.
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-as-rows.r.every-existing-column-read-new-rows · Every existing column is read for the new rows only
**When** rows are added to a table that has columns, **the system shall** start one reading of every column for the new rows only (legal-review-reading.start), show their cells as being read, and leave every answer already in the table as it is.
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.
- Example legal-review-row.add-as-rows.x.a-reading-is-running: Given Grace's re-run of Notice period is reading row 30 of 54. When Matt uploads 2 files. Then the 2 rows are made at once, their cells shown as being read; their reading waits, and the re-run goes on with its own 54 rows; read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows.

#### legal-review-row.add-as-rows.r.done-rows-added-read · When the new rows are read, the add says so
**When** the reading of the new rows ends, **the system shall** say legal-review-row.add-as-rows.t.rows-added-and-read.
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified · New rows start Not yet verified, with no assignee
**When** rows are added, **the system shall** start each with no assignee and not marked Unreadable, and every answer read for them Not yet verified, like any new reading.
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.
- Example legal-review-row.add-as-rows.x.nina-keeps-her-rows: Given rows 2 and 5 of "Supplier renewals" are assigned to Nina. When Grace adds 4 documents. Then rows 2 and 5 are still Nina's; the 4 new rows have no assignee; read back: Nina reopens the table, filters on Assigned to: Nina Shah, and still has only rows 2 and 5.

#### legal-review-row.add-as-rows.r.only-pdf-doc-and-docx · Only PDF, DOC and DOCX become rows
**The system shall** make rows only of PDF, DOC and DOCX files, from every way of adding: no TXT, no images and no other type, whichever source it comes from.
- Status: decided.
- Example legal-review-row.add-from-the-computer.x.a-txt-is-refused: Given Matt has Edit on "Supplier renewals". When he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table. Then "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded; "Acme NDA.pdf" becomes a row; read back: Grace reopens the table and has one new row, Acme NDA.pdf.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-as-rows.r.scanned-pdf-read-text-recognition · A scanned PDF is taken like any PDF
**When** a scanned PDF with no text layer is added, **the system shall** take it as a row like any PDF, never refuse it for having no text, and read it with text recognition (actor.ocr).
- Status: decided.
- Example legal-review-row.add-as-rows.x.a-scan-and-a-photo: Given Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page. When the reading ends. Then the lease row has answers read by text recognition, with no mark under its name; the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name; read back: Matt opens the table and both rows are there.

#### legal-review-row.add-as-rows.r.a-scan-is-read-with-text-recognition · A scan text recognition can read is a row like any other
**While** text recognition finds text in a scan, **the system shall** keep its row unmarked and its answers read like any document's, with a hard-to-read scan's answers marked Needs review (conv.review-reading.r.needs-review-when-a-hard-scan).
- Status: decided.
- Example legal-review-row.add-as-rows.x.a-scan-and-a-photo: Given Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page. When the reading ends. Then the lease row has answers read by text recognition, with no mark under its name; the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name; read back: Matt opens the table and both rows are there.

#### legal-review-row.add-as-rows.r.file-still-gives-no-text-becomes · A file that still gives no text becomes an Unreadable row
**If** a file gives no text even with text recognition, **then the system shall** keep its row and mark it Unreadable (legal-review-row.r.an-unreadable-row-says-so-under-its-name), never dropping it.
- Status: decided.
- Example legal-review-row.add-as-rows.x.a-scan-and-a-photo: Given Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page. When the reading ends. Then the lease row has answers read by text recognition, with no mark under its name; the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name; read back: Matt opens the table and both rows are there.

#### legal-review-row.add-as-rows.r.file-simply-added-again-own-row · A file picked twice in one add makes two rows
**When** one pick holds the same file twice, or a file already in the table, **the system shall** add each as its own row, with no check and no message.
- Status: decided.
- Example legal-review-row.add-as-rows.x.the-msa-twice: Given "Supplier renewals" has a row for "Kestrel MSA.docx" whose Renewal date is Verified and assigned to Nina. When Grace uploads "Kestrel MSA.docx" again. Then a second "Kestrel MSA.docx" row is made at the end, with no message; its Renewal date is read anew, Not yet verified, with no assignee; read back: Grace reopens the table and both rows are there, the first still Verified and Nina's.

#### legal-review-row.add-as-rows.r.the-same-file-twice-is-added-again · The second row of a file is read and reviewed on its own
**When** a file already in the table is added again, **the system shall** read the new row as a new document, with none of the other row's verifications, edits, flags, comments or assignee.
- Status: decided.
- Example legal-review-row.add-as-rows.x.the-msa-twice: Given "Supplier renewals" has a row for "Kestrel MSA.docx" whose Renewal date is Verified and assigned to Nina. When Grace uploads "Kestrel MSA.docx" again. Then a second "Kestrel MSA.docx" row is made at the end, with no message; its Renewal date is read anew, Not yet verified, with no assignee; read back: Grace reopens the table and both rows are there, the first still Verified and Nina's.

#### legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once · An add whose answer is lost looks again once
**If** the answer to an add is lost (a timeout, a 502 or 504), **then the system shall** look for the new rows once after a few seconds, show them if they were made, and otherwise say the documents were not added, so a second try makes no copy.
- Status: unknown; open: q.legal-review-row-add-lost-answer.
- Example legal-review-row.add-as-rows.x.the-answer-is-lost: Given Matt uploads 3 files; the server makes the rows, but its answer never reaches his browser. When the call times out. Then the table looks again once, finds the 3 rows and shows them; no second set is made; read back: Grace opens the table and has 3 new rows, not 6.

#### legal-review-row.add-as-rows.r.two-adds-at-once-both-land · Two adds at once both land, in the order the server takes them
**When** two people add documents to one table at once, **the system shall** make both sets of rows, at the end, in the order the server takes the adds, and show each person the other's rows live (legal-review-table.r.changes-by-others-show-live).
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-and-matt-add-at-once: Given "Supplier renewals" has 10 rows; Grace and Matt both have it open. When Grace uploads 2 files and Matt adds 3 Repository documents in the same second, and the server takes Grace's first. Then rows 11 and 12 are Grace's files, rows 13 to 15 Matt's documents; each sees the other's rows appear without reloading; read back: Nina opens the table and sees 15 rows in that order.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading already running or waiting keeps its own rows; the new rows are read by a reading of their own, which waits behind it.
  - Rule [legal-review-row.add-as-rows.r.every-existing-column-read-new-rows](../part-10-review-tables/legal-review-row/add-as-rows.md) · Every existing column is read for the new rows only (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. The Repository document is not changed or copied; the row reads it where it is.
  - Rule [legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add-from-the-repository.md) (decided): **The system shall** list in the Repository picker only the signed documents the person may open in the Repository (legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.access-by-source-and-share), and refuse on the server a Repository document they may not open.
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table gains rows at its end; its name, columns, people and other rows stay; its Last updated moves (legal-review-table.r.last-updated-moves-on-any-change).
  - Rule [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (its words are above).
  - Rule [legal-review-table.r.last-updated-moves-on-any-change](../part-10-review-tables/legal-review-table/00-about.md) (decided): **When** anyone changes anything in a table (documents, columns, answers, review states, comments), **the system shall** move its Last updated to that moment, shown as "Today, 14:05" or "24 Sep".

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. People's assigned rows stay theirs; the new rows are nobody's until assigned.
  - Rule [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) · New rows start Not yet verified, with no assignee (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add-from-the-computer.md) · Another type is refused before upload (decided).
- **call-fails**: n/a, the rows and a new way in (legal-review-table.f.sources) are saved in one write, so a failed call lands neither and the table is as it was; a lost answer is legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once.
- **copy**: n/a, a row is copied only by legal-review-table.duplicate, which adds its rows through this action.
- **deleted-link**: [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · A document gone before the add is left out (decided).
- **empty-input**: [legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker says when nothing matches (decided).
- **input-while-busy**: [legal-review-row.add-as-rows.x.a-reading-is-running](../part-10-review-tables/legal-review-row/add-as-rows.md). Given Grace's re-run of Notice period is reading row 30 of 54. When Matt uploads 2 files. Then the 2 rows are made at once, their cells shown as being read; their reading waits, and the re-run goes on with its own 54 rows; read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows.
- **lands-where**: [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: n/a, the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start).
- **part-done**: n/a, the rows and a new way in are saved in one write, never one without the other (legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources).
- **read-cap**: n/a, the add reads only the files and documents picked, at most 10,000 (legal-review-table.r.at-most-10000-documents); the picker lists the Repository as the Repository list loads it.
- **same-time**: [legal-review-row.add-as-rows.r.two-adds-at-once-both-land](../part-10-review-tables/legal-review-row/add-as-rows.md) · Two adds at once both land, in the order the server takes them (decided).
- **server-check**: [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).
- **time**: n/a, the rows are made when the files are sent; no timer or date changes them.
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).

## 8. Where the screen says something else

- screen.review-add-files-menu.upload-files shows: Added N documents. I’m filling in every column for them now.. What really happens: the rows are made at the end of the table and one reading of every existing column starts for them only; answers already there are not touched (rule [legal-review-row.add-as-rows.r.message-added-documents-filling-every-column](../part-10-review-tables/legal-review-row/add-as-rows.md)).
- screen.review-add-files-menu.upload-files shows: N rows added and read.. What really happens: the reading of the new rows ended; their answers are Not yet verified (rule [legal-review-row.add-as-rows.r.done-rows-added-read](../part-10-review-tables/legal-review-row/add-as-rows.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker lists only what the person may open (decided).
- [legal-review-table.r.last-updated-moves-on-any-change](../part-10-review-tables/legal-review-table/00-about.md) · Last updated moves on any change in the table (decided).
- [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add-from-the-computer.md) · Another type is refused before upload (decided).
- [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · A document gone before the add is left out (decided).
- [legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker says when nothing matches (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-row-add-lost-answer](../part-10-review-tables/legal-review-row/add-as-rows.md) (two-way door, open): Documents are added and the answer is lost (a timeout, a 502 or 504), though the rows may still be made. What does the table do? If no answer: look again once after a few seconds; show the rows if they were made, else say they were not added.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
