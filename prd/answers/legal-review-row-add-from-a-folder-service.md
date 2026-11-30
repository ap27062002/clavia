---
id: book.answer-legal-review-row-add-from-a-folder-service
kind: generated
title: What happens when someone does this: Add files or a folder to a review table from SharePoint or Google Drive
status: generated
---

# What happens when: Add files or a folder to a review table from SharePoint or Google Drive

Action `legal-review-row.add-from-a-folder-service`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add-from-a-folder-service.md](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Google Drive; with no company connection the item is off, reading Connect Google Drive in Settings, its hover saying the platform team connects it until Settings can" on Add files menu (ours: the Add files menu, fourth); "SharePoint; with no company connection the item is off, reading Connect SharePoint in Settings, its hover saying the platform team connects it until Settings can" on Add files menu (ours: the Add files menu, third); the Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only kind on Where a review-table document came from; the SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only kind on Where a review-table document came from; Google Drive picker (outside); SharePoint picker (outside).
- **Where the code starts it:** `screen.review-add-files-menu.sharepoint`, `screen.review-add-files-menu.google-drive`.
- **Its own rules:** 8 (5 decided, 3 unknown).
- **Linked things it reaches:** 5 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.added-by → keep; legal-review-row.l.table → keep; legal-review-row.l.watched-folder → keep; legal-review-watched-folder.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin picks SharePoint or Google Drive under Add files. The
provider's own picker opens (actor.sharepoint-picker, actor.google-drive-picker), through the
company's one connection (dec.2026-11-12.one-company-connection). Picked files become rows at the end
of the table, as any add does (legal-review-row.add-as-rows). A picked folder adds every PDF, DOC and DOCX in
it, and the table then watches that folder (legal-review-watched-folder). With no company connection
the item shows, off. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/add-from-a-folder-service.md](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md))

## 2. Rules it follows

#### legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker · SharePoint and Google Drive open their own picker
**When** a person who may add documents picks SharePoint or Google Drive under Add files, **the system shall** open that provider's own picker through the company's connection, where files, a folder, or both may be picked, and make a row of each picked PDF, DOC and DOCX at the end of the table, after which the add goes on as legal-review-row.add-as-rows.r.every-existing-column-read-new-rows says.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-from-a-folder-service.x.matt-picks-two-files: Given the company has a SharePoint connection; Matt has Edit on "Supplier renewals", 20 rows. When Matt picks Add files › SharePoint and, in SharePoint's own picker, picks "Kestrel MSA.pdf" and "Kestrel SOW.docx". Then rows 21 and 22 are made, with no assignee; neither is watched; every column is read for them only, and "2 rows added and read." shows at the end; read back: Grace opens the table and sees rows 21 and 22 with their answers.

#### legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick · Only the owner, Edit and Legal Admins pick from SharePoint or Google Drive
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add from SharePoint or Google Drive, or the table is archived, **then the system shall** offer them no SharePoint or Google Drive item and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.add-from-a-folder-service.x.nina-sees-no-menu: Given Nina has Review on "Supplier renewals". When she looks at the toolbar, and a SharePoint add is sent in her name. Then she sees no Add files and no SharePoint item; the server refuses the call and no row is made; read back: Grace reopens the table and it has the rows it had.
- Example legal-review-row.add-from-a-folder-service.x.matt-picks-two-files: Given the company has a SharePoint connection; Matt has Edit on "Supplier renewals", 20 rows. When Matt picks Add files › SharePoint and, in SharePoint's own picker, picks "Kestrel MSA.pdf" and "Kestrel SOW.docx". Then rows 21 and 22 are made, with no assignee; neither is watched; every column is read for them only, and "2 rows added and read." shows at the end; read back: Grace opens the table and sees rows 21 and 22 with their answers.

#### legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched · A picked folder adds every PDF, DOC and DOCX in it, and is watched
**When** a person picks a folder in the SharePoint or Google Drive picker, **the system shall** add every PDF, DOC and DOCX file in it as a row, and save the folder as one of the table's watched folders (legal-review-watched-folder.r.the-table-remembers-the-folders), watching while the table is Active.
- Status: decided.
- Example legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder: Given Google Drive is connected; the folder "Commercial / Renewals 2027" holds 12 PDFs, 3 DOCX, 2 spreadsheets and a subfolder "Old" with 4 PDFs. When Grace picks Add files › Google Drive and picks the folder. Then 15 rows are made; the spreadsheets and the subfolder's files are not added, and Grace is told 2 files were left out; the table now watches "Commercial / Renewals 2027"; read back: next morning a new PDF is put in the folder, and Grace's list shows "1 new" beside the table's name.

#### legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out · A folder's other files are left out, and the person is told
**When** a picked folder also holds files that are not PDF, DOC or DOCX, **the system shall** leave them out and say how many were left out.
- Status: unknown; open: q.legal-review-row-folder-other-files.
- Example legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder: Given Google Drive is connected; the folder "Commercial / Renewals 2027" holds 12 PDFs, 3 DOCX, 2 spreadsheets and a subfolder "Old" with 4 PDFs. When Grace picks Add files › Google Drive and picks the folder. Then 15 rows are made; the spreadsheets and the subfolder's files are not added, and Grace is told 2 files were left out; the table now watches "Commercial / Renewals 2027"; read back: next morning a new PDF is put in the folder, and Grace's list shows "1 new" beside the table's name.

#### legal-review-row.add-from-a-folder-service.r.what-a-folder-holds · Which files of a folder are its files
**When** a folder is picked, **the system shall** take as its files only the files directly in it, not those in its subfolders.
- Status: unknown; open: q.legal-review-row-folder-subfolders.
- Example legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder: Given Google Drive is connected; the folder "Commercial / Renewals 2027" holds 12 PDFs, 3 DOCX, 2 spreadsheets and a subfolder "Old" with 4 PDFs. When Grace picks Add files › Google Drive and picks the folder. Then 15 rows are made; the spreadsheets and the subfolder's files are not added, and Grace is told 2 files were left out; the table now watches "Commercial / Renewals 2027"; read back: next morning a new PDF is put in the folder, and Grace's list shows "1 new" beside the table's name.

#### legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off · With no company connection, the item shows off
**While** the company has no SharePoint (or Google Drive) connection, **the system shall** show that item under Add files and on the Create page's + menu, off, reading "Connect SharePoint in Settings" (or "Connect Google Drive in Settings"), with a hover saying the platform team connects it until Settings can, and refuse such an add on the server.
- Status: decided.
- Example legal-review-row.add-from-a-folder-service.x.no-google-drive-yet: Given the company has a SharePoint connection and no Google Drive connection. When Matt opens Add files. Then SharePoint is on; Google Drive shows, off, reading "Connect Google Drive in Settings", and its hover says the platform team connects it until Settings can; a Google Drive add sent in his name is refused on the server; read back: the table has no new row when Matt reopens it.
- Example legal-review-row.add-from-a-folder-service.x.matt-picks-two-files: Given the company has a SharePoint connection; Matt has Edit on "Supplier renewals", 20 rows. When Matt picks Add files › SharePoint and, in SharePoint's own picker, picks "Kestrel MSA.pdf" and "Kestrel SOW.docx". Then rows 21 and 22 are made, with no assignee; neither is watched; every column is read for them only, and "2 rows added and read." shows at the end; read back: Grace opens the table and sees rows 21 and 22 with their answers.

#### legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read · The picker shows only what the person may read there
**The system shall** offer in the provider's picker only the files and folders the person may read themselves in SharePoint or Google Drive, signed in to the provider's picker, never all the company connection may read, and send the provider only the ids of what was picked.
- Status: decided.
- Example legal-review-row.add-from-a-folder-service.x.matt-picks-two-files: Given the company has a SharePoint connection; Matt has Edit on "Supplier renewals", 20 rows. When Matt picks Add files › SharePoint and, in SharePoint's own picker, picks "Kestrel MSA.pdf" and "Kestrel SOW.docx". Then rows 21 and 22 are made, with no assignee; neither is watched; every column is read for them only, and "2 rows added and read." shows at the end; read back: Grace opens the table and sees rows 21 and 22 with their answers.

#### legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none · A fetch that fails part way adds none
**If** fetching the picked files fails part way (the provider refuses a file, times out or never answers), **then the system shall** add no row and save no watched folder, and say the files could not be fetched, so trying again makes no copies.
- Status: unknown; open: q.legal-review-row-folder-fetch-fails-part-way.
- Example legal-review-row.add-from-a-folder-service.x.drive-times-out: Given Grace picks a Google Drive folder of 40 files. When Google Drive stops answering after 30 files are fetched. Then no row is made and no folder is watched; Grace is told the files could not be fetched; read back: Grace reopens the table and it has the rows it had, and no "N new" mark.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it.
  - Rule [legal-review-row.add-as-rows.r.every-existing-column-read-new-rows](../part-10-review-tables/legal-review-row/add-as-rows.md) (decided): **When** rows are added to a table that has columns, **the system shall** start one reading of every column for the new rows only (legal-review-reading.start), show their cells as being read, and leave every answer already in the table as it is.
- **legal-review-row.l.added-by** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; the rows keep their id as who added them.
  - Rule [legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · SharePoint and Google Drive open their own picker (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table gains rows at its end; its other rows, columns and people stay.
  - Rule [legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · SharePoint and Google Drive open their own picker (its words are above).
- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **keep**. Each row from a picked folder points at that folder's watched-folder record, made with it.
  - Rule [legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · A picked folder adds every PDF, DOC and DOCX in it, and is watched (its words are above).
- **legal-review-watched-folder.l.table** (legal-review-watched-folder → legal-review-table): **keep**. The table gains a watched folder; what is in SharePoint or Google Drive is not changed.
  - Rule [legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · A picked folder adds every PDF, DOC and DOCX in it, and is watched (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. Assigned rows stay their people's; the new rows are nobody's until assigned.
  - Rule [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) (decided): **When** rows are added, **the system shall** start each with no assignee and not marked Unreadable, and every answer read for them Not yet verified, like any new reading.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only (kind.legal-review-source.google-drive): the Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only kind on Where a review-table document came from. Home: [kind.legal-review-source.google-drive](../part-10-review-tables/kinds-legal-review-source.md).
- SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only (kind.legal-review-source.sharepoint): the SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only kind on Where a review-table document came from. Home: [kind.legal-review-source.sharepoint](../part-10-review-tables/kinds-legal-review-source.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · A folder's other files are left out, and the person is told (unknown; open: q.legal-review-row-folder-other-files).
- **call-fails**: [legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · A fetch that fails part way adds none (unknown; open: q.legal-review-row-folder-fetch-fails-part-way).
- **copy**: n/a, a row is copied only by legal-review-table.duplicate; whether its watched folder goes with it is q.legal-review-watched-folder-on-duplicate.
- **deleted-link**: [q.legal-review-watched-folder-the-folder-is-gone](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do?
- **empty-input**: [q.legal-review-row-folder-other-files](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md). Open question: A picked folder holds files that are not PDF, DOC or DOCX (or none at all that are). What is the person told?
- **input-while-busy**: [q.legal-review-row-folder-fetch-fails-part-way](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md). Open question: Fetching picked SharePoint or Google Drive files fails part way, or its answer is lost. What does the table keep, and what does the screen show while the files come?
- **lands-where**: [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · A fetch that fails part way adds none (unknown; open: q.legal-review-row-folder-fetch-fails-part-way).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: [legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md). Given Google Drive is connected; the folder "Commercial / Renewals 2027" holds 12 PDFs, 3 DOCX, 2 spreadsheets and a subfolder "Old" with 4 PDFs. When Grace picks Add files › Google Drive and picks the folder. Then 15 rows are made; the spreadsheets and the subfolder's files are not added, and Grace is told 2 files were left out; the table now watches "Commercial / Renewals 2027"; read back: next morning a new PDF is put in the folder, and Grace's list shows "1 new" beside the table's name.
- **outside-must-not-hold**: [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · The picker shows only what the person may read there (decided).
- **outside-value**: [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · The picker shows only what the person may read there (decided).
- **part-done**: [legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · A fetch that fails part way adds none (unknown; open: q.legal-review-row-folder-fetch-fails-part-way).
- **read-cap**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **same-time**: [q.legal-review-watched-folder-picked-twice](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: The same SharePoint or Google Drive folder is picked again for a table that already watches it. Is it watched twice?
- **server-check**: [legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · Only the owner, Edit and Legal Admins pick from SharePoint or Google Drive (decided).
- **time**: n/a, the files are fetched when picked; the folder is watched from then on, while the table is Active (legal-review-watched-folder.r.archived-tables-stop-watching).
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · Only the owner, Edit and Legal Admins pick from SharePoint or Google Drive (decided).

## 8. Where the screen says something else

- screen.review-add-files-menu.sharepoint shows: Connect SharePoint in Settings (or Connect Google Drive in Settings), off. What really happens: the item stays off; no Settings screen connects SharePoint or Google Drive yet, so the platform team connects them (dec.2026-11-12.one-company-connection), and the label stays, as the plan check chose, until Settings can (dec.2026-11-30.an-unconnected-folder-source-shows-off) (rule [legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md)).
- screen.review-add-files-menu.google-drive shows: the hover over the off item, saying the platform team connects it until Settings can. What really happens: the item stays off until the platform team connects the company's account; nothing a person in the app can press turns it on (rule [legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.add-as-rows.r.every-existing-column-read-new-rows](../part-10-review-tables/legal-review-row/add-as-rows.md) · Every existing column is read for the new rows only (decided).
- [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) · New rows start Not yet verified, with no assignee (decided).
- [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-watched-folder.r.archived-tables-stop-watching](../part-10-review-tables/legal-review-watched-folder/00-about.md) · Archived tables stop watching; Restore starts again (decided).

## 10. Open questions on the way

- [q.legal-review-row-folder-service-whose-access](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) (one-way door, answered): The pickers work through the company's one connection. Does a person see every file the company connection may read, or only the files they may read themselves in SharePoint or Google Drive? If no answer: wait.
- [q.legal-review-row-folder-fetch-fails-part-way](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) (two-way door, open): Fetching picked SharePoint or Google Drive files fails part way, or its answer is lost. What does the table keep, and what does the screen show while the files come? If no answer: nothing: no row and no watched folder until every file is fetched; while fetching, Add files is off and the grid says it is fetching N files.
- [q.legal-review-row-folder-other-files](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) (two-way door, open): A picked folder holds files that are not PDF, DOC or DOCX (or none at all that are). What is the person told? If no answer: the others are left out and Clavia says how many, as on Home; a folder with none says No PDF, DOC or DOCX files in this folder. and adds and watches nothing.
- [q.legal-review-row-folder-subfolders](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) (two-way door, open): A picked folder has subfolders. Are their files added and watched too? If no answer: no: only the files directly in the folder.
- [q.legal-review-watched-folder-on-duplicate](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): A table that watches folders is duplicated. Does the copy watch the same folders? If no answer: yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero.
- [q.legal-review-watched-folder-picked-twice](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): The same SharePoint or Google Drive folder is picked again for a table that already watches it. Is it watched twice? If no answer: no: it stays one watched folder; its files are added again as rows, as the same file twice is.
- [q.legal-review-watched-folder-the-folder-is-gone](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do? If no answer: nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
