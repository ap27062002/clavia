---
id: book.answer-legal-review-reading-update-changed-files
kind: generated
title: What happens when someone does this: Read again the changed files of a review table's watched folders, on Sync
status: generated
---

# What happens when: Read again the changed files of a review table's watched folders, on Sync

Action `legal-review-reading.update-changed-files`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-reading/update-changed-files.md](../part-10-review-tables/legal-review-reading/update-changed-files.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Sync N new documents, or Sync N changed documents when only changed files wait" on The review table (ours: the toolbar, after Assign, when the table uses SharePoint, Google Drive, OneDrive or Dropbox folders and they hold something new or changed; not shown otherwise).
- **Where the code starts it:** `screen.review-table.sync`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.columns → keep; legal-review-reading.l.rows → keep; legal-review-reading.l.started-by → keep; legal-review-reading.l.table → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A table that took documents from a SharePoint, Google Drive, OneDrive or Dropbox folder watches it while it is Active
(legal-review-watched-folder.r.while-table-active-sharepoint-google-drive). When a file already in the table has a
new version there, it counts as changed (legal-review-watched-folder.notice-changes), and nothing changes until
the owner, an Edit person or a Legal Admin presses **Sync** on the toolbar (legal-review-watched-folder.r.nothing-enters-by-itself).
Sync replaced the watched-folder bar and its Update (dec.2026-12-02.sync-replaces-the-watched-folder-bar); one press
runs this page and legal-review-row.add-from-watched-folders together. Sync takes the new version of each changed file and
reads every column of those rows again, as a re-run (legal-review-reading.start, kind update-changed-files), each
answer ending with its re-run outcome (legal-review-answer.reread), and ends with the re-run box. Verified answers
are kept: a verified answer that reads differently is never overwritten, and waits for Accept ✓ or Reject ✕. New files
are added by the same press (legal-review-row.add-from-watched-folders). Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-reading/update-changed-files.md](../part-10-review-tables/legal-review-reading/update-changed-files.md))

## 2. Rules it follows

#### legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun · Sync reads the changed files again for every column, as a re-run, keeping verified answers
**When** a person who may change documents presses Sync on the toolbar, **the system shall** take the folder's newer version of each changed file as that row's file, start one re-run reading of every column for those rows, keeping every verified answer (one that reads differently waits for Accept or Reject), and empty the folder's changed files, leaving each row's assignee as it was.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-reading.update-changed-files.x.grace-updates-one-changed-file: Given Supplier renewals took 20 files from a Google Drive folder; a new version of the Kestrel MSA was saved there, and Sync shows on the toolbar; Kestrel's row is assigned to Lena; its Liability cap is verified, and its Notice period is Not yet verified; in the new version the cap is higher and the notice period is the same. When Grace, the owner, presses Sync. Then Kestrel's row now reads the new version; one reading of kind update-changed-files reads its 7 columns; its Notice period is kept as it was; its verified Liability cap stays and shows Re-run found a different answer with Accept and Reject; the box reads Updated 1 files · 1 changed · 1 to choose; the file no longer counts as changed; the row is still assigned to Lena; read back: Grace reloads the table next day; nothing counts as changed, and Kestrel's document view opens the new version.

#### legal-review-reading.update-changed-files.r.ends-with-the-updated-box · The changed files' reading ends with the re-run box
**When** the reading of the changed files is Done, **the system shall** show the re-run box Updated N files · N changed · N to choose, with Show changed and Dismiss, in the toolbar and as the message.
- Status: decided.
- Example legal-review-reading.update-changed-files.x.grace-updates-one-changed-file: Given Supplier renewals took 20 files from a Google Drive folder; a new version of the Kestrel MSA was saved there, and Sync shows on the toolbar; Kestrel's row is assigned to Lena; its Liability cap is verified, and its Notice period is Not yet verified; in the new version the cap is higher and the notice period is the same. When Grace, the owner, presses Sync. Then Kestrel's row now reads the new version; one reading of kind update-changed-files reads its 7 columns; its Notice period is kept as it was; its verified Liability cap stays and shows Re-run found a different answer with Accept and Reject; the box reads Updated 1 files · 1 changed · 1 to choose; the file no longer counts as changed; the row is still assigned to Lena; read back: Grace reloads the table next day; nothing counts as changed, and Kestrel's document view opens the new version.

#### legal-review-reading.update-changed-files.r.only-who-may-change-documents · Only the owner, Edit people and Legal Admins sync changed files
**If** a Review or View person, or anyone while the table is archived, tries to update changed files, **then the system shall** show them no Sync, and refuse the call on the server, reading nothing.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-reading.update-changed-files.x.lena-has-no-sync: Given Supplier renewals has 1 changed file; Lena has Review and Sam has View. When Lena and Sam open the table, and an update call is sent to the server in Lena's name. Then neither sees Sync; the call is refused and nothing is read; read back: Grace opens the table; the Kestrel MSA still counts as changed.
- Example legal-review-reading.update-changed-files.x.grace-updates-one-changed-file: Given Supplier renewals took 20 files from a Google Drive folder; a new version of the Kestrel MSA was saved there, and Sync shows on the toolbar; Kestrel's row is assigned to Lena; its Liability cap is verified, and its Notice period is Not yet verified; in the new version the cap is higher and the notice period is the same. When Grace, the owner, presses Sync. Then Kestrel's row now reads the new version; one reading of kind update-changed-files reads its 7 columns; its Notice period is kept as it was; its verified Liability cap stays and shows Re-run found a different answer with Accept and Reject; the box reads Updated 1 files · 1 changed · 1 to choose; the file no longer counts as changed; the row is still assigned to Lena; read back: Grace reloads the table next day; nothing counts as changed, and Kestrel's document view opens the new version.

#### legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update · A changed file removed from the folder before Sync
**If** a changed file is removed from its folder, or the folder cannot be reached, by the time Sync reads it, **then the system shall** leave that row on the version it was last read from, with its answers, and read the other changed files.
- Status: decided.
- Example legal-review-reading.update-changed-files.x.a-changed-file-is-removed-first: Given 2 files count as changed: the Kestrel MSA and the Orbit MSA; the Orbit MSA is then deleted from the folder. When Matt presses Sync. Then Kestrel's new version is read; Orbit's row stays on the version it was read from, with its answers, and shows No longer in the folder; read back: Matt reopens Orbit's card; its answers and History are as they were before Sync.

#### legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version · Sync reads a kept answer's citations again against the newest version
**When** Sync takes a newer version of a row's file, **the system shall** keep only that newest version with the row, and read every citation of each answer that keeps its old reasoning and citations (it read the same and was kept, or its new reading was rejected) again against it, so that each citation opens the newest version where its quote now is; a cited quote that is no longer in the newest version leaves the answer's value and state as they were, keeps the citation marked Not found in the latest version, and makes the answer count as Needs review again.
- Status: decided.
- Example legal-review-reading.update-changed-files.x.pylon-v2-rejected: Given the row Pylon MSA came from a watched folder; its Renewal date, 1 Mar 2027, is Verified and cites clause 14.2 on page 6 of v1; Pylon MSA v2 replaces v1 in the folder, and Grace presses Sync; v2 reads 1 Apr 2027, so the answer waits, and Grace rejects it. When Grace clicks citation [1] of the kept answer. Then the answer still reads 1 Mar 2027, Verified; Sync read the answer's citations again against v2: v1 is not kept, and citation [1] opens v2 where the quote of clause 14.2 now is, page 7, with the quote marked; read back: Grace reloads the table; the answer still reads 1 Mar 2027, Verified, with its two citations.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. Every column is read for those rows; no column changes.
  - Rule [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Sync reads the changed files again for every column, as a re-run, keeping verified answers (its words are above).
- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. Each changed row keeps its name, place, assignee and comments, and now reads the new version of its file.
  - Rule [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Sync reads the changed files again for every column, as a re-run, keeping verified answers (its words are above).
- **legal-review-reading.l.started-by** (legal-review-reading → n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records)): **keep**. The person's user is not touched; the reading keeps their id.
  - Rule [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Sync reads the changed files again for every column, as a re-run, keeping verified answers (its words are above).
- **legal-review-reading.l.table** (legal-review-reading → legal-review-table): **keep**. The table itself is not changed; only the rows of the changed files and their answers are.
  - Rule [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Sync reads the changed files again for every column, as a re-run, keeping verified answers (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update](../part-10-review-tables/legal-review-reading/update-changed-files.md) · A changed file removed from the folder before Sync (decided).
- **copy**: n/a, a reading is never copied; a duplicated table does not take over the folders' changes (legal-review-table.duplicate).
- **deleted-link**: [legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update](../part-10-review-tables/legal-review-reading/update-changed-files.md) · A changed file removed from the folder before Sync (decided).
- **empty-input**: n/a, with no changed file there is nothing for this page to read again; Sync is then not shown at all (legal-review-row.add-from-watched-folders.r.sync-with-nothing-new).
- **input-while-busy**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **lands-where**: n/a, the reading is filed on the table whose Sync was pressed; nobody picks another.
- **lost-answer**: n/a, the reading row and then the box show live for everyone on the table (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading); a second press finds no changed file left and does nothing.
- **numeric-range**: n/a, N files is at least 1, as this page reads only when a file counts as changed, and at most the table's 10,000 documents.
- **outside**: [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Sync reads the changed files again for every column, as a re-run, keeping verified answers (decided).
- **outside-must-not-hold**: [conv.review-reading.r.reads-only-that-file](../conventions/review-reading.md) · A cell is answered from its own row's file alone (decided).
- **outside-value**: n/a, it sends nothing out; it reads each new version from SharePoint or Google Drive through the company connection (dec.2026-11-12.one-company-connection), and the model gets what conv.review-reading.r.follows-column-prompt-answer-type-options says.
- **part-done**: [legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update](../part-10-review-tables/legal-review-reading/update-changed-files.md) · A changed file removed from the folder before Sync (decided).
- **read-cap**: n/a, it reads every changed file of the table's folders, each a row already in a table of at most 10,000 documents (feat.review-table-documents.scope.limits).
- **same-time**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **server-check**: [legal-review-reading.update-changed-files.r.only-who-may-change-documents](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Only the owner, Edit people and Legal Admins sync changed files (decided).
- **time**: n/a, Sync reads the versions in the folder when it is pressed; a version saved after that counts as changed again.
- **who-may**: [legal-review-reading.update-changed-files.r.only-who-may-change-documents](../part-10-review-tables/legal-review-reading/update-changed-files.md) · Only the owner, Edit people and Legal Admins sync changed files (decided).

## 8. Where the screen says something else

- screen.review-table.rerun-box-show-changed shows: Updated N files · N changed · N to choose. What really happens: how many changed files were read again, how many of their answers read differently, and how many of those are verified or edited by hand and wait for Accept or Reject (rule [legal-review-reading.update-changed-files.r.ends-with-the-updated-box](../part-10-review-tables/legal-review-reading/update-changed-files.md)).
- screen.review-table.sync shows: Sync, with Sync N new documents. What really happens: in the same press as the new files, takes the new version of each changed file and reads every column of those rows again; verified and edited answers that read differently wait for Accept or Reject (rule [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun](../part-10-review-tables/legal-review-reading/update-changed-files.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.add-from-watched-folders.r.sync-with-nothing-new](../part-10-review-tables/legal-review-row/add-from-watched-folders.md) · Sync with only changed files, or nothing new (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-reading.start.r.everyone-on-the-table-sees-a-reading](../part-10-review-tables/legal-review-reading/start.md) · Everyone with the table open sees the reading live (decided).
- [conv.review-reading.r.reads-only-that-file](../conventions/review-reading.md) · A cell is answered from its own row's file alone (decided).
- [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).

## 10. Open questions on the way

- [q.legal-review-reading-citations-into-a-replaced-version](../part-10-review-tables/legal-review-reading/update-changed-files.md) (one-way door, answered): Update takes a folder file's newer version as the row's file. An answer that keeps its old reasoning and citations (it read the same, or its new reading was rejected) cites the earlier version. What does such a citation open? If no answer: wait.
- [q.legal-review-reading-a-changed-file-is-gone-at-update](../part-10-review-tables/legal-review-reading/update-changed-files.md) (two-way door, answered): A file counted as changed is removed from its folder, or the folder can't be reached, before Update reads it. What does Update do with that row? If no answer: it keeps the row on the version it was last read from, with its answers, and reads the other changed files.
- [q.legal-review-reading-a-kept-citation-not-found-again](../part-10-review-tables/legal-review-reading/update-changed-files.md) (two-way door, answered): Update reads a kept answer's citations again against the newest version of its file. A cited quote is no longer in the newest version. What does the kept answer show? If no answer: the answer keeps its value and state, the citation is kept marked Not found in the latest version, and the answer counts as Needs review again.

See also: [the legal-review-reading page](../part-10-review-tables/legal-review-reading/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
