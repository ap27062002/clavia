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
- **Its own rules:** 7 (4 decided, 3 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-row.l.watched-folder → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The folder watcher (actor.folder-watcher) reports what changes in the SharePoint and Google Drive folders
of Active tables (legal-review-watched-folder.r.while-table-active-sharepoint-google-drive). A new PDF, DOC or DOCX file
counts towards "N new" (another type is open). A new version of a file already in the table counts towards "M changed". A file
no longer in the folder keeps its row, which reads "No longer in the folder", with its answers kept. Nothing enters or changes the table by
itself: the counts wait for Add and read them (legal-review-row.add-from-watched-folders) and Update
(legal-review-reading.update-changed-files). On Restore, files that arrived while the table was archived
count as new. How the changes are noticed is q.legal-review-watched-folder-how-noticed. Nothing of it is
built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-watched-folder/notice-changes.md](../part-10-review-tables/legal-review-watched-folder/notice-changes.md))

## 2. Rules it follows

#### legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new · A new file counts towards N new
**When** a PDF, DOC or DOCX file that is not a row of the table arrives in a watched folder, **the system shall** add it to the folder's new files (legal-review-watched-folder.f.new-files), so it counts towards "N new" on the list and the bar, and make no row of it until someone presses Add and read them.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.three-new-files: Given "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows. When 3 new PDFs land in the folder. Then the table still has 12 rows; read back: Grace (Edit) reloads Review Tables; the row shows "3 new"; she opens the table and the bar reads "3 new files in the folders this table uses." with Add and read them.

#### legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type · A new file that is not a PDF, DOC or DOCX
**When** a file that is not a PDF, DOC or DOCX arrives in a watched folder, **the system shall** leave it out of the folder's new files (legal-review-watched-folder.f.new-files), so it does not count towards "N new" and Add and read them never makes a row of it.
- Status: unknown; open: q.legal-review-watched-folder-a-new-file-of-another-type.
- Example legal-review-watched-folder.notice-changes.x.a-png-lands-in-the-folder: Given "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows. When 3 new PDFs and 1 new .png land in the folder. Then waits on q.legal-review-watched-folder-a-new-file-of-another-type; with the recommended answer the row shows "3 new" and Add and read them makes 3 rows; read back: with the recommended answer, Grace reloads Review Tables and the row shows "3 new".

#### legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed · A new version of a file in the table counts towards M changed
**When** a new version of a file that is already a row arrives in a watched folder, **the system shall** add it to the folder's changed files (legal-review-watched-folder.f.changed-files), so it counts towards "M changed", and leave the row and its answers as they are until someone presses Update.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.one-changed-file: Given the row "Brightline MSA.pdf" came from Renewals 2027; its answers are verified. When a new version of Brightline MSA.pdf is saved in the folder. Then the row and its verified answers do not change; read back: Grace reloads the table; the bar reads "1 file has changed." with Update.

#### legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row · A removed file keeps its row and answers, marked No longer in the folder
**When** a file that is a row is no longer in its watched folder, **the system shall** keep the row and all its answers, and mark it No longer in the folder (legal-review-row.f.no-longer-in-the-folder), which shows under its name; it takes it out of the new and changed counts.
- Status: decided; open: q.legal-review-row-a-removed-file-comes-back.
- Example legal-review-watched-folder.notice-changes.x.a-file-removed: Given the row "Kestrel SOW.pdf" came from Renewals 2027 and has 3 answers. When Kestrel SOW.pdf is deleted from the folder. Then the row stays with its 3 answers; read back: Grace reloads the table; the row's name shows "No longer in the folder" under it.

#### legal-review-watched-folder.notice-changes.r.only-while-watching · Only a watched folder is noticed, and only by the watcher
**While** a folder is Paused (its table is Archived), **the system shall** notice nothing in it; on Restore it shall count every file that arrived meanwhile as new (legal-review-watched-folder.r.archived-tables-stop-watching), and no person or other caller may change the counts.
- Status: decided.
- Example legal-review-watched-folder.notice-changes.x.files-while-archived: Given "Supplier renewals" is Archived, so Renewals 2027 is Paused. When 2 new PDFs land in the folder, and a week later Matt restores the table. Then while archived, no mark shows and nothing is counted; read back: after the restore, Matt reloads the list; the row shows "2 new".
- Example legal-review-watched-folder.notice-changes.x.three-new-files: Given "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows. When 3 new PDFs land in the folder. Then the table still has 12 rows; read back: Grace (Edit) reloads Review Tables; the row shows "3 new"; she opens the table and the bar reads "3 new files in the folders this table uses." with Add and read them.

#### legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore · Changed and removed files on Restore
**When** a table is restored and, while it was Archived, a row's file got a new version in a watched folder or was removed from it, **the system shall** check each folder once on Restore and count a changed file towards M changed (legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed) and mark a removed one No longer in the folder (legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row), as while watching.
- Status: unknown; open: q.legal-review-watched-folder-changes-while-paused.
- Example legal-review-watched-folder.notice-changes.x.changed-and-removed-while-archived: Given "NDA review" watches a SharePoint folder and is Archived; while it is archived, Acme NDA.pdf, a row, gets a new version in the folder, and Beta NDA.pdf, another row, is removed from it. When Matt restores the table. Then the table is Active and the folder is watched again; what the bar and the two rows show waits on q.legal-review-watched-folder-changes-while-paused; with the recommended answer, the bar reads "1 file has changed." with Update, and Beta NDA.pdf's name shows No longer in the folder; read back: Matt reloads Review Tables; "NDA review" is on the list as Active, and both rows are still in it with their answers.

#### legal-review-watched-folder.notice-changes.r.how-changes-are-noticed · How the changes reach the app
**When** SharePoint or Google Drive reports a change in a watched folder through the company connection, **the system shall** take it as the change notice, and a daily check of each watched folder shall catch any change a notice missed.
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
- **copy**: [q.legal-review-watched-folder-on-duplicate](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: A table that watches folders is duplicated. Does the copy watch the same folders?
- **deleted-link**: [q.legal-review-watched-folder-the-folder-is-gone](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do?
- **empty-input**: [q.legal-review-watched-folder-a-new-file-of-another-type](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Open question: A new file that is not a PDF, DOC or DOCX (an image, a spreadsheet) lands in a watched folder. Does it count towards "N new"?
- **file-back**: [q.legal-review-row-a-removed-file-comes-back](../part-10-review-tables/legal-review-row/00-about.md). Open question: A watched file was removed from its folder (its row reads No longer in the folder) and is then put back. What happens?
- **outside**: n/a, it only reads SharePoint or Google Drive through the company connection and changes nothing there; it sends nobody a notice.
- **part-done**: [legal-review-watched-folder.notice-changes.r.how-changes-are-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · How the changes reach the app (unknown; open: q.legal-review-watched-folder-how-noticed).
- **read-cap**: n/a, it reads only the rows of the one table that came from this folder, at most 10,000 (legal-review-table.r.at-most-10000-documents), to tell a new file from a changed one.
- **same-time**: [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Open question: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
- **server-check**: [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Open question: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
- **time**: [legal-review-watched-folder.notice-changes.x.files-while-archived](../part-10-review-tables/legal-review-watched-folder/notice-changes.md). Given "Supplier renewals" is Archived, so Renewals 2027 is Paused. When 2 new PDFs land in the folder, and a week later Matt restores the table. Then while archived, no mark shows and nothing is counted; read back: after the restore, Matt reloads the list; the row shows "2 new".
- **who-may**: [legal-review-watched-folder.notice-changes.r.only-while-watching](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) · Only a watched folder is noticed, and only by the watcher (decided).

## 8. Where the screen says something else

- screen.review-tables-list.row-mark-new shows: N new. What really happens: N counts the files in the table's watched folders that are not rows yet, shown to the owner, Edit and Legal Admins only; pressing it opens the table at the folder bar, whose Add and read them (screen.review-table.watched-bar-add) adds them (rule [legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new](../part-10-review-tables/legal-review-watched-folder/notice-changes.md)).
- screen.review-tables-list.row-mark-changed shows: M changed. What really happens: M counts the rows whose file has a newer version in its folder; the answers have not changed yet; Update on the bar (screen.review-table.watched-bar-update) reads them again (rule [legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-watched-folder-how-noticed](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) (one-way door, open): How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one? If no answer: wait.
- [q.legal-review-row-a-removed-file-comes-back](../part-10-review-tables/legal-review-row/00-about.md) (two-way door, open): A watched file was removed from its folder (its row reads No longer in the folder) and is then put back. What happens? If no answer: the mark goes and the row is the file's row again; a new version counts towards M changed.
- [q.legal-review-watched-folder-a-new-file-of-another-type](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) (two-way door, open): A new file that is not a PDF, DOC or DOCX (an image, a spreadsheet) lands in a watched folder. Does it count towards "N new"? If no answer: no: only PDF, DOC and DOCX count, as only they become rows.
- [q.legal-review-watched-folder-changes-while-paused](../part-10-review-tables/legal-review-watched-folder/notice-changes.md) (two-way door, open): While a table is archived its folders are not watched. On Restore the request says only that files that arrived meanwhile show as new. What about a row's file that got a new version, or was removed from the folder, in that time? If no answer: on Restore each folder is checked once, and changed and removed files are counted and marked as while watching.
- [q.legal-review-watched-folder-on-duplicate](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): A table that watches folders is duplicated. Does the copy watch the same folders? If no answer: yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero.
- [q.legal-review-watched-folder-the-folder-is-gone](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do? If no answer: nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted.

See also: [the legal-review-watched-folder page](../part-10-review-tables/legal-review-watched-folder/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
