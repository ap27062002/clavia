---
id: book.answer-legal-review-row-add-from-the-computer
kind: generated
title: What happens when someone does this: Pick or drop files, or a folder, from the computer to add to a review table
status: generated
---

# What happens when: Pick or drop files, or a folder, from the computer to add to a review table

Action `legal-review-row.add-from-the-computer`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add-from-the-computer.md](../part-10-review-tables/legal-review-row/add-from-the-computer.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Upload files" on Add files menu (ours: the Add files menu, first); "Upload folder" on Add files menu (ours: the Add files menu, second); "no words: files dragged onto the table" on The review table (ours: the whole table is the drop target); the Upload files or Upload folder — from the computer's own file or folder chooser, several files at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only. Source column: Uploaded kind on Where a review-table document came from; the action Make a review table from documents sent in the chat.
- **Where the code starts it:** `screen.review-add-files-menu.upload-files`, `screen.review-add-files-menu.upload-folder`, `screen.review-table.drop-files`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-30.split-row-add, this page holds the part of legal-review-row.add for files that come from
the person's computer: Upload files in the Add files menu, which opens the computer's own file chooser, Upload
folder, which opens its folder chooser (since dec.2026-12-02.add-files-has-seven-ways), files dragged onto the table, and the files sent in the chat that start a table
(legal-review-table.start-from-sent-documents). Only PDF, DOC and DOCX are taken; another type is refused before
upload. A file added this way stays in the table only and never goes into the Repository. The files become rows at
the end of the table and are read for every column as legal-review-row.add-as-rows says. Nothing of it is built (`ours: no-code-yet`). The
removed page legal-review-row.add keeps what the whole page said.

(from [part-10-review-tables/legal-review-row/add-from-the-computer.md](../part-10-review-tables/legal-review-row/add-from-the-computer.md))

## 2. Rules it follows

#### legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser · Upload files opens the computer's own file chooser
**When** a person who may add documents picks Upload files, or drags files onto the table, **the system shall** take several files at once from the computer's own file chooser or the drop, offering PDF, DOC and DOCX only in the chooser.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else · Another type is refused before upload
**If** a person picks or drops a file that is not PDF, DOC or DOCX, **then the system shall** refuse that file before it is uploaded and say legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx.
- Status: decided.
- Example legal-review-row.add-from-the-computer.x.a-txt-is-refused: Given Matt has Edit on "Supplier renewals". When he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table. Then "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded; "Acme NDA.pdf" becomes a row; read back: Grace reopens the table and has one new row, Acme NDA.pdf.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest · A pick that mixes types adds the PDF, DOC and DOCX files
**If** one pick or drop holds PDF, DOC or DOCX files and files of other types, **then the system shall** add the PDF, DOC and DOCX files as rows and refuse the others with legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx.
- Status: decided.
- Example legal-review-row.add-from-the-computer.x.a-txt-is-refused: Given Matt has Edit on "Supplier renewals". When he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table. Then "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded; "Acme NDA.pdf" becomes a row; read back: Grace reopens the table and has one new row, Acme NDA.pdf.

#### legal-review-row.add-from-the-computer.r.files-added-computer-sharepoint-google-drive · An added file never goes into the Repository
**When** a file is added from the computer, SharePoint or Google Drive, **the system shall** never put it into the Repository: it is not in the Repository's list, search or picker afterwards.
- Status: decided.
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only · An added file is opened only through its table
**While** a file added from the computer, SharePoint or Google Drive is a row, **the system shall** let it be opened only through its table, by the people who may open that row's document (legal-review-table.c.may-open-the-document), and keep it only as long as the row.
- Status: decided.
- Uses the test [legal-review-table.c.may-open-the-document](../part-10-review-tables/legal-review-table/00-about.md) (may open the document view and download a document): the person is the owner, a Legal Admin or Edit, for every document in the table; or Review, for the documents of their own rows. Never View
- Example legal-review-row.add-as-rows.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.
- Example legal-review-row.add-from-the-computer.x.tom-cannot-open-it: Given Grace uploaded "Kestrel MSA.docx" to "Supplier renewals"; Tom has View and Priya, Non-legal, is on no table. When Tom clicks the row's name, and Priya searches the Repository for Kestrel. Then Tom's click opens no document view; Priya finds nothing: the file is in no Repository list; read back: Grace clicks the name and the document view opens at that row.

#### legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser · Upload folder takes a folder from the computer
**When** a person who may add documents picks Upload folder under Add files, **the system shall** open the computer's own folder chooser and take the picked folder's documents as one add, as Upload files takes files, and watch nothing for them (legal-review-watched-folder.r.hand-picked-files-uploads-computer-documents).
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-from-the-computer.x.grace-uploads-a-folder: Given Grace owns "Supplier renewals", 30 rows; her computer's folder "Vendor NDAs" holds 5 PDFs, 1 XLSX and a subfolder "Old" with 2 PDFs. When she picks Add files › Upload folder and chooses "Vendor NDAs". Then rows 31 to 35 are made from the 5 PDFs, and she is told 1 file was left out; nothing is watched for the folder; read back: Matt opens the table and has the 5 new rows, and the list's Source column for the table names Uploaded.

#### legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds · Which files of an uploaded folder become rows
**When** a folder is picked with Upload folder, **the system shall** make rows of the PDF, DOC and DOCX files directly in the folder, leave out its subfolders and every other file, and say how many it left out.
- Status: decided.
- Example legal-review-row.add-from-the-computer.x.grace-uploads-a-folder: Given Grace owns "Supplier renewals", 30 rows; her computer's folder "Vendor NDAs" holds 5 PDFs, 1 XLSX and a subfolder "Old" with 2 PDFs. When she picks Add files › Upload folder and chooses "Vendor NDAs". Then rows 31 to 35 are made from the 5 PDFs, and she is told 1 file was left out; nothing is watched for the folder; read back: Matt opens the table and has the 5 new rows, and the list's Source column for the table names Uploaded.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Upload files or Upload folder — from the computer's own file or folder chooser, several files at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only. Source column: Uploaded (kind.legal-review-source.upload): the Upload files or Upload folder — from the computer's own file or folder chooser, several files at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only. Source column: Uploaded kind on Where a review-table document came from. Home: [kind.legal-review-source.upload](../part-10-review-tables/kinds-legal-review-source.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add-from-the-computer.md) · Another type is refused before upload (decided).
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a row is copied only by legal-review-table.duplicate, which adds its rows through legal-review-row.add-as-rows.
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: n/a, with no file picked or dropped there is nothing to add; the chooser is the computer's own (legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser); a folder with no PDF, DOC or DOCX is said as legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds decides.
- **input-while-busy**: [legal-review-row.add-as-rows.x.a-reading-is-running](../part-10-review-tables/legal-review-row/add-as-rows.md). Given Grace's re-run of Notice period is reading row 30 of 54. When Matt uploads 2 files. Then the 2 rows are made at once, their cells shown as being read; their reading waits, and the re-run goes on with its own 54 rows; read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows.
- **lands-where**: [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: n/a, the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start).
- **read-cap**: n/a, the add reads only the files picked, at most 10,000 (legal-review-table.r.at-most-10000-documents).
- **same-time**: [legal-review-row.add-as-rows.r.two-adds-at-once-both-land](../part-10-review-tables/legal-review-row/add-as-rows.md) · Two adds at once both land, in the order the server takes them (decided).
- **server-check**: [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).
- **time**: n/a, the rows are made when the files are sent; no timer or date changes them.
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).

## 8. Where the screen says something else

- screen.review-table.drop-files shows: Only PDF, DOC and DOCX files can be added.. What really happens: the other files were not uploaded and make no row; PDF, DOC and DOCX files of the same pick are added (rule [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add-from-the-computer.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-row.add-as-rows.r.two-adds-at-once-both-land](../part-10-review-tables/legal-review-row/add-as-rows.md) · Two adds at once both land, in the order the server takes them (decided).
- [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).

## 10. Open questions on the way

- [q.legal-review-row-add-a-mixed-pick](../part-10-review-tables/legal-review-row/add-from-the-computer.md) (two-way door, answered): One pick or drop holds PDF, DOC or DOCX files and files of other types. Are the PDF, DOC and DOCX files still added? If no answer: yes: they are added, and the others are refused with Only PDF, DOC and DOCX files can be added..
- [q.legal-review-row-add-lost-answer](../part-10-review-tables/legal-review-row/add-as-rows.md) (two-way door, open): Documents are added and the answer is lost (a timeout, a 502 or 504), though the rows may still be made. What does the table do? If no answer: look again once after a few seconds; show the rows if they were made, else say they were not added.
- [q.legal-review-row-upload-folder-what-it-takes](../part-10-review-tables/legal-review-row/add-from-the-computer.md) (two-way door, answered): Upload folder takes a folder from the computer. Which of its files become rows, and what is the person told about the rest? If no answer: as a folder picked in SharePoint or Google Drive: the PDF, DOC and DOCX files directly in it become rows; files of other types and files in subfolders are left out, and the person is told how many were left out; a folder with none says No PDF, DOC or DOCX files in this folder. and adds nothing.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
