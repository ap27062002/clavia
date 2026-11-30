---
id: book.answer-legal-review-row-upload-a-better-copy
kind: generated
title: What happens when someone does this: Upload a better copy of a review table document Clavia could not read
status: generated
---

# What happens when: Upload a better copy of a review table document Clavia could not read

Action `legal-review-row.upload-a-better-copy`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/upload-a-better-copy.md](../part-10-review-tables/legal-review-row/upload-a-better-copy.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Choose a file (PDF, DOC, DOCX)" on Upload a better copy dialog (ours: the dialog's footer, last); the Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-better-copy-dialog.choose-file`.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A row whose file gave no text, even with text recognition, reads Unreadable in every cell. Those who
may add documents get a line under its name with an Upload a better copy link
(legal-review-row.r.an-unreadable-row-says-so-under-its-name). Upload a better copy opens a
dialog; on a chosen PDF, DOC or DOCX file the row's file is replaced and Clavia reads every column for
that row again. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/upload-a-better-copy.md](../part-10-review-tables/legal-review-row/upload-a-better-copy.md))

## 2. Rules it follows

#### legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text · A better copy replaces the row's file and is read for every column
**When** a person who may add documents picks Upload a better copy on an Unreadable row and chooses a PDF, DOC or DOCX file, **the system shall** replace the row's file with it, keep the row's name, place and assignee, say legal-review-row.upload-a-better-copy.t.reading, read every column for that row (legal-review-reading.start), clear its Unreadable mark once text is read, and say legal-review-row.upload-a-better-copy.t.read.
- Status: decided.
- Example legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy: Given row "Faxed amendment.pdf" is Unreadable in every cell and assigned to Nina. When Grace picks Upload a better copy, reads "Faxed amendment.pdf has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again.", picks Choose a file and chooses "Amendment 2 clean.docx". Then "Reading Amendment 2 clean.docx…" shows, then "Faxed amendment.pdf read. Its answers are in the table."; the row keeps its name and place and is still Nina's; its cells hold answers, Not yet verified, and the Unreadable line is gone; read back: Nina reopens the table and the row's answers are there for her to review.
- Example legal-review-row.upload-a-better-copy.x.while-a-rerun-reads: Given a re-run of Notice period is reading. When Grace uploads a better copy of an Unreadable row. Then "Reading <file>…" shows and the row's reading waits for the re-run to end; read back: once both end, Grace reopens the table and the row has every column filled.

#### legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads · Only the owner, Edit and Legal Admins upload a better copy
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to upload a better copy, or the table is archived, **then the system shall** show them no Upload a better copy and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.upload-a-better-copy.x.nina-sees-no-link: Given row "Faxed amendment.pdf" is Unreadable and Nina's; she has Review. When she looks under its name, and a better copy is sent in her name. Then she sees no "No text could be read from this file." line and no Upload a better copy; the server refuses the call; the row stays Unreadable; read back: Grace reopens the table and the row is still Unreadable.
- Example legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy: Given row "Faxed amendment.pdf" is Unreadable in every cell and assigned to Nina. When Grace picks Upload a better copy, reads "Faxed amendment.pdf has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again.", picks Choose a file and chooses "Amendment 2 clean.docx". Then "Reading Amendment 2 clean.docx…" shows, then "Faxed amendment.pdf read. Its answers are in the table."; the row keeps its name and place and is still Nina's; its cells hold answers, Not yet verified, and the Unreadable line is gone; read back: Nina reopens the table and the row's answers are there for her to review.

#### legal-review-row.upload-a-better-copy.r.another-type-is-refused · A better copy of another type is refused
**If** the file chosen is not PDF, DOC or DOCX, **then the system shall** refuse it before upload with legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx and leave the row as it was.
- Status: decided.
- Example legal-review-row.upload-a-better-copy.x.a-photo-is-refused: Given Matt has the better copy dialog open on an Unreadable row. When he chooses "page1.png". Then "Only PDF, DOC and DOCX files can be added." shows and the file is not uploaded; read back: the row is still Unreadable when Grace reopens the table.
- Example legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy: Given row "Faxed amendment.pdf" is Unreadable in every cell and assigned to Nina. When Grace picks Upload a better copy, reads "Faxed amendment.pdf has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again.", picks Choose a file and chooses "Amendment 2 clean.docx". Then "Reading Amendment 2 clean.docx…" shows, then "Faxed amendment.pdf read. Its answers are in the table."; the row keeps its name and place and is still Nina's; its cells hold answers, Not yet verified, and the Unreadable line is gone; read back: Nina reopens the table and the row's answers are there for her to review.

#### legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable · A better copy that still gives no text leaves the row Unreadable
**If** the better copy also gives no text, even with text recognition, **then the system shall** keep the row Unreadable, with the Unreadable line and Upload a better copy under its name.
- Status: decided.
- Example legal-review-row.upload-a-better-copy.x.still-blank: Given Grace uploads a better copy that is another blank scan. When its reading ends. Then every cell still reads Unreadable, and the line and Upload a better copy are still under the name; read back: Matt reopens the table and sees the same.

#### legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document · A better copy of a Repository or watched-folder document stays in the table
**When** the Unreadable row came from the Repository or a watched folder, **the system shall** keep the better copy in the table only, read it from then on, and leave the Repository document or the folder's file as it was; a later new version of the file in a watched folder still counts towards M changed.
- Status: decided.
- Example legal-review-row.upload-a-better-copy.x.a-repository-scan: Given the Unreadable row "Old lease.pdf" came from the Repository. When Grace uploads a better copy, "Old lease typed.docx". Then the row reads the typed copy from then on; the Repository's "Old lease.pdf" is not changed; read back: Grace opens the Repository and "Old lease.pdf" is as it was; the table's row has answers.

#### legal-review-row.upload-a-better-copy.r.two-copies-at-once · Two better copies at once: the later is read
**When** two people upload a better copy of one row at once, **the system shall** keep the later copy as the row's file and read it, and show both people the row as it ends.
- Status: unknown; open: q.legal-review-row-two-better-copies.
- Example legal-review-row.upload-a-better-copy.x.grace-and-matt-both-upload: Given Grace and Matt both have the better copy dialog open on the same Unreadable row. When Grace chooses one file and, a moment later, Matt chooses another. Then Matt's file is the row's file and is read; both see the row's answers as they land; read back: Nina reopens the table and the row's answers come from Matt's file.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading already running or waiting goes on; the row's new reading waits behind it.
  - Rule [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · A better copy replaces the row's file and is read for every column (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table keeps its rows and columns; only this row's file and answers change.
  - Rule [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · A better copy replaces the row's file and is read for every column (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. The row stays its assignee's; they get its answers to review once read.
  - Rule [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · A better copy replaces the row's file and is read for every column (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed (kind.legal-review-cell-status.unreadable): the Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.unreadable](../part-10-review-tables/kinds-legal-review-cell-status.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.upload-a-better-copy.r.another-type-is-refused](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · A better copy of another type is refused (decided).
- **changed-while-open**: [legal-review-row.upload-a-better-copy.r.two-copies-at-once](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · Two better copies at once: the later is read (unknown; open: q.legal-review-row-two-better-copies).
- **copy**: n/a, a duplicate reads its rows' files again from the start (legal-review-table.duplicate).
- **deleted-link**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **empty-input**: n/a, Choose a file with no file picked, or Cancel, changes nothing.
- **outside**: n/a, the upload sends nothing out; the reading it starts calls the model (legal-review-reading.start).
- **read-cap**: n/a, it reads the one row's new file, and the table's columns to read it for, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [legal-review-row.upload-a-better-copy.r.two-copies-at-once](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · Two better copies at once: the later is read (unknown; open: q.legal-review-row-two-better-copies).
- **server-check**: [legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · Only the owner, Edit and Legal Admins upload a better copy (decided).
- **time**: n/a, the file is replaced when chosen and read in turn; no timer or date changes it.
- **who-may**: [legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) · Only the owner, Edit and Legal Admins upload a better copy (decided).

## 8. Where the screen says something else

- screen.review-better-copy-dialog.choose-file shows: <file> has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again. Choose a file (PDF, DOC, DOCX) · Cancel. What really happens: a chosen PDF, DOC or DOCX replaces the row's file, and every column is read again for that row; Cancel changes nothing (rule [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text](../part-10-review-tables/legal-review-row/upload-a-better-copy.md)).
- screen.review-better-copy-dialog.choose-file shows: Reading <file>…. What really happens: the row's file has been replaced and its reading has started, or waits behind a reading already running (rule [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text](../part-10-review-tables/legal-review-row/upload-a-better-copy.md)).
- screen.review-better-copy-dialog.choose-file shows: <name> read. Its answers are in the table.. What really happens: every column of the row is read from the new copy; its answers are Not yet verified; <name> is the row's name, which does not change (rule [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text](../part-10-review-tables/legal-review-row/upload-a-better-copy.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).

## 10. Open questions on the way

- [q.legal-review-row-better-copy-of-a-repository-or-folder-document](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) (one-way door, answered): An Unreadable row that came from the Repository or a watched folder gets a better copy. Where does the copy go, and what does the row read afterwards? If no answer: wait.
- [q.legal-review-row-removed-while-open](../part-10-review-tables/legal-review-row/remove.md) (two-way door, open): A row is removed while someone else has one of its answers open or is editing it, or removes it too. What do they see? If no answer: their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made.
- [q.legal-review-row-two-better-copies](../part-10-review-tables/legal-review-row/upload-a-better-copy.md) (two-way door, open): Two people upload a better copy of the same row at nearly the same time. Which file does the row keep? If no answer: the later upload: it replaces the row's file and is read; the earlier reading is dropped.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
