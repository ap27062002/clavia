---
id: book.answer-legal-review-row-add-from-watched-folders
kind: generated
title: What happens when someone does this: Add the new files of a table's watched folders, and read them
status: generated
---

# What happens when: Add the new files of a table's watched folders, and read them

Action `legal-review-row.add-from-watched-folders`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add-from-watched-folders.md](../part-10-review-tables/legal-review-row/add-from-watched-folders.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Sync N new documents, or Sync N changed documents when only changed files wait" on The review table (ours: the toolbar, after Assign, when the table uses SharePoint, Google Drive, OneDrive or Dropbox folders and they hold something new or changed; not shown otherwise); the Dropbox — files or a folder picked in Dropbox's own picker (actor.dropbox-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: Dropbox kind on Where a review-table document came from; the Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: Google Drive kind on Where a review-table document came from; the OneDrive — files or a folder picked in OneDrive's own picker (actor.onedrive-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: OneDrive kind on Where a review-table document came from; the SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: SharePoint kind on Where a review-table document came from.
- **Where the code starts it:** `screen.review-table.sync`.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.table → keep; legal-review-row.l.watched-folder → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When files arrive in a SharePoint, Google Drive, OneDrive or Dropbox folder a table watches, the list shows "N new"
beside the table's name (legal-review-watched-folder.notice-changes). **Sync**, on the table's toolbar
("Sync N new documents"), is for the owner, Edit people and Legal Admins; it replaced the watched-folder bar
and its Add and read them (dec.2026-12-02.sync-replaces-the-watched-folder-bar). One press of Sync runs this
page and legal-review-reading.update-changed-files together: the new files become rows at the end of the table,
every column is read for them only, and the "N new" mark goes; the changed files are read again on that page,
keeping verified answers. Nothing is added by itself (legal-review-watched-folder.r.nothing-enters-by-itself).
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/add-from-watched-folders.md](../part-10-review-tables/legal-review-row/add-from-watched-folders.md))

## 2. Rules it follows

#### legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column · Sync adds the new files and reads every column for them
**When** a person who may add documents presses Sync, **the system shall** fetch every new file of the table's watched folders, make a row of each at the end of the table, start a reading of every column for those rows only, and set the folders' new-file counts to 0, so the N new mark goes.
- Status: decided.
- Example legal-review-row.add-from-watched-folders.x.three-new-ndas: Given "Supplier renewals" (54 rows, columns Renewal date and Notice period) watches the Google Drive folder "Commercial / Renewals 2027"; 3 NDAs were put in the folder and 1 file there changed; the toolbar shows "Sync 3 new documents". When Matt, who has Edit, presses Sync. Then rows 55 to 57 are made and only their 6 cells are read; their answers are Not yet verified; in the same press the changed file's row is read again, its verified answers kept (legal-review-reading.update-changed-files); read back: Grace opens the list and "Supplier renewals" no longer shows "3 new".
- Example legal-review-row.add-from-watched-folders.x.while-a-rerun-reads: Given Grace's re-run of Notice period is reading; the folder has 2 new files. When Matt presses Sync. Then the 2 rows are made at once, shown as being read; their reading waits for the re-run to end; read back: once both readings end, Matt reopens the table and the 2 rows have every column filled.

#### legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-sync · Only the owner, Edit and Legal Admins see Sync and add the new files
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add a watched folder's new files, or the table is archived, **then the system shall** show them no Sync, and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.add-from-watched-folders.x.nina-sees-no-sync: Given the folder "Commercial / Renewals 2027" has 3 new files; Nina has Review on the table. When she opens it, and an add of the new files is sent in her name. Then she sees no Sync on the toolbar; the server refuses the call and no row is made; read back: Grace reopens the table and Sync still reads "Sync 3 new documents".
- Example legal-review-row.add-from-watched-folders.x.three-new-ndas: Given "Supplier renewals" (54 rows, columns Renewal date and Notice period) watches the Google Drive folder "Commercial / Renewals 2027"; 3 NDAs were put in the folder and 1 file there changed; the toolbar shows "Sync 3 new documents". When Matt, who has Edit, presses Sync. Then rows 55 to 57 are made and only their 6 cells are read; their answers are Not yet verified; in the same press the changed file's row is read again, its verified answers kept (legal-review-reading.update-changed-files); read back: Grace opens the list and "Supplier renewals" no longer shows "3 new".

#### legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out · A new file gone from the folder by the time of the click is left out
**If** a file counted as new has left its folder, or can no longer be read, when Sync is pressed, **then the system shall** add the other new files and leave that one out, with no row for it.
- Status: decided.
- Example legal-review-row.add-from-watched-folders.x.one-file-was-taken-out: Given Sync reads Sync 3 new documents; someone then deletes one of them from SharePoint. When Matt presses Sync. Then 2 rows are made; the deleted file has none; read back: Grace reopens the table and has the 2 new rows, and no N new mark.

#### legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once · Two presses at once add each new file once
**When** two people press Sync at once, or one person presses twice, **the system shall** add each new file once, and tell the later press there is nothing new to add.
- Status: unknown; open: q.legal-review-row-add-and-read-them-twice.
- Example legal-review-row.add-from-watched-folders.x.grace-and-matt-both-press: Given Sync reads Sync 3 new documents; Grace and Matt both have the table open. When both press Sync in the same second. Then 3 rows are made, not 6; the later press is told there is nothing new to add; read back: Nina opens the table and has 3 new rows.

#### legal-review-row.add-from-watched-folders.r.sync-shows-its-count · Sync says how many new documents it will add
**While** a watched folder of an Active table holds new files, **the system shall** show Sync on the table's toolbar, to who may add documents, reading Sync N new documents, N being the new files of all the table's watched folders.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-from-watched-folders.x.three-new-ndas: Given "Supplier renewals" (54 rows, columns Renewal date and Notice period) watches the Google Drive folder "Commercial / Renewals 2027"; 3 NDAs were put in the folder and 1 file there changed; the toolbar shows "Sync 3 new documents". When Matt, who has Edit, presses Sync. Then rows 55 to 57 are made and only their 6 cells are read; their answers are Not yet verified; in the same press the changed file's row is read again, its verified answers kept (legal-review-reading.update-changed-files); read back: Grace opens the list and "Supplier renewals" no longer shows "3 new".

#### legal-review-row.add-from-watched-folders.r.sync-with-nothing-new · Sync with only changed files, or nothing new
**While** a table's watched folders hold only changed files, **the system shall** show Sync reading Sync N changed documents; **while** they hold nothing new or changed, **the system shall** not show Sync.
- Status: decided.
- Example legal-review-row.add-from-watched-folders.x.only-a-changed-file: Given "Supplier renewals" watches "Commercial / Renewals 2027"; no new file arrived, but the Kestrel MSA there has a new version. When Grace opens the table. Then Sync shows and reads Sync 1 changed document; pressing it reads the Kestrel row again; read back: Grace reopens the table after the reading and Sync no longer shows.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it.
  - Rule [legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Sync adds the new files and reads every column for them (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table gains rows at its end; its other rows, columns and people stay.
  - Rule [legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Sync adds the new files and reads every column for them (its words are above).
- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **keep**. Each new row points at the folder it came from; the folder goes on being watched and its new-file count is 0.
  - Rule [legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Sync adds the new files and reads every column for them (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. Assigned rows stay their people's; the new rows are nobody's until assigned.
  - Rule [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) (decided): **When** rows are added, **the system shall** start each with no assignee and not marked Unreadable, and every answer read for them Not yet verified, like any new reading.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Dropbox — files or a folder picked in Dropbox's own picker (actor.dropbox-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: Dropbox (kind.legal-review-source.dropbox): the Dropbox — files or a folder picked in Dropbox's own picker (actor.dropbox-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: Dropbox kind on Where a review-table document came from. Home: [kind.legal-review-source.dropbox](../part-10-review-tables/kinds-legal-review-source.md).
- Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: Google Drive (kind.legal-review-source.google-drive): the Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: Google Drive kind on Where a review-table document came from. Home: [kind.legal-review-source.google-drive](../part-10-review-tables/kinds-legal-review-source.md).
- OneDrive — files or a folder picked in OneDrive's own picker (actor.onedrive-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: OneDrive (kind.legal-review-source.onedrive): the OneDrive — files or a folder picked in OneDrive's own picker (actor.onedrive-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: OneDrive kind on Where a review-table document came from. Home: [kind.legal-review-source.onedrive](../part-10-review-tables/kinds-legal-review-source.md).
- SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: SharePoint (kind.legal-review-source.sharepoint): the SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: SharePoint kind on Where a review-table document came from. Home: [kind.legal-review-source.sharepoint](../part-10-review-tables/kinds-legal-review-source.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-row-sync-fetch-fails-part-way](../part-10-review-tables/legal-review-row/add-from-watched-folders.md). Open question: Sync fetches the new files of a table's watched folders. When that fetch fails part way, or its answer is lost, what does the table keep? Hitansh Chandra settled this for picking files (legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none, 2026-12-03), not for Sync.
- **copy**: n/a, the rows it makes are copied only by legal-review-table.duplicate; the copy watches the same folder and its rows keep it (legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders).
- **deleted-link**: [legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · A new file gone from the folder by the time of the click is left out (decided).
- **empty-input**: [legal-review-row.add-from-watched-folders.r.sync-with-nothing-new](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Sync with only changed files, or nothing new (decided).
- **input-while-busy**: [legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Two presses at once add each new file once (unknown; open: q.legal-review-row-add-and-read-them-twice).
- **lands-where**: [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Two presses at once add each new file once (unknown; open: q.legal-review-row-add-and-read-them-twice).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: [legal-review-row.add-from-watched-folders.x.three-new-ndas](../part-10-review-tables/legal-review-row/add-from-watched-folders.md). Given "Supplier renewals" (54 rows, columns Renewal date and Notice period) watches the Google Drive folder "Commercial / Renewals 2027"; 3 NDAs were put in the folder and 1 file there changed; the toolbar shows "Sync 3 new documents". When Matt, who has Edit, presses Sync. Then rows 55 to 57 are made and only their 6 cells are read; their answers are Not yet verified; in the same press the changed file's row is read again, its verified answers kept (legal-review-reading.update-changed-files); read back: Grace opens the list and "Supplier renewals" no longer shows "3 new".
- **outside-must-not-hold**: [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · The picker shows only what the person may read there (decided).
- **outside-value**: [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · The picker shows only what the person may read there (decided).
- **part-done**: [q.legal-review-row-sync-fetch-fails-part-way](../part-10-review-tables/legal-review-row/add-from-watched-folders.md). Open question: Sync fetches the new files of a table's watched folders. When that fetch fails part way, or its answer is lost, what does the table keep? Hitansh Chandra settled this for picking files (legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none, 2026-12-03), not for Sync.
- **read-cap**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **same-time**: [legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Two presses at once add each new file once (unknown; open: q.legal-review-row-add-and-read-them-twice).
- **server-check**: [legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-sync](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Only the owner, Edit and Legal Admins see Sync and add the new files (decided).
- **time**: [legal-review-watched-folder.r.archived-tables-stop-watching](../part-10-review-tables/legal-review-watched-folder/00-about.md) · Archived tables stop watching; Restore starts again (decided).
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-sync](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Only the owner, Edit and Legal Admins see Sync and add the new files (decided).

## 8. Where the screen says something else

- screen.review-table.sync shows: Sync, with Sync N new documents. What really happens: the new files of every watched folder of the table become rows at the end, and every column is read for them only; in the same press the changed files are read again, verified answers kept (legal-review-reading.update-changed-files) (rule [legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column](../part-10-review-tables/legal-review-row/add-from-watched-folders.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) · New rows start Not yet verified, with no assignee (decided).
- [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (decided).
- [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read](../part-10-review-tables/legal-review-row/add-from-a-folder-service.md) · The picker shows only what the person may read there (decided).
- [legal-review-watched-folder.r.archived-tables-stop-watching](../part-10-review-tables/legal-review-watched-folder/00-about.md) · Archived tables stop watching; Restore starts again (decided).

## 10. Open questions on the way

- [q.legal-review-row-a-new-file-gone-before-the-add](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) (two-way door, answered): A file counted as new leaves its watched folder (or can no longer be read) before Add and read them (now Sync) is pressed. What happens? If no answer: the other new files are added; that one is left out with no word, and the count goes.
- [q.legal-review-row-add-and-read-them-twice](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) (two-way door, open): Two people press Sync (before 2 Dec 2026, Add and read them) at once (or one presses twice before the rows show). Are the new files added once? If no answer: yes: each new file is added once; the later press is told there is nothing new to add.
- [q.legal-review-row-sync-fetch-fails-part-way](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) (two-way door, open): Sync fetches the new files of a table's watched folders. When that fetch fails part way, or its answer is lost, what does the table keep? Hitansh Chandra settled this for picking files (legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none, 2026-12-03), not for Sync. If no answer: as for picking: Sync adds no row until every new file is fetched, says the files could not be fetched, and the new files still count towards Sync N new documents.
- [q.legal-review-row-sync-words](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) (two-way door, answered): The request gives Sync's words as Sync N new documents. What does Sync show when the table's watched folders hold only changed files, and when they hold nothing new or changed? If no answer: only changed files: Sync shows, reading Sync N changed documents; nothing new or changed: Sync is not shown.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
