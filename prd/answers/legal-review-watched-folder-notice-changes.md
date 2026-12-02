---
id: book.answer-legal-review-watched-folder-notice-changes
kind: generated
title: What happens when someone does this: Notice new, changed and removed files in a watched folder
status: generated
---

# What happens when: Notice new, changed and removed files in a watched folder

Action `legal-review-watched-folder.notice-changes`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-watched-folder/notice-changes.md](../part-10-review-tables/legal-review-watched-folder/notice-changes.md).

## In short

- **Who may:** Folder watcher (`actor.folder-watcher`).
- **Started from:** Folder watcher (outside); the action Restore an archived review table.
- **Where the code starts it:** `actor.folder-watcher`.
- **Its own rules:** 8 (7 decided, 1 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-row.l.watched-folder → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The folder watcher (actor.folder-watcher) reports what changes in the SharePoint, Google Drive, OneDrive and Dropbox folders
of Active tables (legal-review-watched-folder.r.while-table-active-sharepoint-google-drive). A new PDF, DOC or DOCX file
counts towards "N new"; a file of another type never counts (legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type). A new version of a file already in the table counts towards "M changed". A file
no longer in the folder keeps its row, which reads "No longer in the folder", with its answers kept. Nothing enters or changes the table by
itself: the counts wait for Sync on the table's toolbar, whose one press runs legal-review-row.add-from-watched-folders and
legal-review-reading.update-changed-files (dec.2026-12-02.sync-replaces-the-watched-folder-bar). The list keeps the "N new"
mark beside the table's name, and no changed mark (legal-review-table.r.the-changed-mark-on-the-list). On Restore, files that arrived while the table was archived
count as new. How the changes are noticed is q.legal-review-watched-folder-how-noticed. Nothing of it is
built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-watched-folder/notice-changes.md](../part-10-review-tables/legal-review-watched-folder/notice-changes.md))

## 2. Rules it follows

#### legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new · A new file counts towards N new
**When** a PDF, DOC or DOCX file that is not a row of the table arrives in a watched folder, **the system shall** add it to the folder's new files (legal-review-watched-folder.f.new-files), so it counts towards "N new" on the list and Sync N new documents on the toolbar, and make no row of it until someone presses Sync.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.three-new-files: Given "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows. When 3 new PDFs land in the folder. Then the table still has 12 rows; read back: Grace (Edit) reloads Review Tables; the row shows "3 new"; she opens the table and Sync reads Sync 3 new documents.

#### legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type · A new file that is not a PDF, DOC or DOCX
**When** a file that is not a PDF, DOC or DOCX arrives in a watched folder, **the system shall** leave it out of the folder's new files (legal-review-watched-folder.f.new-files), so it does not count towards "N new" and Sync never makes a row of it.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.a-png-lands-in-the-folder: Given "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows. When 3 new PDFs and 1 new .png land in the folder. Then the row shows "3 new", and Sync makes 3 rows; the .png is not counted; read back: Grace reloads Review Tables and the row shows "3 new".

#### legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed · A new version of a file in the table counts towards M changed
**When** a new version of a file that is already a row arrives in a watched folder, **the system shall** add it to the folder's changed files (legal-review-watched-folder.f.changed-files), so it counts towards "M changed", and leave the row and its answers as they are until someone presses Sync.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.one-changed-file: Given the row "Brightline MSA.pdf" came from Renewals 2027; its answers are verified. When a new version of Brightline MSA.pdf is saved in the folder. Then the row and its verified answers do not change; read back: Grace reloads the table; the changed file waits to be read again on Sync.

#### legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row · A removed file keeps its row and answers, marked No longer in the folder
**When** a file that is a row is no longer in its watched folder, **the system shall** keep the row and all its answers, and mark it No longer in the folder (legal-review-row.f.no-longer-in-the-folder), which shows under its name; it takes it out of the new and changed counts.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.a-file-removed: Given the row "Kestrel SOW.pdf" came from Renewals 2027 and has 3 answers. When Kestrel SOW.pdf is deleted from the folder. Then the row stays with its 3 answers; read back: Grace reloads the table; the row's name shows "No longer in the folder" under it.

#### legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again · A removed file put back is its row again
**When** a file whose row reads No longer in the folder is put back in its watched folder, **the system shall** take the mark away so the row is the file's row again, and count the file towards "M changed" when it comes back as a newer version.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.beta-nda-put-back: Given Beta NDA.pdf was taken out of Renewals 2027; its row reads No longer in the folder. When someone puts a newer version of Beta NDA.pdf back in Renewals 2027. Then the row no longer reads No longer in the folder; the file counts towards "1 changed", not "1 new"; read back: Grace reloads the table; the row shows no mark, and the Kestrel row waits to be read again on Sync.

#### legal-review-watched-folder.notice-changes.r.only-while-watching · Only a watched folder is noticed, and only by the watcher
**While** a folder is Paused (its table is Archived), **the system shall** notice nothing in it; on Restore it shall count every file that arrived meanwhile as new (legal-review-watched-folder.r.archived-tables-stop-watching), and no person or other caller may change the counts.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.files-while-archived: Given "Supplier renewals" is Archived, so Renewals 2027 is Paused. When 2 new PDFs land in the folder, and a week later Matt restores the table. Then while archived, no mark shows and nothing is counted; read back: after the restore, Matt reloads the list; the row shows "2 new".
- Example legal-review-watched-folder.notice-changes.x.three-new-files: Given "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows. When 3 new PDFs land in the folder. Then the table still has 12 rows; read back: Grace (Edit) reloads Review Tables; the row shows "3 new"; she opens the table and Sync reads Sync 3 new documents.

#### legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore · Changed and removed files on Restore
**When** a table is restored and, while it was Archived, a row's file got a new version in a watched folder or was removed from it, **the system shall** check each folder once on Restore and count a changed file towards M changed (legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed) and mark a removed one No longer in the folder (legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row), as while watching.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.changed-and-removed-while-archived: Given "NDA review" watches a SharePoint folder and is Archived; while it is archived, Acme NDA.pdf, a row, gets a new version in the folder, and Beta NDA.pdf, another row, is removed from it. When Matt restores the table. Then the table is Active and the folder is watched again; one file counts as changed and waits for Sync, and Beta NDA.pdf's name shows No longer in the folder; read back: Matt reloads Review Tables; "NDA review" is on the list as Active, and both rows are still in it with their answers.

#### legal-review-watched-folder.notice-changes.r.how-changes-are-noticed · How the changes reach the app
**When** SharePoint, Google Drive, OneDrive or Dropbox reports a change in a watched folder through the company connection, **the system shall** take it as the change notice, and a daily check of each watched folder shall catch any change a notice missed.
- Status: unknown; open: q.legal-review-watched-folder-how-noticed.
- Example legal-review-watched-folder.notice-changes.x.a-missed-notice: Given Google Drive's notice for a new file in Renewals 2027 never reaches the app. When the daily check of the folder runs. Then the file is counted towards "1 new"; read back: Grace reloads the list the next morning; the row shows "1 new".

## 3. What happens to linked things

### Links this action changes

- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **keep**. A row whose file left the folder keeps its link to the folder and its answers, marked No longer in the folder.
  - Rule [legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · A removed file keeps its row and answers, marked No longer in the folder (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-review-watched-folder.history.none](../part-10-review-tables/legal-review-watched-folder/00-about.md): none: noticing a change writes no history, audit, activity or log row; the request names no History for a folder. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **call-fails**: [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Open question: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
- **copy**: [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (decided).
- **deleted-link**: [legal-review-watched-folder.r.a-gone-folder-changes-nothing](../part-10-review-tables/legal-review-watched-folder/00-about.md) · A folder that is gone changes nothing already in the table (decided).
- **empty-input**: [legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · A new file that is not a PDF, DOC or DOCX (decided).
- **file-back**: [legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · A removed file put back is its row again (decided).
- **outside**: n/a, it only reads SharePoint or Google Drive through the company connection and changes nothing there; it sends nobody a notice.
- **part-done**: [legal-review-watched-folder.notice-changes.r.how-changes-are-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · How the changes reach the app (unknown; open: q.legal-review-watched-folder-how-noticed).
- **read-cap**: n/a, it reads only the rows of the one table that came from this folder, at most 10,000 (legal-review-table.r.at-most-10000-documents), to tell a new file from a changed one.
- **same-time**: [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Open question: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
- **server-check**: [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Open question: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
- **time**: [legal-review-watched-folder.notice-changes.x.files-while-archived](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Given "Supplier renewals" is Archived, so Renewals 2027 is Paused. When 2 new PDFs land in the folder, and a week later Matt restores the table. Then while archived, no mark shows and nothing is counted; read back: after the restore, Matt reloads the list; the row shows "2 new".
- **who-may**: [legal-review-watched-folder.notice-changes.r.only-while-watching](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · Only a watched folder is noticed, and only by the watcher (decided).

## 8. Where the screen says something else

- screen.review-tables-list.row-mark-new shows: N new. What really happens: N counts the files in the table's watched folders that are not rows yet, shown to the owner, Edit and Legal Admins only; pressing it opens the table, whose Sync (screen.review-table.sync) adds them (rule [legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new](../part-10-review-tables/legal-review-watched-folder/notice-changes.md)).
- screen.review-table.sync shows: Sync N changed documents, when only changed files wait; M changed is part of what Sync reads otherwise. What really happens: M counts the rows whose file has a newer version in its folder; the answers have not changed yet; Sync reads them again; the list shows no changed mark (legal-review-table.r.the-changed-mark-on-the-list) (rule [legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (decided).
- [legal-review-watched-folder.r.a-gone-folder-changes-nothing](../part-10-review-tables/legal-review-watched-folder/00-about.md) · A folder that is gone changes nothing already in the table (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) (one-way door, open): How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one? If no answer: wait.
- [q.legal-review-watched-folder-a-new-file-of-another-type](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) (two-way door, answered): A new file that is not a PDF, DOC or DOCX (an image, a spreadsheet) lands in a watched folder. Does it count towards "N new"? If no answer: no: only PDF, DOC and DOCX count, as only they become rows.
- [q.legal-review-watched-folder-changes-while-paused](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) (two-way door, answered): While a table is archived its folders are not watched. On Restore the request says only that files that arrived meanwhile show as new. What about a row's file that got a new version, or was removed from the folder, in that time? If no answer: on Restore each folder is checked once, and changed and removed files are counted and marked as while watching.

See also: [the legal-review-watched-folder page](../part-10-review-tables/legal-review-watched-folder/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
