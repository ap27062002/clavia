---
id: legal-review-row
kind: thing
title: Review table row (a document)
part: part-10-review-tables
features: [feat.review-table-documents, feat.review-table-screen, feat.review-table-assign]
stored_as: planned, legal_review_row, one row per document in a table (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Review table row (a document)

## 1. What it is
One document in a review table: one file, one row (legal-review-row.r.row-per-file-file-never-split).
A row shows the document's name and its file kind, and every column of the table holds one answer for
it (legal-review-answer.f.row). It comes from an upload of files or a folder from the computer, from the Repository, or from a
SharePoint, Google Drive, OneDrive or Dropbox pick (dec.2026-12-02.add-files-has-seven-ways), which may be a folder the table then watches
(legal-review-watched-folder). The same file added twice makes two rows
(legal-review-row.r.same-file-can-added-twice-makes).

A row may be assigned to one person to review (legal-review-row.f.assignee); a Review person works on
their own rows only (legal-review-row.r.a-review-person-works-only-on-their-rows). A file Clavia cannot
read stays as a row marked Unreadable, never dropped (legal-review-row.r.an-unreadable-row-is-never-dropped).
**Nothing of it is built**: every rule is `decided` from the request or `unknown` with a question,
and every action page is `ours: no-code-yet`. An uploaded file, or one taken from a folder service, is the table's own copy in the app's file storage, erased with the row or the table; a Repository row links its Repository document and reads it where it is (dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-row.f.table | table | planned `tableId` | id | yes | no | legal-review-row.l.table | the table the row is in. Written once by the action that adds the row (legal-review-row.add-as-rows, .add-from-a-folder-service, .add-from-watched-folders, .add-from-chat) and never changed: a row never moves to another table | pm:request-2026-11-30-review-tables.md "The documents become rows at the end of the table." |
| legal-review-row.f.name | Document | planned `name` | text | yes | no | n/a: words, not an id | the document's name, shown in the Name column (in full on hover), on the document view and as the Document column of an export. Set when the row is added, from the file's name or the Repository document's name; no action renames a row, so it is fixed after the add (legal-review-row.r.row-shows-document-name-file-kind). Searched by the filter field Document | pm:request-2026-11-30-review-tables.md "A row shows the document's name and its file kind (PDF, DOC, DOCX)." |
| legal-review-row.f.file | file | planned `file` | text | unless legal-review-row.f.source = repository | no | n/a: a file in the app's own file storage, not a record of this app (dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy) | the file Clavia reads for the row: for an upload, SharePoint, Google Drive, OneDrive or Dropbox, the table's own copy, never put in the Repository; for a Repository row, the Repository document's own file is read where it is. Written when the row is added; replaced by legal-review-row.upload-a-better-copy and, for a changed file in a watched folder, by legal-review-reading.update-changed-files | pm:request-2026-11-30-review-tables.md "Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository." · pm:answers.md "outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is" |
| legal-review-row.f.file-kind | file kind | planned `fileKind` | choice: pdf, doc, docx | yes | no | n/a: a choice, not an id | the file's kind, shown as its icon in the Name column (PDF or Word). Only these three become rows (dec.2026-11-30.only-pdf-doc-and-docx-become-rows). Set when the row is added; changed by legal-review-row.upload-a-better-copy when the better copy is another kind | pm:request-2026-11-30-review-tables.md "PDF, DOC and DOCX only." · pm:request-2026-11-30-review-tables.md "the file's icon (PDF or Word)" |
| legal-review-row.f.source | source | planned `source` | choice: upload (none), repository, sharepoint (none), google-drive (none), onedrive (none), dropbox (none) | yes | no | n/a: a choice, not an id | where the document came from, one value of kinds-legal-review-source.md; Upload files and Upload folder are both upload. Set once when the row is added and never changed. It picks where the content is: upload holds legal-review-row.f.file; repository holds legal-review-row.f.repository-document; for sharepoint, google-drive, onedrive and dropbox, legal-review-row.f.file holds the table's own copy, with legal-review-row.f.folder-item and legal-review-row.f.file-version naming the provider's file (dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy). Since dec.2026-12-02.the-source-column-is-back the list's Source column is made from it (every way the table's documents came in, in the order first used); it is still not shown in the document view or in exports | pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." · pm:request-2026-11-30-review-tables.md "N2 Sources: Upload, Repository (Vault), SharePoint, Google Drive. No source shown on the list, in the document view or in exports." |
| legal-review-row.f.repository-document | Repository document | planned `repositoryDocumentId` | id | when legal-review-row.f.source = repository | no | legal-review-row.l.repository-document | the Repository document the row reads, for a row added from the Repository picker or by a search. Written once when the row is added; the row holds only this link and the document is read where it is (dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy), and only Legal people use the Repository (legal-repository-document.r.only-legal-roles-use-the-repository) | pm:request-2026-11-30-review-tables.md "Tick the documents to add. Each one becomes a row, read for every column." |
| legal-review-row.f.watched-folder | watched folder | planned `watchedFolderId` | id | no | no | legal-review-row.l.watched-folder | the watched folder the row's file came from, for a row added from a picked SharePoint, Google Drive, OneDrive or Dropbox folder (legal-review-row.add-from-a-folder-service) or from its new files on Sync (legal-review-row.add-from-watched-folders). Written once. Read by legal-review-watched-folder.notice-changes to tell a changed or removed file of this row | pm:request-2026-11-30-review-tables.md "picking a folder adds every PDF, DOC and DOCX in it and **watches** it (13.5)." |
| legal-review-row.f.folder-item | file in the folder | planned `folderItemId` | text | no | no | n/a: the provider's own id of the file in SharePoint, Google Drive, OneDrive or Dropbox, not a record of this app | which file in the provider the row is, so a new version of it, or its removal, is told apart from a new file. Written once when the row is added from SharePoint, Google Drive, OneDrive or Dropbox | pm:request-2026-11-30-review-tables.md "**Changed file** (a new version of a file already in the table): counts towards" |
| legal-review-row.f.file-version | file version read | planned `fileVersion` | text | no | no | n/a: the provider's version mark, not an id of a record | the version of a SharePoint, Google Drive, OneDrive or Dropbox file the row was last read from. Written when the row is added and by legal-review-reading.update-changed-files; read by legal-review-watched-folder.notice-changes, which counts the file towards "M changed" while the folder holds a newer version | pm:request-2026-11-30-review-tables.md "**Update** reads the changed files again for every column, as a re-run (15.6)" |
| legal-review-row.f.no-longer-in-the-folder | No longer in the folder | planned `noLongerInFolder` | bool | no | no | n/a: a yes or no, not an id | true when the row's file has been removed from its watched folder: the row stays with its answers and its name shows "No longer in the folder" (legal-review-row.r.under-name-applies-no-longer-folder). Written by legal-review-watched-folder.notice-changes. When the file is put back in the folder the mark goes and the row is the file's row again (legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again); a gone folder sets it on each of its rows (legal-review-watched-folder.r.a-gone-folder-changes-nothing) | pm:request-2026-11-30-review-tables.md "**Removed file** (no longer in the folder): its row stays, and its name shows" |
| legal-review-row.f.unreadable | Unreadable | planned `unreadable` | bool | no | no | n/a: a yes or no, not an id | true when no text could be read from the file, even with text recognition: every cell of the row reads Unreadable and is not reviewed (legal-review-row.r.an-unreadable-row-says-so-under-its-name). Set by the reading of the row (legal-review-answer.read); cleared by legal-review-row.upload-a-better-copy once the better copy is read | pm:request-2026-11-30-review-tables.md "A file that still gives no text becomes a row marked **Unreadable** (13.7)." |
| legal-review-row.f.assignee | Assigned to | planned `assigneeId` | id | no | yes | legal-review-row.l.assignee | the one person the row is assigned to for review, anyone on the table but View. Written by legal-review-row.assign and legal-review-row.assign-from-chat, cleared by legal-review-row.unassign (started by legal-review-table.share when a Review person is removed). Shown as the assignee's face on the row. Decides a Review person's own rows (legal-review-row.c.is-assigned-to-them, legal-review-row.r.a-review-person-works-only-on-their-rows). Not copied by a duplicate. Marked personal: it names a person | pm:request-2026-11-30-review-tables.md "**A row has one assignee at a time.**" · pm:request-2026-11-30-review-tables.md "On the right: the assignee's face" |
| legal-review-row.f.position | place | planned `position` | number | yes | no | n/a: a number, not an id | the row's place in the table's own order, which the grid, a preview's first 5 and the export follow when the person has no sort of their own. A new row goes at the end (legal-review-row.add-as-rows.r.documents-become-rows-end-table); no action moves a row after that, so it is fixed after the add | pm:request-2026-11-30-review-tables.md "The documents become rows at the end of the table." |

## 3. States
None: a row has no status. Unreadable and No longer in the folder are marks on the row
(legal-review-row.f.unreadable, legal-review-row.f.no-longer-in-the-folder), and the review states
belong to its answers (legal-review-answer.s.not-yet-verified, .s.verified, .s.flagged). A removed row is gone.

## 4. Part-way states
A row assigned to a person is that person's to review: they are part way through it until it is
unassigned or goes.

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-review-row.s.assigned | Assigned to a person to review | `assigneeId` names the person | legal-review-row.assign, legal-review-row.assign-from-chat | legal-review-row.unassign (also when legal-review-table.share removes a Review person); legal-review-row.assign to someone else; legal-review-row.remove, legal-review-row.remove-from-chat; legal-review-table.delete | pm:request-2026-11-30-review-tables.md "**Unassigning** takes the rows from that person; their edits, verifications and comments stay." |

## 5. Part-way things that reach it
None: no reach row is kept here. A reading over a row is part way while it waits or runs
(legal-review-reading.s.waiting, legal-review-reading.s.running) but holds no person; each row action
says what it does to such a reading in its ripple row on legal-review-reading.l.rows.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-row.l.table | legal-review-table | `tableId` | one | nothing | id only | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing | n/a: tables are never merged | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not | pm:request-2026-11-30-review-tables.md "This deletes the table, its answers, comments and history for everyone." |
| legal-review-row.l.repository-document | legal-repository-document | `repositoryDocumentId` | one | nothing | id only | keep legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | n/a: a Repository document has no archive | n/a: Repository documents are never merged | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not | pm:request-2026-11-30-review-tables.md "Tick the documents to add. Each one becomes a row, read for every column." |
| legal-review-row.l.watched-folder | legal-review-watched-folder | `watchedFolderId` | one | nothing | id only | n/a: a watched folder is never deleted by itself; it goes only with its table, and its rows with it | n/a: a watched folder has no archive; it pauses with its table (legal-review-watched-folder.s.paused) and its rows keep the link | n/a: watched folders are never merged | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | pm:request-2026-11-30-review-tables.md "There is no list of watched folders and no Stop watching." |
| legal-review-row.l.assignee | n/a: a platform user of the tenant, which is not a record of this app and has no page | `assigneeId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a person who can no longer open the table loses their rows (legal-review-row.assign.r.an-assignee-who-loses-the-table) | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | clear legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | pm:request-2026-11-30-review-tables.md "Not copied: verifications, edits, flags, comments, assignments, sharing, history." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add documents to a review table from the computer or the Repository](../../answers/legal-review-row-add.md), [Make rows of the documents added to a review table, and read them](../../answers/legal-review-row-add-as-rows.md), [Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox](../../answers/legal-review-row-add-from-a-folder-service.md), [Add documents to a review table by asking Clavia in its chat](../../answers/legal-review-row-add-from-chat.md), [Pick or drop files, or a folder, from the computer to add to a review table](../../answers/legal-review-row-add-from-the-computer.md), [Tick signed documents in Add from Repository to add to a review table](../../answers/legal-review-row-add-from-the-repository.md), [Add the new files of a table's watched folders, and read them](../../answers/legal-review-row-add-from-watched-folders.md), [Assign review table rows to a person to review](../../answers/legal-review-row-assign.md), [Assign or unassign review table rows by asking Clavia in its chat](../../answers/legal-review-row-assign-from-chat.md), [Remove documents from a review table](../../answers/legal-review-row-remove.md), [Remove documents from a review table by asking Clavia in its chat](../../answers/legal-review-row-remove-from-chat.md), [Tell a person they have been given review table rows](../../answers/legal-review-row-tell-the-assignee.md), [Take review table rows back from the person they are assigned to](../../answers/legal-review-row-unassign.md), [Upload a better copy of a review table document Clavia could not read](../../answers/legal-review-row-upload-a-better-copy.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-review-answer.l.row | [legal-review-answer](../legal-review-answer/00-about.md) | id only | cascade legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | n/a: a row has no archive of its own; archiving the table keeps its answers (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: rows are never merged; several files are never joined into one row |
| legal-review-reading.l.rows | [legal-review-reading](../legal-review-reading/00-about.md) | id only | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | n/a: a row has no archive of its own | n/a: rows are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-review-reading). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-review-row.l.repository-document | keep | A row whose Repository document is gone stays, marked No longer in the Repository | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-review-row.l.repository-document | keep | A row whose Repository document is gone stays, marked No longer in the Repository | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | [open](../../answers/legal-repository-document-erase-after-retention.md) |
| legal-review-table.archive (Archive a review table) | legal-review-row.l.table | keep | Archive keeps everything in the table | legal-review-table.archive.r.keeps-answers-comments-history-sharing | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-row.l.table | cascade | Delete table deletes the table, its answers, comments and history for everyone | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | [open](../../answers/legal-review-table-delete.md) |
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-review-row.l.repository-document | keep | when the deleted document is a row of one or more review tables, each row stays with its answers, comments and History, marked No longer in the Repository under its name; the document no longer opens from it, and the delete is never refused for it | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-review-row.l.repository-document | keep | when the erased document is a row of one or more review tables, each row stays with its answers, comments and History, marked No longer in the Repository under its name; the document no longer opens from it | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | [open](../../answers/legal-repository-document-erase-after-retention.md) |
| legal-review-answer.read (Read a document and write its answer) | legal-review-answer.l.row | keep | the row gains this cell's answer and is otherwise unchanged | legal-review-answer.read.r.a-reading-writes-one-answer-per-cell | [open](../../answers/legal-review-answer-read.md) |
| legal-review-reading.read-the-rest (Read the other N after a reading was stopped) | legal-review-reading.l.rows | keep | the rows left unread keep their file, name and assignee and get their answers | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | [open](../../answers/legal-review-reading-read-the-rest.md) |
| legal-review-reading.rerun-after-an-instruction (Re-run the columns a new or changed instruction affects) | legal-review-reading.l.rows | keep | the rows keep their file, name and assignee | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| legal-review-reading.rerun-from-chat (Ask Clavia in the table's chat to re-run a column, a row or one answer) | legal-review-reading.l.rows | keep | the rows keep their file, name and assignee | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | [open](../../answers/legal-review-reading-rerun-from-chat.md) |
| legal-review-reading.rerun (Re-run a column, a row or the ticked rows of a review table) | legal-review-reading.l.rows | keep | the rows keep their file, name and assignee | legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row | [open](../../answers/legal-review-reading-rerun.md) |
| legal-review-reading.start (A reading of a review table starts, waits its turn, shows its progress and ends) | legal-review-reading.l.rows | keep | the rows read keep their file, name and assignee; only their answers are written | legal-review-reading.start.r.makes-a-reading-for-what-started-it | [open](../../answers/legal-review-reading-start.md) |
| legal-review-reading.update-changed-files (Read again the changed files of a review table's watched folders, on Sync) | legal-review-reading.l.rows | keep | each changed row keeps its name, place, assignee and comments, and now reads the new version of its file | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | [open](../../answers/legal-review-reading-update-changed-files.md) |
| legal-review-table.archive (Archive a review table) | legal-review-row.l.table | keep | every row stays, with its assignee, read only | legal-review-table.archive.r.keeps-answers-comments-history-sharing | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-row.l.table | cascade | every row goes with the table, with its answers, comments and history; its document stays where it came from | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.l.assignee | clear | no row of the copy is assigned; the original's assignee keeps their rows there | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.l.repository-document | copy | a copied Repository row links the same Repository document, which does not change | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.l.table | copy | each document becomes a row of the copy, in the same order, read fresh | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.l.watched-folder | copy | a copied row keeps the folder it came from, now the copy's watched folder | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.share (Share a review table and set who may do what) | legal-review-row.l.assignee | clear | a removed Review person's rows are unassigned; their work on the rows stays | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows | [open](../../answers/legal-review-table-share.md) |
| legal-review-watched-folder.notice-changes (Notice new, changed and removed files in a watched folder) | legal-review-row.l.watched-folder | keep | a row whose file left the folder keeps its link to the folder and its answers, marked No longer in the folder | legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row | [open](../../answers/legal-review-watched-folder-notice-changes.md) |
| legal-review-table.archive (Archive a review table) | legal-review-row.s.assigned | keep | a Review person keeps their rows and their work, but loses the table from their list until Restore; a table they had open closes with "This review table is archived." | legal-review-table.archive.r.keeps-answers-comments-history-sharing | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-row.s.assigned | cascade | a Review person's assigned rows go with the table; a table they had open closes with "This review table was deleted." | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.s.assigned | keep | a Review person keeps their rows in the original and gets none in the copy | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.email-export (Email a large export when it is ready) | legal-review-row.s.assigned | keep | a Review person exporting their own rows gets those rows only, emailed; nothing of their work changes | n/a: emailing a file changes no row or assignee | [open](../../answers/legal-review-table-email-export.md) |
| legal-review-table.export (Export a review table to Excel, CSV or a PDF report) | legal-review-row.s.assigned | keep | a Review person part way through their rows exports them as they stand; nothing of their work changes | legal-review-table.export.r.owner-edit-legal-admins-export-whole | [open](../../answers/legal-review-table-export.md) |
| legal-review-table.rename (Rename a review table) | legal-review-row.s.assigned | keep | a Review person keeps their rows; a notice they were sent earlier opens the same table under its new name | n/a: a rename leaves every row and its assignee as they were | [open](../../answers/legal-review-table-rename.md) |
| legal-review-table.restore (Restore an archived review table) | legal-review-row.s.assigned | keep | a Review person has the table on their list again with their assigned rows and their work as they left them | legal-review-table.restore.r.table-active-again-everyone-gets-role | [open](../../answers/legal-review-table-restore.md) |
| legal-review-table.search-for-documents (Read words as a Repository search and say what is found) | legal-review-row.s.assigned | keep | a search makes no table, so it has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-search-for-documents.md) |
| legal-review-table.share (Share a review table and set who may do what) | legal-review-row.s.assigned | clear | a Review person who is removed has their rows unassigned and the table closes for them; a Review person who stays keeps their rows | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows | [open](../../answers/legal-review-table-share.md) |
| legal-review-table.start-from-a-question (Make a review table from a question, from the Start in chat page) | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-a-question.md) |
| legal-review-table.start-from-a-template (Start a review table from one or more templates) | legal-review-row.s.assigned | keep | a new table has no assigned rows, and a template carries no assignments | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-a-template.md) |
| legal-review-table.start-from-found-documents (Put the documents a search found in a review table, from the question card) | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-found-documents.md) |
| legal-review-table.start-from-sent-documents (Make a review table from documents sent in the chat) | legal-review-row.s.assigned | keep | a new table has no assigned rows; nobody is part way through reviewing it | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| legal-review-table.tell-new-people (Tell the people newly added to a review table) | legal-review-row.s.assigned | keep | a person given Review with rows to review is told by the assignment's own notice (legal-review-row.tell-the-assignee), not twice | n/a: telling people changes no row or assignee | [open](../../answers/legal-review-table-tell-new-people.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the action Make a review table from documents sent in the chat (`legal-review-table.start-from-sent-documents`) | legal-review-row.add | [open](../../answers/legal-review-row-add.md) |
| the action Search the Repository and put what is found in a review table (`legal-review-table.start-from-a-search`) | legal-review-row.add | [open](../../answers/legal-review-row-add.md) |
| the action Duplicate a review table (`legal-review-table.duplicate`) | legal-review-row.add | [open](../../answers/legal-review-row-add.md) |
| the action Add documents to a review table by asking Clavia in its chat (`legal-review-row.add-from-chat`) | legal-review-row.add | [open](../../answers/legal-review-row-add.md) |
| the action Duplicate a review table (`legal-review-table.duplicate`) | legal-review-row.add-as-rows | [open](../../answers/legal-review-row-add-as-rows.md) |
| the Dropbox — files or a folder picked in Dropbox's own picker (actor.dropbox-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: Dropbox kind on Where a review-table document came from (`kind.legal-review-source.dropbox`) | legal-review-row.add-from-a-folder-service | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| the Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: Google Drive kind on Where a review-table document came from (`kind.legal-review-source.google-drive`) | legal-review-row.add-from-a-folder-service | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| the OneDrive — files or a folder picked in OneDrive's own picker (actor.onedrive-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: OneDrive kind on Where a review-table document came from (`kind.legal-review-source.onedrive`) | legal-review-row.add-from-a-folder-service | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| the SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: SharePoint kind on Where a review-table document came from (`kind.legal-review-source.sharepoint`) | legal-review-row.add-from-a-folder-service | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| Google Drive picker (outside) (`actor.google-drive-picker`) | legal-review-row.add-from-a-folder-service | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| SharePoint picker (outside) (`actor.sharepoint-picker`) | legal-review-row.add-from-a-folder-service | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository kind on Where a review-table document came from (`kind.legal-review-source.repository`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the Adds documents by name (Add the MSAs from the Repository): the confirm card first kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.adds-documents-by-name`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.add-these-or-start-a-new-table`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the 3. Adding documents by naming them or their source (and removing them) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.add-documents`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the Adding rows… / Added rows: N documents to <table> · N rows kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.added-rows`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.searched-the-repository`) | legal-review-row.add-from-chat | [open](../../answers/legal-review-row-add-from-chat.md) |
| the Upload files or Upload folder — from the computer's own file or folder chooser, several files at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only. Source column: Uploaded kind on Where a review-table document came from (`kind.legal-review-source.upload`) | legal-review-row.add-from-the-computer | [open](../../answers/legal-review-row-add-from-the-computer.md) |
| the action Make a review table from documents sent in the chat (`legal-review-table.start-from-sent-documents`) | legal-review-row.add-from-the-computer | [open](../../answers/legal-review-row-add-from-the-computer.md) |
| the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository kind on Where a review-table document came from (`kind.legal-review-source.repository`) | legal-review-row.add-from-the-repository | [open](../../answers/legal-review-row-add-from-the-repository.md) |
| the action Put the documents a search found in a review table, from the question card (`legal-review-table.start-from-found-documents`) | legal-review-row.add-from-the-repository | [open](../../answers/legal-review-row-add-from-the-repository.md) |
| the action Add documents to a review table by asking Clavia in its chat (`legal-review-row.add-from-chat`) | legal-review-row.add-from-the-repository | [open](../../answers/legal-review-row-add-from-the-repository.md) |
| the Dropbox — files or a folder picked in Dropbox's own picker (actor.dropbox-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: Dropbox kind on Where a review-table document came from (`kind.legal-review-source.dropbox`) | legal-review-row.add-from-watched-folders | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| the Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: Google Drive kind on Where a review-table document came from (`kind.legal-review-source.google-drive`) | legal-review-row.add-from-watched-folders | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| the OneDrive — files or a folder picked in OneDrive's own picker (actor.onedrive-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: OneDrive kind on Where a review-table document came from (`kind.legal-review-source.onedrive`) | legal-review-row.add-from-watched-folders | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| the SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: SharePoint kind on Where a review-table document came from (`kind.legal-review-source.sharepoint`) | legal-review-row.add-from-watched-folders | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| the assigned the row to <name> (on every answer in the row) kind on Answer history events (`kind.legal-review-answer-event.assigned`) | legal-review-row.assign | [open](../../answers/legal-review-row-assign.md) |
| the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with (`kind.legal-review-share-role.review`) | legal-review-row.assign | [open](../../answers/legal-review-row-assign.md) |
| the assigned the row to <name> (on every answer in the row) kind on Answer history events (`kind.legal-review-answer-event.assigned`) | legal-review-row.assign-from-chat | [open](../../answers/legal-review-row-assign-from-chat.md) |
| the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with (`kind.legal-review-share-role.review`) | legal-review-row.assign-from-chat | [open](../../answers/legal-review-row-assign-from-chat.md) |
| the Gives work or access (assign rows, and the Review it may give): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.gives-work-or-access`) | legal-review-row.assign-from-chat | [open](../../answers/legal-review-row-assign-from-chat.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-row.assign-from-chat | [open](../../answers/legal-review-row-assign-from-chat.md) |
| the 5. Assigning rows kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.assign-rows`) | legal-review-row.assign-from-chat | [open](../../answers/legal-review-row-assign-from-chat.md) |
| the Removes (a column, rows): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.removes`) | legal-review-row.remove-from-chat | [open](../../answers/legal-review-row-remove-from-chat.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-row.remove-from-chat | [open](../../answers/legal-review-row-remove-from-chat.md) |
| the 3. Adding documents by naming them or their source (and removing them) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.add-documents`) | legal-review-row.remove-from-chat | [open](../../answers/legal-review-row-remove-from-chat.md) |
| the action Assign review table rows to a person to review (`legal-review-row.assign`) | legal-review-row.tell-the-assignee | [open](../../answers/legal-review-row-tell-the-assignee.md) |
| the action Assign or unassign review table rows by asking Clavia in its chat (`legal-review-row.assign-from-chat`) | legal-review-row.tell-the-assignee | [open](../../answers/legal-review-row-tell-the-assignee.md) |
| the removed the assignment (on every answer in the row) kind on Answer history events (`kind.legal-review-answer-event.removed-the-assignment`) | legal-review-row.unassign | [open](../../answers/legal-review-row-unassign.md) |
| the action Share a review table and set who may do what (`legal-review-table.share`) | legal-review-row.unassign | [open](../../answers/legal-review-row-unassign.md) |
| the action Assign or unassign review table rows by asking Clavia in its chat (`legal-review-row.assign-from-chat`) | legal-review-row.unassign | [open](../../answers/legal-review-row-unassign.md) |
| the Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed kind on Statuses of a review-table cell (`kind.legal-review-cell-status.unreadable`) | legal-review-row.upload-a-better-copy | [open](../../answers/legal-review-row-upload-a-better-copy.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-row.c.is-assigned-to-them | is one of the person's own rows | the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row) | pm:request-2026-11-30-review-tables.md "means rows assigned to that person." |

## 9. Always-true rules

### What a row is

#### legal-review-row.r.row-per-file-file-never-split · One row per file
**The system shall** make one row of each file added, and shall never split a file into several rows or join several files into one row in this version.

```rule
id: legal-review-row.r.row-per-file-file-never-split
ears: ubiquitous
uses: [legal-review-row.f.file]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.an-msa-and-its-amendment]
sources:
  - pm:request-2026-11-30-review-tables.md "**One row per file.** A file is never split into several rows, and several files are never joined into one row in this version (31)."
  - pm:request-2026-11-30-review-tables.md "C8 One row per file."
```

```example
id: legal-review-row.x.an-msa-and-its-amendment
rules: [legal-review-row.r.row-per-file-file-never-split]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace adds an MSA and its amendment as two files
when: they are added
then:
  - the table has two rows, one per file
  - neither file is split or joined to the other
proof: none
```

#### legal-review-row.r.row-shows-document-name-file-kind · A row shows the document's name and its file kind
**The system shall** show in a row's Name cell its file's icon (PDF or Word, for DOC and DOCX) and the document's name, in full on hover.

```rule
id: legal-review-row.r.row-shows-document-name-file-kind
ears: ubiquitous
uses: [legal-review-row.f.name, legal-review-row.f.file-kind]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.a-docx-row]
sources:
  - pm:request-2026-11-30-review-tables.md "A row shows the document's name and its file kind (PDF, DOC, DOCX)."
  - pm:request-2026-11-30-review-tables.md "the file's icon (PDF or Word), and the document's name (hover: the name in full)."
```

```example
id: legal-review-row.x.a-docx-row
rules: [legal-review-row.r.row-shows-document-name-file-kind]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace uploads "Kestrel MSA.docx"
when: the row is added
then:
  - its Name cell shows the Word icon and "Kestrel MSA.docx"
  - hovering shows the name in full
proof: none
```

#### legal-review-row.r.same-file-can-added-twice-makes · The same file added twice makes two rows
**When** a file already in a table is added again, **the system shall** add it as a row of its own, with no check and no message.

```rule
id: legal-review-row.r.same-file-can-added-twice-makes
ears: event
uses: [legal-review-row.f.file]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.the-nda-twice]
sources:
  - pm:request-2026-11-30-review-tables.md "The same file can be added twice; it then makes two rows (13.6)."
```

```example
id: legal-review-row.x.the-nda-twice
rules: [legal-review-row.r.same-file-can-added-twice-makes]
case: n/a: an always-true rule, not a case
states: []
given:
  - a table has a row for "Acme NDA.pdf"
when: Grace uploads "Acme NDA.pdf" again
then:
  - the table has two rows named "Acme NDA.pdf"
  - no message warns of it
proof: none
```

### Marks under the name

#### legal-review-row.r.an-unreadable-row-says-so-under-its-name · An unreadable row says so under its name
**While** no text could be read from a row's file, **the system shall** show Unreadable in every cell of the row, and, for the people who may add documents (legal-review-table.c.may-change-documents), "No text could be read from this file." under the name with Upload a better copy (legal-review-row.upload-a-better-copy).

```rule
id: legal-review-row.r.an-unreadable-row-says-so-under-its-name
ears: state
uses: [legal-review-row.f.unreadable, legal-review-table.c.may-change-documents]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.grace-sees-the-link-nina-does-not]
sources:
  - pm:request-2026-11-30-review-tables.md "Every cell of the row reads **Unreadable**. Under the name, for owner, Edit and Legal Admin:"
  - pm:request-2026-11-30-review-tables.md "No text could be read from this file."
```

```example
id: legal-review-row.x.grace-sees-the-link-nina-does-not
rules: [legal-review-row.r.an-unreadable-row-says-so-under-its-name]
case: who-may
states: []
given:
  - a scanned PDF gave no text even with text recognition; Grace has Edit and Nina has Review on that row
when: each looks at the row
then:
  - every cell reads Unreadable for both
  - Grace sees "No text could be read from this file." and Upload a better copy under the name
  - Nina sees no such line
proof: none
```

#### legal-review-row.r.an-unreadable-row-is-never-dropped · An unreadable row is never dropped
**If** no text can be read from a file, **the system shall** keep its row, never dropping it silently, and shall let it be removed like any row.

```rule
id: legal-review-row.r.an-unreadable-row-is-never-dropped
ears: unwanted
uses: [legal-review-row.f.unreadable, legal-review-row.remove]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.the-scan-stays]
sources:
  - pm:request-2026-11-30-review-tables.md "An unreadable row is never dropped silently. It can be removed like any row (16.2)."
```

```example
id: legal-review-row.x.the-scan-stays
rules: [legal-review-row.r.an-unreadable-row-is-never-dropped]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace adds five files and one is a photo of a page with no text
when: the reading ends
then:
  - the table has five rows, one of them Unreadable
  - Grace may remove it from its ⋯ like any row
proof: none
```

#### legal-review-row.r.under-name-applies-no-longer-folder · Under the name: No longer in the folder, or the Unreadable line
**The system shall** show under a row's name, when it applies, "No longer in the folder" (legal-review-row.f.no-longer-in-the-folder) or the Unreadable line.

```rule
id: legal-review-row.r.under-name-applies-no-longer-folder
ears: ubiquitous
uses: [legal-review-row.f.no-longer-in-the-folder, legal-review-row.f.unreadable]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.the-file-left-sharepoint]
sources:
  - pm:request-2026-11-30-review-tables.md "Under the name when it applies:"
```

```example
id: legal-review-row.x.the-file-left-sharepoint
rules: [legal-review-row.r.under-name-applies-no-longer-folder]
case: n/a: an always-true rule, not a case
states: []
given:
  - a row came from a watched SharePoint folder and its file was removed from the folder
when: Matt opens the table
then:
  - the row is still there with its answers
  - its name shows "No longer in the folder" under it
proof: none
```

#### legal-review-row.r.a-gone-repository-document-leaves-the-row-marked · A row whose Repository document is gone stays, marked No longer in the Repository
**When** the Repository document a row reads is deleted from the Repository (legal-repository-document.delete) or erased after its seven years (legal-repository-document.erase-after-retention), **the system shall** keep the row in every table that holds it, with its answers, their comments and their History, show No longer in the Repository under its name, and no longer open the document from the row or from a citation; a later reading (a new column, a re-run) skips the row, so its kept answers stay as they are and a new column's cell on it stays empty.

```rule
id: legal-review-row.r.a-gone-repository-document-leaves-the-row-marked
ears: event
uses: [legal-review-row.f.repository-document, legal-review-row.l.repository-document, legal-repository-document.delete, legal-repository-document.erase-after-retention]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-11-30.a-gone-repository-document-leaves-its-row-marked
questions: []
examples: [legal-review-row.x.a-repository-document-is-deleted]
sources:
  - pm:request-2026-11-30-review-tables.md "Row stays, marked (Rec.)"
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

The row staying, marked, is the PM's pick for q.legal-review-row-repository-document-gone. It is
marked as a removed watched file is (legal-review-row.r.under-name-applies-no-longer-folder). The words No longer in
the Repository are ours, after No longer in the folder. Nothing is stored for the mark: it shows while the row's
Repository document no longer exists. A later reading (a new column, a re-run) skips such a row, which has no file left
to read: group 2's answer (q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).

```example
id: legal-review-row.x.a-repository-document-is-deleted
rules: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked]
case: deleted-link
states: []
given:
  - "Supplier renewals" has a row for the Repository document Brightline MSA, with 7 answers, 2 verified and one thread
when: Roger, a Legal Admin, deletes Brightline MSA from the Repository and its Undo runs out
then:
  - the row is still in "Supplier renewals" with its 7 answers, the 2 verifications and the thread
  - its name shows No longer in the Repository under it; clicking the name or a citation does not open the document
  - read back: Matt reopens the table; the row and its answers are there, marked No longer in the Repository
proof: none
```

### Ticking rows

#### legal-review-row.r.header-tick-box-select-all-rows · The header tick box selects only the rows in view
**When** the header tick box Select all rows is clicked, **the system shall** tick only the rows in view (after filters), and clear them when all are ticked; it shows a dash while some are ticked.

```rule
id: legal-review-row.r.header-tick-box-select-all-rows
ears: event
uses: [legal-review-view.f.filters]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.forty-of-fifty-four]
sources:
  - pm:request-2026-11-30-review-tables.md "selects **only the rows in view** (after filters), and clears them when all are ticked. It shows a dash when some are ticked."
```

```example
id: legal-review-row.x.forty-of-fifty-four
rules: [legal-review-row.r.header-tick-box-select-all-rows]
case: n/a: an always-true rule, not a case
states: []
given:
  - a table has 54 rows and Grace's filter shows 40
when: she clicks Select all rows
then:
  - the 40 rows in view are ticked, not the other 14
  - a second click clears them
proof: none
```

#### legal-review-row.r.shift-click-ticks-range-rows-hidden · Shift-click ticks a range; a filter unticks hidden rows
**When** a row is shift-clicked, **the system shall** tick a range of rows; a row hidden by a filter is unticked, and Escape clears the selection last of all.

```rule
id: legal-review-row.r.shift-click-ticks-range-rows-hidden
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.rows-three-to-seven]
sources:
  - pm:request-2026-11-30-review-tables.md "Shift-click ticks a range. Rows hidden by a filter are unticked. Escape clears the selection last."
```

```example
id: legal-review-row.x.rows-three-to-seven
rules: [legal-review-row.r.shift-click-ticks-range-rows-hidden]
case: keyboard
states: []
given:
  - Grace ticks row 3
when: she shift-clicks row 7
then:
  - rows 3 to 7 are ticked
proof: none
```

#### legal-review-row.r.review-person-can-tick-only-own · A Review person ticks only their own rows; View can't tick
**The system shall** show a row's tick box to the owner, Edit and Legal Admins on every row, to a Review person only on their own rows (legal-review-row.c.is-assigned-to-them), and to View on none.

```rule
id: legal-review-row.r.review-person-can-tick-only-own
ears: ubiquitous
uses: [legal-review-row.f.assignee, legal-review-row.c.is-assigned-to-them]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.nina-ticks-two]
sources:
  - pm:request-2026-11-30-review-tables.md "A Review person can tick only their own rows; View can't tick."
  - pm:request-2026-11-30-review-tables.md "A tick box (owner, Edit, Legal Admin on every row; Review on own rows)"
```

```example
id: legal-review-row.x.nina-ticks-two
rules: [legal-review-row.r.review-person-can-tick-only-own]
case: who-may
states: []
given:
  - Nina has Review with rows 2 and 5 assigned to her; Tom has View
when: each looks at the Name column
then:
  - Nina sees tick boxes on rows 2 and 5 only
  - Tom sees no tick box
proof: none
```

### Empty and large tables

#### legal-review-row.r.a-table-with-no-rows · A table with no rows
**While** a table has no rows, **the system shall** show "This table has no documents. Add files to start.", with Add files as a link only for those who may add documents (legal-review-table.c.may-change-documents).

```rule
id: legal-review-row.r.a-table-with-no-rows
ears: state
uses: [legal-review-table.c.may-change-documents]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.grace-gets-the-link]
sources:
  - pm:request-2026-11-30-review-tables.md "This table has no documents."
  - pm:request-2026-11-30-review-tables.md "to start."
  - pm:request-2026-11-30-review-tables.md "(the link for owner, Edit, Legal Admin)."
```

```example
id: legal-review-row.x.grace-gets-the-link
rules: [legal-review-row.r.a-table-with-no-rows]
case: who-may
states: []
given:
  - a table's rows were all removed; Grace has Edit and Tom has View
when: each opens it
then:
  - both see "This table has no documents. Add files to start."
  - Add files is a link for Grace only
proof: none
```

#### legal-review-row.r.only-the-rows-in-view-are-drawn · Only the rows in view are drawn
**The system shall** scroll a large table smoothly, drawing only the rows in view.

```rule
id: legal-review-row.r.only-the-rows-in-view-are-drawn
ears: ubiquitous
uses: []
cases: [loads-in-pieces]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.ten-thousand-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Large tables scroll smoothly; only the rows in view are drawn."
```

```example
id: legal-review-row.x.ten-thousand-rows
rules: [legal-review-row.r.only-the-rows-in-view-are-drawn]
case: loads-in-pieces
states: []
given:
  - a table has 10,000 rows
when: Matt scrolls from the top to the end
then:
  - the grid scrolls without stopping
  - only the rows on screen are drawn at any time
proof: none
```

### A Review person's rows

#### legal-review-row.r.a-review-person-works-only-on-their-rows · A Review person works only on the rows assigned to them
**The system shall** let a Review person do review work only on the rows assigned to them (legal-review-row.c.is-assigned-to-them); on every other row they see the whole grid, may sort, filter and search, and may comment, but the card opens read only, with no action, no citation hover and no document.

```rule
id: legal-review-row.r.a-review-person-works-only-on-their-rows
ears: ubiquitous
uses: [legal-review-row.f.assignee, legal-review-row.c.is-assigned-to-them, legal-review-table.c.may-review-the-row]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.x.nina-on-another-row]
sources:
  - pm:request-2026-11-30-review-tables.md "A Review person works **only on the rows assigned to them** (3.3)."
  - pm:request-2026-11-30-review-tables.md "P3 Review on rows not assigned to them: whole grid, sort/filter/search all; card opens read only, no action, no hover snippet, no document."
```

```example
id: legal-review-row.x.nina-on-another-row
rules: [legal-review-row.r.a-review-person-works-only-on-their-rows]
case: who-may
states: []
given:
  - Nina has Review with row 2 assigned to her
when: she opens a cell's card on row 4
then:
  - the card is read only, with no Verify, no citation hover and no document
  - she may still comment on it
  - on row 2 she may verify
proof: none
```

#### legal-review-row.r.no-rows-assigned-to-you-yet · No rows are assigned to you yet
**While** a Review person has no row assigned to them on a table, **the system shall** show them the grid with "No rows are assigned to you yet."

```rule
id: legal-review-row.r.no-rows-assigned-to-you-yet
ears: state
uses: [legal-review-row.f.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.x.nina-has-none]
sources:
  - pm:request-2026-11-30-review-tables.md "No rows are assigned to you yet."
```

```example
id: legal-review-row.x.nina-has-none
rules: [legal-review-row.r.no-rows-assigned-to-you-yet]
case: n/a: an always-true rule, not a case
states: []
given:
  - Nina has Review on a table and no row is assigned to her
when: she opens it
then:
  - she sees the grid and "No rows are assigned to you yet."
proof: none
```


#### legal-review-row.r.who-added-a-row-is-not-recorded · Who added a row, and when, is not recorded
**The system shall** not record who added a row or when, in this version: a row added through the chat stays visible in the chat, in the ask and Clavia's confirm card and reply, and a row added by hand, from Add files or a watched folder, leaves no record of who added it.

```rule
id: legal-review-row.r.who-added-a-row-is-not-recorded
ears: ubiquitous
uses: [legal-review-row.f.table]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-11-30.who-added-a-row-is-not-recorded
questions: []
examples: [legal-review-row.x.nobody-is-named-as-adder]
sources:
  - pm:request-2026-11-30-review-tables.md "In future we an have the activity at table level as well (for now if it added through chat, it remains in the chat, if added manually then we dont have it recorded)"
```

Activity at table level, which may say who added what, is later (feat.review-table-documents.scope.table-activity).

```example
id: legal-review-row.x.nobody-is-named-as-adder
rules: [legal-review-row.r.who-added-a-row-is-not-recorded]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace adds 3 files from Add files; Matt adds 2 Repository documents by asking Clavia in the table's chat
when: Lena opens the table and its chat
then:
  - no row shows or stores who added it or when
  - the chat still holds Matt's ask and Clavia's card for his 2 documents
proof: none
```

## 10. Actions
No action of a row is built; each is `ours: no-code-yet` and decided from the request. Ticking rows writes
nothing: the selection is screen state. An Undo after a remove is a second call that puts back what the
remove took (legal-review-table.r.undo-stays-10-seconds), not an action of its own.

| verb | action | source |
|---|---|---|
| add files from the computer | legal-review-row.add-from-the-computer | pm:request-2026-11-30-review-tables.md "the computer's own file chooser, several files at once." |
| add documents from the Repository | legal-review-row.add-from-the-repository | pm:request-2026-11-30-review-tables.md "Tick the documents to add. Each one becomes a row, read for every column." |
| create | legal-review-row.add-as-rows | pm:request-2026-11-30-review-tables.md "The documents become rows at the end of the table." |
| create | legal-review-row.add-from-a-folder-service | pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." |
| create | legal-review-row.add-from-watched-folders | pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." |
| create | legal-review-row.add-from-chat | pm:request-2026-11-30-review-tables.md "Added N documents to <table>. I’m filling in every column for them now." |
| update | legal-review-row.assign | pm:request-2026-11-30-review-tables.md "**A row has one assignee at a time.**" |
| update | legal-review-row.unassign | pm:request-2026-11-30-review-tables.md "**Unassigning** takes the rows from that person; their edits, verifications and comments stay." |
| update | legal-review-row.assign-from-chat | pm:request-2026-11-30-review-tables.md "### B6.5 Assigning rows by chat" |
| update | legal-review-row.upload-a-better-copy | pm:request-2026-11-30-review-tables.md "Upload a PDF or Word copy and Clavia reads it again." |
| update | legal-review-watched-folder.notice-changes | pm:request-2026-11-30-review-tables.md "**Removed file** (no longer in the folder): its row stays" |
| update | legal-review-reading.update-changed-files | pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." |
| delete | legal-review-row.remove | pm:request-2026-11-30-review-tables.md "and its N answers leave this table. The document stays where it came from." |
| delete | legal-review-row.remove-from-chat | pm:request-2026-11-30-review-tables.md "### B6.3 Adding documents by chat" |
| archive | n/a: a row has no archive; it is kept or removed, and is read only while its table is archived | pm:request-2026-11-30-review-tables.md "An unreadable row is never dropped silently. It can be removed like any row (16.2)." |
| restore | n/a: Undo after a remove is a second call to the remove action, not a restore | pm:request-2026-11-30-review-tables.md "Messages with Undo stay 10 seconds" |
| move | n/a: a row never moves to another table, and its place in its own table is fixed when it is added | pm:request-2026-11-30-review-tables.md "The documents become rows at the end of the table." |
| copy | legal-review-table.duplicate | pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| merge | n/a: rows are never joined in this version | pm:request-2026-11-30-review-tables.md "A file is never split into several rows, and several files are never joined into one row in this version (31)." |
| tell the assignee | legal-review-row.tell-the-assignee | pm:request-2026-11-30-review-tables.md "The person is told **in the app at once, in their daily digest, and by email straight away**:" |

## 11. History rule
A row keeps no history of its own. An assignment of the row is recorded in the History of each of its
answers (legal-review-answer.history.*, written by legal-review-row.assign); a row's removal takes its
answers' history with it.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-row.history.none | n/a: no action of this thing writes a history row about the row itself | none: no history, audit, activity or log row is written about the row; the assignment line on each answer is legal-review-answer's | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | pm:request-2026-11-30-review-tables.md "Each answer in the row records it in its History" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-row.keep.until-removed | A row is kept until it is removed from its table (legal-review-row.remove, legal-review-row.remove-from-chat) or its table is deleted; a remove takes its answers, their comments and their history, and the document stays where it came from (legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from). The table's own copy of a file added from the computer, SharePoint, Google Drive, OneDrive or Dropbox is kept in the app's file storage, never in the Repository, and is erased with the row or the table (dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy). Its personal fields are its assignee and who added it, erased with the row | n/a: no duty on the goals page names a review table row | pm:request-2026-11-30-review-tables.md "Their answers leave this table. The documents stay where they came from." · pm:request-2026-11-30-review-tables.md "Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository." · pm:answers.md "outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is" |

## 13. Conflicts
None: no two sources disagree on a row, and no code does Review tables.

## 14. Open questions

```question
id: q.legal-review-row-file-store
blocks: [legal-review-row.f.file, legal-review-row.f.source, legal-review-row.f.repository-document, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-row.keep.until-removed]
ask: Where does a file added to a review table from the computer, SharePoint or Google Drive live, and how is a Repository document's row read?
options: [outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is | every file, the Repository's too, copied into the table's own storage | outside files read straight from SharePoint or Google Drive each time, with no copy kept]
recommended: outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-12-03, for the PM team in chat - pm:answers.md "outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is". Carried by dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy
```

```question
id: q.legal-review-row-repository-document-gone
blocks: [legal-review-row.l.repository-document, legal-repository-document.delete~legal-review-row.l.repository-document, legal-repository-document.erase-after-retention~legal-review-row.l.repository-document]
ask: A Repository document that is a row in a review table is deleted from the Repository, or erased after its seven years. What happens to the row?
options: [the row stays with its answers, its name marked as no longer in the Repository, as a removed watched file is; its document no longer opens | the row and its answers go with the document | the Repository delete is refused while a table holds the document]
recommended: the row stays with its answers, its name marked as no longer in the Repository, as a removed watched file is; its document no longer opens
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Row stays, marked (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the row stays with its answers, its name marked as no longer in the Repository, as a removed watched file is, and its document no longer opens. Carried by dec.2026-11-30.a-gone-repository-document-leaves-its-row-marked
```

```question
id: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading
blocks: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked]
ask: A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row?
options: [it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row | it marks each of the row's cells in the reading Unreadable]
recommended: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row
default_if_no_answer: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row, carried into legal-review-row.r.a-gone-repository-document-leaves-the-row-marked
```

```question
id: q.legal-review-row-added-by-and-on
blocks: [legal-review-row.r.who-added-a-row-is-not-recorded]
ask: Nothing in the request shows who added a row or when. Keep these two fields, and who reads them (and does a duplicate's row name the original adder or the person who duplicated)?
options: [keep both for the record, shown nowhere in this version and giving no rights; a duplicate's rows name the person who duplicated, at that moment | drop both]
recommended: keep both for the record, shown nowhere in this version and giving no rights; a duplicate's rows name the person who duplicated, at that moment
default_if_no_answer: keep both for the record, shown nowhere in this version and giving no rights; a duplicate's rows name the person who duplicated, at that moment
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "In future we an have the activity at table level as well (for now if it added through chat, it remains in the chat, if added manually then we dont have it recorded)": Hitansh Chandra, 2026-11-30, in his own words, nearest the second option (drop both): who added a row and when is not recorded in this version; a row added through the chat stays visible in the chat, a row added by hand is not recorded, and activity at table level is later. Carried by dec.2026-11-30.who-added-a-row-is-not-recorded
```

```question
id: q.legal-review-row-a-removed-file-comes-back
blocks: [legal-review-row.f.no-longer-in-the-folder]
ask: A watched file was removed from its folder (its row reads No longer in the folder) and is then put back. What happens?
options: [the mark goes and the row is the file's row again; a new version counts towards M changed | the mark stays and the file counts as N new]
recommended: the mark goes and the row is the file's row again; a new version counts towards M changed
default_if_no_answer: the mark goes and the row is the file's row again; a new version counts towards M changed
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 9 of the open-question groups, given for every question of the group (owner rule: a watched folder counts only what could become a row, the PDF, DOC and DOCX files directly in it, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table); for this question it means the recommended option: the mark goes and the row is the file's row again; a new version counts towards M changed, carried into legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row, legal-review-row.f.no-longer-in-the-folder, and legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again
```
