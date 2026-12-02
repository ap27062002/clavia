---
id: feat.review-table-documents
kind: feature
title: Add documents and watched folders
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.sharepoint-picker, actor.google-drive-picker, actor.onedrive-picker, actor.dropbox-picker, actor.folder-watcher, actor.ocr]
load: [q.feat-review-table-documents-load-and-cost]
cost: [q.feat-review-table-documents-load-and-cost]
---

# Add documents and watched folders

## 1. Job
When the contracts I need are on my computer, in the Repository or in a SharePoint, Google Drive, OneDrive or Dropbox folder, I want to add them as rows and have every column read for them, and be told when a folder I used gets new or changed files and bring them in with one Sync, so the table keeps up with the documents without my checking the folder by hand.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-documents.scope.add-files-menu | in | Add files, for the owner, Edit and Legal Admin, opens a menu of seven: Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox; each of the last four opens its own picker (dec.2026-12-02.add-files-has-seven-ways); the Create page keeps its own + menu, and the chat can add documents too | documents come from seven ways in | pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." |
| feat.review-table-documents.scope.pickers | in | the computer's own chooser (several files, PDF, DOC and DOCX, or dragged onto the table), and, for Upload folder, its own folder chooser; Add from Repository with its Type, Counterparty, Status and Created at filters, search, sorting, a header tick for every match, Add N rows, listing only what the person may open; SharePoint, Google Drive, OneDrive and Dropbox each in its own native picker through the company connection, a folder as well as files; with no connection the item shows off, reading Connect SharePoint in Settings (or Google Drive), and its hover says the platform team connects it until Settings can (dec.2026-11-30.an-unconnected-folder-source-shows-off) | each source is picked the way its owner shows it | pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." · pm:request-2026-11-30-review-tables.md "The Repository picker lists only what the person may open there." · pm:request-2026-11-30-review-tables.md "Show off, platform connects (Recommended)" |
| feat.review-table-documents.scope.after-picking | in | the documents become rows at the end, every existing column is read for the new rows only, the answers already there are not touched, and new rows start Not yet verified; files from the computer, SharePoint or Google Drive stay in the table only and never go into the Repository (dec.2026-11-30.files-added-to-a-table-stay-in-the-table) | adding a document never disturbs the answers already reviewed | pm:request-2026-11-30-review-tables.md "Answers already in the table are not touched." · pm:request-2026-11-30-review-tables.md "they never go into the Repository." |
| feat.review-table-documents.scope.file-types-and-scans | in | PDF, DOC and DOCX only, anything else refused before upload; a scanned PDF is read with text recognition; a file that still gives no text becomes an Unreadable row (dec.2026-11-30.only-pdf-doc-and-docx-become-rows) | Clavia reads contracts, not images or notes | pm:request-2026-11-30-review-tables.md "PDF, DOC and DOCX only. Anything else is refused before upload" · pm:request-2026-11-30-review-tables.md "A scanned PDF is read with text recognition." |
| feat.review-table-documents.scope.watched-folders | in | while a table is Active, each SharePoint, Google Drive, OneDrive or Dropbox folder it took documents from is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched): new files count as N new, changed files as M changed (on Sync only; the list shows N new only), a removed file's row stays marked No longer in the folder; the list shows the N new mark beside the table's name, and the toolbar shows Sync to the owner, Edit and Legal Admins; nothing enters or changes by itself; archived tables stop watching, and Restore starts again | the table keeps up with the folder, and a person decides when | pm:request-2026-11-30-review-tables.md "Nothing is added or changed by itself." · pm:request-2026-11-30-review-tables.md "the table **remembers the folder** and keeps watching it while the table is Active" |
| feat.review-table-documents.scope.sync | in | a toolbar Sync control (Sync N new documents) adds the new files from the folders the table uses and reads the changed ones again, in one press, keeping verified answers; it replaces the watched-folder bar (N new / N changed, Add and read them, Update), which goes (dec.2026-12-02.sync-replaces-the-watched-folder-bar) | one control keeps the table up with its folders | pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." · pm:request-2026-12-02-review-tables-new-design.md "bar goes." |
| feat.review-table-documents.scope.same-file-twice | in | a file added again is its own row, with no check and no message | one row per file, always | pm:request-2026-11-30-review-tables.md "A file is simply added again as its own row. There is no check and no message." |
| feat.review-table-documents.scope.unreadable | in | an unreadable file's cells all read Unreadable; under its name, for who may, the line with Upload a better copy, which reads the new file for every column; an unreadable row is never dropped silently and can be removed like any row | a file Clavia cannot read is said, never hidden | pm:request-2026-11-30-review-tables.md "An unreadable row is never dropped silently." |
| feat.review-table-documents.scope.remove-rows | in | Remove from table, from the row ⋯ or the selection bar, for the owner, Edit and Legal Admin, acts at once with no dialog; the rows and their answers leave the table, the documents stay where they came from, and Undo, for 10 seconds, brings them back (dec.2026-12-02.rows-and-columns-go-at-once-with-undo) | a wrong document can be taken out, and a slip taken back | pm:request-2026-12-02-review-tables-new-design.md "Remove from table (one row or the ticked rows) and Delete column happen at once, with an Undo message that stays 10 seconds. They no longer ask first." · pm:request-2026-11-30-review-tables.md "and its N answers leave this table. The document stays where it came from." |
| feat.review-table-documents.scope.limits | in | a table holds up to 10,000 documents; an add that would go over is refused with the limit's words, and the Repository picker's Add N rows is off then | a table has a size a person can still review | pm:request-2026-11-30-review-tables.md "That would take the table over 10,000 documents." |
| feat.review-table-documents.scope.watched-folder-list | out | a list of watched folders, and Stop watching | the request's own no: a folder is watched until the table is archived or deleted (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "There is no list of watched folders and no Stop watching." |
| feat.review-table-documents.scope.repository-folders-watched | out | Repository folders watched like SharePoint and Google Drive folders | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "watched like SharePoint and Google Drive folders." |
| feat.review-table-documents.scope.intake-documents-and-more-sources | out | Intake request documents (drafts) as a source, and more sources: iManage, Box (OneDrive and Dropbox are in since dec.2026-12-02.add-files-has-seven-ways) | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "more sources (OneDrive, iManage, Dropbox, Box)." |
| feat.review-table-documents.scope.table-activity | out | activity at table level: who added each row and when, and the table's other changes | later: the PM's answer; until then who added a row is not recorded, and a row added through the chat stays visible in the chat (dec.2026-11-30.who-added-a-row-is-not-recorded) | pm:request-2026-11-30-review-tables.md "In future we an have the activity at table level as well (for now if it added through chat, it remains in the chat, if added manually then we dont have it recorded)" |
| feat.review-table-documents.scope.grouping-amendments | out | grouping an agreement with its amendments into one row, read together | later: section 31 of the request, Planned for later; until then one row per file (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "into one row, read together." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-documents.step.open-add-files | open Add files | screen.review-table.add-files | n/a: it opens the Add files menu |
| feat.review-table-documents.step.upload | upload files from the computer | screen.review-add-files-menu.upload-files | legal-review-row.add-from-the-computer |
| feat.review-table-documents.step.drop | drag files onto the table | screen.review-table.drop-files | legal-review-row.add-from-the-computer |
| feat.review-table-documents.step.from-the-repository | tick documents in Add from Repository and add them | screen.review-repository-picker.add | legal-review-row.add-from-the-repository |
| feat.review-table-documents.step.from-google-drive | pick a Google Drive folder | screen.review-add-files-menu.google-drive | legal-review-row.add-from-a-folder-service |
| feat.review-table-documents.step.from-sharepoint | pick SharePoint files | screen.review-add-files-menu.sharepoint | legal-review-row.add-from-a-folder-service |
| feat.review-table-documents.step.upload-folder | upload a folder from the computer | screen.review-add-files-menu.upload-folder | legal-review-row.add-from-the-computer |
| feat.review-table-documents.step.from-onedrive | pick OneDrive files or a folder | screen.review-add-files-menu.onedrive | legal-review-row.add-from-a-folder-service |
| feat.review-table-documents.step.from-dropbox | pick Dropbox files or a folder | screen.review-add-files-menu.dropbox | legal-review-row.add-from-a-folder-service |
| feat.review-table-documents.step.add-new-files | press Sync on the toolbar: the new files are added and read | screen.review-table.sync | legal-review-row.add-from-watched-folders |
| feat.review-table-documents.step.update-changed-files | the same Sync press reads the changed files again | screen.review-table.sync | legal-review-reading.update-changed-files |
| feat.review-table-documents.step.better-copy | upload a better copy of an unreadable file | screen.review-better-copy-dialog.choose-file | legal-review-row.upload-a-better-copy |
| feat.review-table-documents.step.remove | remove a row from its ⋯, at once, with Undo | screen.review-table.row-remove | legal-review-row.remove |
| feat.review-table-documents.step.remove-ticked | remove the ticked rows from the selection bar, at once, with Undo | screen.review-selection-bar.remove | legal-review-row.remove |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-documents.work.folder-changes | SharePoint, Google Drive, OneDrive and Dropbox tell the app of new, changed and removed files in a watched folder | actor.folder-watcher | legal-review-watched-folder.notice-changes |
| feat.review-table-documents.work.read-new-rows | every column is read for the new rows | actor.clavia | legal-review-answer.read |

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-documents-limit | an add over it is refused |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-documents-load-and-cost
blocks: [feat.review-table-documents]
ask: How many documents are added at once and a day, how many folders are watched, and what may adding one document cost before it is read? An add stores the file or links the Repository document; a watched folder is a change notice from SharePoint or Google Drive; text recognition of a scan is a call to an outside program. Reading the columns is the reading feature's cost. The request gives no number.
options: [500 documents in one add, 5000 documents a day, 200 folders watched, an added document under 0.5 cent and a scan's text recognition under 2 cents; 10,000 documents in one add, 50,000 documents a day, 2000 folders watched, an added document under 1 cent and a scan's text recognition under 5 cents]
recommended: 500 documents in one add, 5000 documents a day, 200 folders watched, an added document under 0.5 cent and a scan's text recognition under 2 cents
default_if_no_answer: 500 documents in one add, 5000 documents a day, 200 folders watched, an added document under 0.5 cent and a scan's text recognition under 2 cents
door: two-way
level: main
who: [engineering]
status: open
```
