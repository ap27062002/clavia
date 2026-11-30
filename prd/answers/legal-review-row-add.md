---
id: book.answer-legal-review-row-add
kind: generated
title: What happens when someone does this: Add documents to a review table from the computer or the Repository
status: generated
---

# What happens when: Add documents to a review table from the computer or the Repository

Action `legal-review-row.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add.md](../part-10-review-tables/legal-review-row/add.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Upload files" on Add files menu (ours: the Add files menu, first); "Send, on once there is text or a chip" on Create New Review Table page (ours: the ask box's corner); "Add N rows, off with nothing ticked or when the table would go over 10,000" on Add from Repository picker (ours: the picker's footer, right; from New Review Table it puts the documents on screen.review-create-page as one chip, N documents from the Repository, and the add runs on Send); "no words: files dragged onto the table" on The review table (ours: the whole table is the drop target); the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is kind on Where a review-table document came from; the Upload files — from the computer's own file chooser, several at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only kind on Where a review-table document came from; the action Make a review table from documents sent in the chat; the action Search the Repository and put what is found in a review table; the action Duplicate a review table; the action Add documents to a review table by asking Clavia in its chat.
- **Where the code starts it:** `screen.review-add-files-menu.upload-files`, `screen.review-table.drop-files`, `screen.review-repository-picker.add`, `screen.review-create-page.send`.
- **Its own rules:** 25 (22 decided, 3 unknown).
- **Linked things it reaches:** 4 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.added-by → keep; legal-review-row.l.repository-document → keep; legal-review-row.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin adds documents to a review table: files from the
computer (Upload files, or dragged onto the table) or signed documents from the Repository picker
("Add from Repository"). Each document becomes one row at the end of the table, and every column the
table already has is read for the new rows only (legal-review-reading.start). The table's starts and a
duplicate add their rows through this action too, and so does a confirmed chat add
(legal-review-row.add-from-chat). SharePoint and Google Drive picks are
legal-review-row.add-from-a-folder-service. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/add.md](../part-10-review-tables/legal-review-row/add.md))

## 2. Rules it follows

#### legal-review-row.add.r.owner-edit-and-legal-admins-add-documents · Only the owner, Edit and Legal Admins add documents
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add documents, or the table is archived, **then the system shall** show them no Add files, no drop target and no Add from Repository, and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.add.x.nina-has-no-add-files: Given Nina has Review on "Supplier renewals"; Tom has View. When each opens the table, and an add call is sent to the server in Nina's name. Then neither sees Add files, and dropping a file on the grid adds nothing; the server refuses Nina's call and no row is made; read back: Grace reopens the table and it still has 54 rows.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.upload-files-computer-own-file-chooser · Upload files opens the computer's own file chooser
**When** a person who may add documents picks Upload files, or drags files onto the table, **the system shall** take several files at once from the computer's own file chooser or the drop, offering PDF, DOC and DOCX only in the chooser.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.documents-become-rows-end-table · The documents become rows at the end of the table
**When** documents are added, **the system shall** make one row for each at the end of the table, in the order they were picked, after every row already there, named from the file's name or the Repository document's name.
- Status: decided.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.message-added-documents-filling-every-column · The add says how many documents were added
**When** the rows are made, **the system shall** say legal-review-row.add.t.added-n-documents, where N is the number of rows added.
- Status: decided.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.every-existing-column-read-new-rows · Every existing column is read for the new rows only
**When** rows are added to a table that has columns, **the system shall** start one reading of every column for the new rows only (legal-review-reading.start), show their cells as being read, and leave every answer already in the table as it is.
- Status: decided.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.
- Example legal-review-row.add.x.a-reading-is-running: Given Grace's re-run of Notice period is reading row 30 of 54. When Matt uploads 2 files. Then the 2 rows are made at once, their cells shown as being read; their reading waits, and the re-run goes on with its own 54 rows; read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows.

#### legal-review-row.add.r.done-rows-added-read · When the new rows are read, the add says so
**When** the reading of the new rows ends, **the system shall** say legal-review-row.add.t.rows-added-and-read.
- Status: decided.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.new-rows-start-not-yet-verified · New rows start Not yet verified, with no assignee
**When** rows are added, **the system shall** start each with no assignee and not marked Unreadable, and every answer read for them Not yet verified, like any new reading.
- Status: decided.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.
- Example legal-review-row.add.x.nina-keeps-her-rows: Given rows 2 and 5 of "Supplier renewals" are assigned to Nina. When Grace adds 4 documents. Then rows 2 and 5 are still Nina's; the 4 new rows have no assignee; read back: Nina reopens the table and "N assigned to you" still reads 2.

#### legal-review-row.add.r.only-pdf-doc-and-docx · Only PDF, DOC and DOCX become rows
**The system shall** make rows only of PDF, DOC and DOCX files, from every way of adding: no TXT, no images and no other type, whichever source it comes from.
- Status: decided.
- Example legal-review-row.add.x.a-txt-is-refused: Given Matt has Edit on "Supplier renewals". When he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table. Then "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded; "Acme NDA.pdf" becomes a row; read back: Grace reopens the table and has one new row, Acme NDA.pdf.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.pdf-doc-docx-only-anything-else · Another type is refused before upload
**If** a person picks or drops a file that is not PDF, DOC or DOCX, **then the system shall** refuse that file before it is uploaded and say legal-review-row.add.t.only-pdf-doc-and-docx.
- Status: decided.
- Example legal-review-row.add.x.a-txt-is-refused: Given Matt has Edit on "Supplier renewals". When he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table. Then "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded; "Acme NDA.pdf" becomes a row; read back: Grace reopens the table and has one new row, Acme NDA.pdf.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.a-mixed-pick-adds-the-rest · A pick that mixes types adds the PDF, DOC and DOCX files
**If** one pick or drop holds PDF, DOC or DOCX files and files of other types, **then the system shall** add the PDF, DOC and DOCX files as rows and refuse the others with legal-review-row.add.t.only-pdf-doc-and-docx.
- Status: unknown; open: q.legal-review-row-add-a-mixed-pick.
- Example legal-review-row.add.x.a-txt-is-refused: Given Matt has Edit on "Supplier renewals". When he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table. Then "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded; "Acme NDA.pdf" becomes a row; read back: Grace reopens the table and has one new row, Acme NDA.pdf.

#### legal-review-row.add.r.scanned-pdf-read-text-recognition · A scanned PDF is taken like any PDF
**When** a scanned PDF with no text layer is added, **the system shall** take it as a row like any PDF, never refuse it for having no text, and read it with text recognition (actor.ocr).
- Status: decided.
- Example legal-review-row.add.x.a-scan-and-a-photo: Given Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page. When the reading ends. Then the lease row has answers read by text recognition, with no mark under its name; the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name; read back: Matt opens the table and both rows are there.

#### legal-review-row.add.r.a-scan-is-read-with-text-recognition · A scan text recognition can read is a row like any other
**While** text recognition finds text in a scan, **the system shall** keep its row unmarked and its answers read like any document's, with a hard-to-read scan's answers marked Needs review (conv.review-reading.r.needs-review-when-a-hard-scan).
- Status: decided.
- Example legal-review-row.add.x.a-scan-and-a-photo: Given Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page. When the reading ends. Then the lease row has answers read by text recognition, with no mark under its name; the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name; read back: Matt opens the table and both rows are there.

#### legal-review-row.add.r.file-still-gives-no-text-becomes · A file that still gives no text becomes an Unreadable row
**If** a file gives no text even with text recognition, **then the system shall** keep its row and mark it Unreadable (legal-review-row.r.an-unreadable-row-says-so-under-its-name), never dropping it.
- Status: decided.
- Example legal-review-row.add.x.a-scan-and-a-photo: Given Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page. When the reading ends. Then the lease row has answers read by text recognition, with no mark under its name; the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name; read back: Matt opens the table and both rows are there.

#### legal-review-row.add.r.files-added-computer-sharepoint-google-drive · An added file never goes into the Repository
**When** a file is added from the computer, SharePoint or Google Drive, **the system shall** never put it into the Repository: it is not in the Repository's list, search or picker afterwards.
- Status: decided.
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.

#### legal-review-row.add.r.files-stay-in-the-table-only · An added file is opened only through its table
**While** a file added from the computer, SharePoint or Google Drive is a row, **the system shall** let it be opened only through its table, by the people who may open that row's document (legal-review-table.c.may-open-the-document), and keep it only as long as the row.
- Status: decided.
- Uses the test [legal-review-table.c.may-open-the-document](../part-10-review-tables/legal-review-table/00-about.md) (may open the document view and download a document): the person is the owner, a Legal Admin or Edit, for every document in the table; or Review, for the documents of their own rows. Never View
- Example legal-review-row.add.x.grace-uploads-three: Given Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified. When Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc". Then rows 55, 56 and 57 are made at the end, in that order, each with no assignee; "Added 3 documents. I’m filling in every column for them now." shows; only the 6 new cells are read; row 1's answers stay Verified; when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified; none of the three files is in the Repository's list; read back: Matt opens the table from the list and sees 57 rows, the last three with their answers.
- Example legal-review-row.add.x.tom-cannot-open-it: Given Grace uploaded "Kestrel MSA.docx" to "Supplier renewals"; Tom has View and Priya, Non-legal, is on no table. When Tom clicks the row's name, and Priya searches the Repository for Kestrel. Then Tom's click opens no document view; Priya finds nothing: the file is in no Repository list; read back: Grace clicks the name and the document view opens at that row.

#### legal-review-row.add.r.file-simply-added-again-own-row · A file picked twice in one add makes two rows
**When** one pick holds the same file twice, or a file already in the table, **the system shall** add each as its own row, with no check and no message.
- Status: decided.
- Example legal-review-row.add.x.the-msa-twice: Given "Supplier renewals" has a row for "Kestrel MSA.docx" whose Renewal date is Verified and assigned to Nina. When Grace uploads "Kestrel MSA.docx" again. Then a second "Kestrel MSA.docx" row is made at the end, with no message; its Renewal date is read anew, Not yet verified, with no assignee; read back: Grace reopens the table and both rows are there, the first still Verified and Nina's.

#### legal-review-row.add.r.the-same-file-twice-is-added-again · The second row of a file is read and reviewed on its own
**When** a file already in the table is added again, **the system shall** read the new row as a new document, with none of the other row's verifications, edits, flags, comments or assignee.
- Status: decided.
- Example legal-review-row.add.x.the-msa-twice: Given "Supplier renewals" has a row for "Kestrel MSA.docx" whose Renewal date is Verified and assigned to Nina. When Grace uploads "Kestrel MSA.docx" again. Then a second "Kestrel MSA.docx" row is made at the end, with no message; its Renewal date is read anew, Not yet verified, with no assignee; read back: Grace reopens the table and both rows are there, the first still Verified and Nina's.

#### legal-review-row.add.r.the-repository-picker · Add from Repository lists signed documents to tick
**When** a person who may add documents picks Repository, **the system shall** open Add from Repository, "Tick the documents to add. Each one becomes a row, read for every column.", with the Type, Counterparty, Status and Created at filters, the list columns Document, Type, Counterparty, Status and Created at, and Add N rows; its filters combine as the Repository list's do (legal-repository-document.r.chips-or-within-and-and-across).
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add.r.picker-search-matches-name-or-counterparty · The picker's search matches name or counterparty
**When** a person types in Search documents, **the system shall** list the documents whose name or counterparty holds the words, within the picker's filters.
- Status: decided.
- Example legal-review-row.add.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add.r.the-header-tick-selects-every-match · The picker's header tick selects every match
**When** the picker's header tick box is ticked, **the system shall** tick every document that matches the current filters and search, not only those on screen, and unticking it clears only those.
- Status: decided.
- Example legal-review-row.add.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add.r.picker-empty-no-documents-match · The picker says when nothing matches
**While** no Repository document matches the picker's filters, **the system shall** show "No documents match these filters. Clear a filter to see more." with Add N rows off.
- Status: decided.
- Example legal-review-row.add.x.no-match-in-the-picker: Given Matt has Add from Repository open. When he sets Type: DPA and Created at: Last 30 days, and no signed DPA is that new. Then the list says "No documents match these filters. Clear a filter to see more."; Add N rows stays off; read back: the table has no new row when Matt closes the picker.

#### legal-review-row.add.r.the-picker-lists-only-what-the-person-may-open · The picker lists only what the person may open
**The system shall** list in the Repository picker only the signed documents the person may open in the Repository (legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.access-by-source-and-share), and refuse on the server a Repository document they may not open.
- Status: decided.
- Example legal-review-row.add.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add.r.a-lost-answer-looks-again-once · An add whose answer is lost looks again once
**If** the answer to an add is lost (a timeout, a 502 or 504), **then the system shall** look for the new rows once after a few seconds, show them if they were made, and otherwise say the documents were not added, so a second try makes no copy.
- Status: unknown; open: q.legal-review-row-add-lost-answer.
- Example legal-review-row.add.x.the-answer-is-lost: Given Matt uploads 3 files; the server makes the rows, but its answer never reaches his browser. When the call times out. Then the table looks again once, finds the 3 rows and shows them; no second set is made; read back: Grace opens the table and has 3 new rows, not 6.

#### legal-review-row.add.r.two-adds-at-once-both-land · Two adds at once both land, in the order the server takes them
**When** two people add documents to one table at once, **the system shall** make both sets of rows, at the end, in the order the server takes the adds, and show each person the other's rows live (legal-review-table.r.changes-by-others-show-live).
- Status: decided.
- Example legal-review-row.add.x.grace-and-matt-add-at-once: Given "Supplier renewals" has 10 rows; Grace and Matt both have it open. When Grace uploads 2 files and Matt adds 3 Repository documents in the same second, and the server takes Grace's first. Then rows 11 and 12 are Grace's files, rows 13 to 15 Matt's documents; each sees the other's rows appear without reloading; read back: Nina opens the table and sees 15 rows in that order.

#### legal-review-row.add.r.a-document-gone-before-the-add-is-left-out · A document gone before the add is left out
**If** a ticked Repository document is deleted, or the person may no longer open it, by the time Add N rows is pressed, **then the system shall** refuse it on the server, add the others, and say how many were left out.
- Status: unknown; open: q.legal-review-row-add-a-document-gone-before-the-add.
- Example legal-review-row.add.x.one-nda-was-deleted: Given Matt has ticked 3 NDAs in Add from Repository; a Legal Admin deletes one of them from the Repository a moment later. When Matt presses Add 3 rows. Then 2 rows are made and Matt is told 1 document was left out; read back: Grace opens the table and has the 2 new rows.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading already running or waiting keeps its own rows; the new rows are read by a reading of their own, which waits behind it.
  - Rule [legal-review-row.add.r.every-existing-column-read-new-rows](../part-10-review-tables/legal-review-row/add.md) · Every existing column is read for the new rows only (its words are above).
- **legal-review-row.l.added-by** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; the row keeps their id as who added it.
  - Rule [legal-review-row.add.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add.md) · The documents become rows at the end of the table (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. The Repository document is not changed or copied; the row reads it where it is.
  - Rule [legal-review-row.add.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add.md) · The picker lists only what the person may open (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table gains rows at its end; its name, columns, people and other rows stay; its Last updated moves (legal-review-table.r.last-updated-moves-on-any-change).
  - Rule [legal-review-row.add.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add.md) · The documents become rows at the end of the table (its words are above).
  - Rule [legal-review-table.r.last-updated-moves-on-any-change](../part-10-review-tables/legal-review-table/00-about.md) (decided): **When** anyone changes anything in a table (documents, columns, answers, review states, comments), **the system shall** move its Last updated to that moment, shown as "Today, 14:05" or "24 Sep".

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. People's assigned rows stay theirs; the new rows are nobody's until assigned.
  - Rule [legal-review-row.add.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add.md) · New rows start Not yet verified, with no assignee (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository): the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is kind on Where a review-table document came from. Home: [kind.legal-review-source.repository](../part-10-review-tables/kinds-legal-review-source.md).
- Upload files — from the computer's own file chooser, several at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only (kind.legal-review-source.upload): the Upload files — from the computer's own file chooser, several at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only kind on Where a review-table document came from. Home: [kind.legal-review-source.upload](../part-10-review-tables/kinds-legal-review-source.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.add.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add.md) · Another type is refused before upload (decided).
- **copy**: n/a, a row is copied only by legal-review-table.duplicate, which adds its rows through this action.
- **deleted-link**: [legal-review-row.add.r.a-document-gone-before-the-add-is-left-out](../part-10-review-tables/legal-review-row/add.md) · A document gone before the add is left out (unknown; open: q.legal-review-row-add-a-document-gone-before-the-add).
- **empty-input**: [legal-review-row.add.r.picker-empty-no-documents-match](../part-10-review-tables/legal-review-row/add.md) · The picker says when nothing matches (decided).
- **input-while-busy**: [legal-review-row.add.x.a-reading-is-running](../part-10-review-tables/legal-review-row/add.md). Given Grace's re-run of Notice period is reading row 30 of 54. When Matt uploads 2 files. Then the 2 rows are made at once, their cells shown as being read; their reading waits, and the re-run goes on with its own 54 rows; read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows.
- **lands-where**: [legal-review-row.add.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: n/a, the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start).
- **read-cap**: n/a, the add reads only the files and documents picked, at most 10,000 (legal-review-table.r.at-most-10000-documents); the picker lists the Repository as the Repository list loads it.
- **same-time**: [legal-review-row.add.r.two-adds-at-once-both-land](../part-10-review-tables/legal-review-row/add.md) · Two adds at once both land, in the order the server takes them (decided).
- **server-check**: [legal-review-row.add.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add.md) · Only the owner, Edit and Legal Admins add documents (decided).
- **time**: n/a, the rows are made when the files are sent; no timer or date changes them.
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add.md) · Only the owner, Edit and Legal Admins add documents (decided).

## 8. Where the screen says something else

- screen.review-add-files-menu.upload-files shows: Added N documents. I’m filling in every column for them now.. What really happens: the rows are made at the end of the table and one reading of every existing column starts for them only; answers already there are not touched (rule [legal-review-row.add.r.message-added-documents-filling-every-column](../part-10-review-tables/legal-review-row/add.md)).
- screen.review-add-files-menu.upload-files shows: N rows added and read.. What really happens: the reading of the new rows ended; their answers are Not yet verified (rule [legal-review-row.add.r.done-rows-added-read](../part-10-review-tables/legal-review-row/add.md)).
- screen.review-table.drop-files shows: Only PDF, DOC and DOCX files can be added.. What really happens: the other files were not uploaded and make no row; PDF, DOC and DOCX files of the same pick are added (rule [legal-review-row.add.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add.md)).
- screen.review-repository-picker.add shows: That would take the table over 10,000 documents.. What really happens: none of the picked documents is added; the table keeps the rows it had (rule [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md)).
- screen.review-repository-picker.add shows: Tick the documents to add. Each one becomes a row, read for every column.. What really happens: each ticked signed document becomes a row at the end, and every column is read for it (rule [legal-review-row.add.r.the-repository-picker](../part-10-review-tables/legal-review-row/add.md)).
- screen.review-repository-picker.add shows: No documents match these filters. Clear a filter to see more.. What really happens: no Repository document the person may open matches; Clear (screen.review-repository-picker.clear) resets the filters (rule [legal-review-row.add.r.picker-empty-no-documents-match](../part-10-review-tables/legal-review-row/add.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.last-updated-moves-on-any-change](../part-10-review-tables/legal-review-table/00-about.md) · Last updated moves on any change in the table (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-row-add-a-document-gone-before-the-add](../part-10-review-tables/legal-review-row/add.md) (two-way door, open): A Repository document ticked in the picker is deleted, or unshared from the person, before Add N rows is pressed. What happens? If no answer: the others are added and the person is told how many were left out.
- [q.legal-review-row-add-a-mixed-pick](../part-10-review-tables/legal-review-row/add.md) (two-way door, open): One pick or drop holds PDF, DOC or DOCX files and files of other types. Are the PDF, DOC and DOCX files still added? If no answer: yes: they are added, and the others are refused with Only PDF, DOC and DOCX files can be added..
- [q.legal-review-row-add-lost-answer](../part-10-review-tables/legal-review-row/add.md) (two-way door, open): Documents are added and the answer is lost (a timeout, a 502 or 504), though the rows may still be made. What does the table do? If no answer: look again once after a few seconds; show the rows if they were made, else say they were not added.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
