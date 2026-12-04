---
id: legal-review-watched-folder
kind: thing
title: Watched folder
part: part-10-review-tables
features: [feat.review-table-documents]
stored_as: planned, legal_review_watched_folder, one row per folder a table took documents from (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-review-watched-folder.x.nina-sees-no-bar -> legal-review-watched-folder.x.nina-sees-no-sync, legal-review-watched-folder.r.only-sharepoint-and-google-drive-folders-are-watched -> legal-review-watched-folder.r.only-outside-service-folders-are-watched]
---

# Watched folder

## 1. What it is
A SharePoint, Google Drive, OneDrive or Dropbox folder a review table took documents from. When a folder is picked
in the SharePoint, Google Drive, OneDrive or Dropbox picker, every PDF, DOC and DOCX in it becomes a row, and the table
remembers the folder and keeps watching it while the table is Active
(legal-review-watched-folder.r.the-table-remembers-the-folders). New, changed and removed files in it
are noticed and shown (as "N new" on the list beside the table's name, with no changed mark there, as Sync N new documents
on the table's toolbar, and as "No longer in the folder" on a row), but nothing enters or changes the table until
someone presses Sync (legal-review-watched-folder.r.nothing-enters-by-itself). Sync replaced the bar above the grid
on 2 Dec 2026 (dec.2026-12-02.sync-replaces-the-watched-folder-bar).

SharePoint, Google Drive, OneDrive and Dropbox folders are watched (OneDrive and Dropbox since dec.2026-12-02.onedrive-and-dropbox-folders-are-watched):
hand-picked files, uploads (an uploaded folder too) and Repository documents never are
(legal-review-watched-folder.r.only-outside-service-folders-are-watched, legal-review-watched-folder.r.onedrive-and-dropbox-folders).
There is no list of watched folders to show or manage and no Stop watching: a folder is watched until
its table is archived or deleted. Its one action is the folder watcher's notice of a change
(legal-review-watched-folder.notice-changes, started by actor.folder-watcher); how changes are noticed
is legal-review-watched-folder.notice-changes.r.how-changes-are-noticed on that page. **Nothing of it is built**: its rules come
from the request, and its action page is `ours: no-code-yet`.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-watched-folder.f.table | table | planned `tableId` | id | yes | no | legal-review-watched-folder.l.table | the table that took documents from the folder and watches it. Written once by legal-review-row.add-from-a-folder-service when a folder is picked, and never changed | pm:request-2026-11-30-review-tables.md "When documents are added from a **SharePoint or Google Drive folder**, the table **remembers the folder**" |
| legal-review-watched-folder.f.provider | provider | planned `provider` | choice: sharepoint, google-drive, onedrive, dropbox | yes | no | n/a: a choice, not an id | which outside service holds the folder, through the company's one connection to it (dec.2026-11-12.one-company-connection). Set once when the folder is picked. OneDrive and Dropbox joined the choice with dec.2026-12-02.onedrive-and-dropbox-folders-are-watched | pm:request-2026-11-30-review-tables.md "Watched: SharePoint and Google Drive folders only." · pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one." |
| legal-review-watched-folder.f.folder | folder | planned `folder` | text | yes | no | n/a: the provider's own id and path of the folder, not a record of this app | which folder in SharePoint, Google Drive, OneDrive or Dropbox is watched. Set once when the folder is picked; never shown in a list or managed (legal-review-watched-folder.r.no-list-watched-folders-show-manage). A folder that is gone or no longer reachable changes nothing already in the table (legal-review-watched-folder.r.a-gone-folder-changes-nothing); a folder picked again stays one (legal-review-watched-folder.r.a-folder-picked-again-is-watched-once) | pm:request-2026-11-30-review-tables.md "The table remembers the folders it fetched from." · pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one." |
| legal-review-watched-folder.f.new-files | new files | planned `newFiles` | list | no | no | n/a: each item is the provider's own id of a file in the folder that is not yet a row, not a record of this app | the PDF, DOC and DOCX files that arrived in the folder and are not rows yet (another type is legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type): they count towards "N new" on the list and Sync N new documents on the toolbar. Written by legal-review-watched-folder.notice-changes (a new file joins it; files that arrived while the table was archived join it on Restore); emptied by legal-review-row.add-from-watched-folders, which makes them rows when Sync is pressed | pm:request-2026-11-30-review-tables.md "**New file** in the folder: counts towards" |
| legal-review-watched-folder.f.changed-files | changed files | planned `changedFiles` | list | no | no | n/a: each item is the provider's own id of a file that is a row and has a newer version in the folder, not a record of this app | the files already in the table that have a new version in the folder: they count towards "M changed". Written by legal-review-watched-folder.notice-changes; emptied by legal-review-reading.update-changed-files, which reads them again as a re-run when Sync is pressed | pm:request-2026-11-30-review-tables.md "**Changed file** (a new version of a file already in the table): counts towards" |
| legal-review-watched-folder.f.watching | watching | planned `watching` | bool | yes | no | n/a: a yes or no, not an id | true while the folder is watched (legal-review-watched-folder.s.watching), false while its table is archived (legal-review-watched-folder.s.paused). Set true when the folder is picked; set false by legal-review-table.archive and true again by legal-review-table.restore (legal-review-watched-folder.r.archived-tables-stop-watching) | pm:request-2026-11-30-review-tables.md "Archived tables stop watching; Restore starts again, and any files that arrived meanwhile show as new." |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-review-watched-folder.s.watching | Watching | its table is Active: new, changed and removed files are noticed | `watching = true` | legal-review-row.add-from-a-folder-service (a folder is picked); legal-review-table.restore, from Paused | legal-review-table.archive, to Paused; legal-review-table.delete | no | pm:request-2026-11-30-review-tables.md "While a table is Active, each SharePoint or Google Drive folder it took documents from is watched." |
| legal-review-watched-folder.s.paused | Paused | its table is Archived: nothing is noticed until Restore, when the files that arrived meanwhile show as new | `watching = false` | legal-review-table.archive, from Watching | legal-review-table.restore, to Watching; legal-review-table.delete | no | pm:request-2026-11-30-review-tables.md "Archived tables stop watching; Restore starts again, and any files that arrived meanwhile show as new." |

## 4. Part-way states
None: a watched folder holds nobody part way through anything. Its new and changed files wait for a
person's Sync, and they are files, not people; nothing moves on by itself.

## 5. Part-way things that reach it
None: no part-way state is reached through a watched folder. Sync starts a reading of the changed
rows, which stores those rows' ids (legal-review-reading.l.rows), not the folder's.

## 6. Links it stores
The folder and its files are the provider's, named by the provider's own ids; they are not records of
this app. A row stores the id of the folder it came from (legal-review-row.l.watched-folder).

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-watched-folder.l.table | legal-review-table | `tableId` | one | nothing | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-table.archive.r.stops-watching-folders | n/a: tables are never merged | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | pm:request-2026-11-30-review-tables.md "A folder is watched until the table is archived or deleted." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Notice new, changed and removed files in a watched folder](../../answers/legal-review-watched-folder-notice-changes.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-review-row.l.watched-folder | [legal-review-row](../legal-review-row/00-about.md) | id only | n/a: a watched folder is never deleted by itself; it goes only with its table, and its rows with it | n/a: a watched folder has no archive; it pauses with its table (legal-review-watched-folder.s.paused) and its rows keep the link | n/a: watched folders are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-review-row). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-table.archive (Archive a review table) | legal-review-watched-folder.l.table | keep | Archiving pauses every watched folder | legal-review-table.archive.r.stops-watching-folders | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-watched-folder.l.table | cascade | What else goes with a deleted table | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-row.l.watched-folder | keep | each row from a picked folder points at that folder's watched-folder record, made with it | legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-watched-folder.l.table | keep | the table gains a watched folder; what is in SharePoint, Google Drive, OneDrive or Dropbox is not changed | legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-watched-folders (Add the new files of a table's watched folders, and read them) | legal-review-row.l.watched-folder | keep | each new row points at the folder it came from; the folder goes on being watched and its new-file count is 0 | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-row.l.watched-folder | keep | the watched folders and their files stay; the folders are still watched | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-row.l.watched-folder | keep | the watched folder and its file stay; the folder is still watched; the file does not count as new again, only a new version of it counts, as M changed (legal-review-row.remove.r.a-removed-watched-file-is-not-new-again) | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove.md) |
| legal-review-table.archive (Archive a review table) | legal-review-watched-folder.l.table | keep | each folder stays the table's, paused; Restore watches it again | legal-review-table.archive.r.stops-watching-folders | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-watched-folder.l.table | cascade | the table's watched folders go at once and for good; the folder and its files stay in SharePoint or Google Drive | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.l.watched-folder | copy | a copied row keeps the folder it came from, now the copy's watched folder | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-watched-folder.l.table | copy | the copy watches the same folders, with its marks starting at zero; the original keeps watching them too | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.restore (Restore an archived review table) | legal-review-watched-folder.l.table | keep | each folder is watched again, and the files that arrived meanwhile count as new | legal-review-table.restore.r.table-active-again-everyone-gets-role | [open](../../answers/legal-review-table-restore.md) |
| legal-review-row.add-as-rows (Make rows of the documents added to a review table, and read them) | legal-review-row.s.assigned | keep | people's assigned rows stay theirs; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-as-rows.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-chat (Add documents to a review table by asking Clavia in its chat) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-chat.md) |
| legal-review-row.add-from-watched-folders (Add the new files of a table's watched folders, and read them) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| legal-review-row.assign-from-chat (Assign or unassign review table rows by asking Clavia in its chat) | legal-review-row.s.assigned | clear | a listed row's earlier assignee loses it, keeping their work on it | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | [open](../../answers/legal-review-row-assign-from-chat.md) |
| legal-review-row.assign (Assign review table rows to a person to review) | legal-review-row.s.assigned | clear | the earlier assignee of a row assigned from its ⋯, the selection bar or the answers panel loses it, keeping their work on it; from the toolbar with nothing ticked their rows stay theirs | legal-review-row.assign.r.one-assignee-per-row | [open](../../answers/legal-review-row-assign.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-row.s.assigned | clear | each removed row leaves its assignee's grid and counts live; Undo gives it back | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-row.s.assigned | clear | the assignee no longer has the row: it leaves their grid and their counts live; Undo gives it back to them | legal-review-row.remove.r.undo-puts-the-rows-back | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.tell-the-assignee (Tell a person they have been given review table rows) | legal-review-row.s.assigned | keep | the person who now has the rows is told; rows they already had are not told again | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | [open](../../answers/legal-review-row-tell-the-assignee.md) |
| legal-review-row.unassign (Take review table rows back from the person they are assigned to) | legal-review-row.s.assigned | clear | the person no longer has those rows to review; what they did on them stays | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | [open](../../answers/legal-review-row-unassign.md) |
| legal-review-row.upload-a-better-copy (Upload a better copy of a review table document Clavia could not read) | legal-review-row.s.assigned | keep | the row stays its assignee's; they get its answers to review once read | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | [open](../../answers/legal-review-row-upload-a-better-copy.md) |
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
| Folder watcher (outside) (`actor.folder-watcher`) | legal-review-watched-folder.notice-changes | [open](../../answers/legal-review-watched-folder-notice-changes.md) |
| the action Restore an archived review table (`legal-review-table.restore`) | legal-review-watched-folder.notice-changes | [open](../../answers/legal-review-watched-folder-notice-changes.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: the one test the folder's rules share, who sees its marks and its bar, is the table's
legal-review-table.c.may-change-documents.

## 9. Always-true rules

### Which folders are watched

#### legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder · Documents added from a folder make the table remember it
**When** documents are added to a table from a SharePoint, Google Drive, OneDrive or Dropbox folder, **the system shall** have the table remember that folder and watch it while the table is Active when the whole folder was brought in (picked in the picker, or named in words with all its files added); a folder from which only some files were brought in, by their names, is not watched.

```rule
id: legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder
ears: event
uses: [legal-review-watched-folder.f.folder, legal-review-watched-folder.f.table]
cases: []
states: [legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.renewals-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "When documents are added from a **SharePoint or Google Drive folder**, the table **remembers the folder** and keeps watching it while the table is Active (13.5)."
  - pm:request-2026-11-30-review-tables.md "So basically for Google Drive and Sharepoint, the only way to match user queries is via the name f the file and  folders, so agent should fetch via that only. Only in case of folders bought in, we should watch that folder for ny new updates / changes in the folder"
  - pm:request-2026-11-30-review-tables.md "folder match = SharePoint/Drive matched by file and folder names only; a folder is watched only when the whole folder is brought in"
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.renewals-folder
rules: [legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder]
case: n/a: an always-true rule, not a case
states: [legal-review-watched-folder.s.watching]
given:
  - Grace picks the folder "Renewals" in the Google Drive picker
when: its 12 PDFs become rows
then:
  - the table watches "Renewals" from then on
proof: none
```

#### legal-review-watched-folder.r.the-table-remembers-the-folders · The table remembers every folder it fetched from
**The system shall** keep, for each table, every SharePoint, Google Drive, OneDrive or Dropbox folder it fetched documents from, each watched on its own.

```rule
id: legal-review-watched-folder.r.the-table-remembers-the-folders
ears: ubiquitous
uses: [legal-review-watched-folder.f.table]
cases: []
states: []
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.two-folders]
sources:
  - pm:request-2026-11-30-review-tables.md "P1/Q1 No list of watched folders. The table remembers the folders it fetched from."
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.two-folders
rules: [legal-review-watched-folder.r.the-table-remembers-the-folders]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace added documents from a SharePoint folder last week and from a Google Drive folder today
when: a new file lands in each
then:
  - the table counts both towards "2 new"
proof: none
```

#### legal-review-watched-folder.r.while-table-active-sharepoint-google-drive · Each folder is watched while its table is Active
**While** a table is Active, **the system shall** watch each SharePoint, Google Drive, OneDrive or Dropbox folder it took documents from.

```rule
id: legal-review-watched-folder.r.while-table-active-sharepoint-google-drive
ears: state
uses: [legal-review-watched-folder.f.watching, legal-review-table.f.status]
cases: []
states: [legal-review-watched-folder.s.watching, legal-review-table.s.active]
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.active-is-watched]
sources:
  - pm:request-2026-11-30-review-tables.md "While a table is Active, each SharePoint or Google Drive folder it took documents from is watched."
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.active-is-watched
rules: [legal-review-watched-folder.r.while-table-active-sharepoint-google-drive]
case: n/a: an always-true rule, not a case
states: [legal-review-watched-folder.s.watching, legal-review-table.s.active]
given:
  - a table is Active and took documents from one SharePoint folder
when: a new file lands in that folder
then:
  - the folder's new file is noticed and counted
proof: none
```

#### legal-review-watched-folder.r.only-outside-service-folders-are-watched · Only SharePoint, Google Drive, OneDrive and Dropbox folders are watched
**The system shall** watch only SharePoint, Google Drive, OneDrive and Dropbox folders, never a Repository search, hand-picked files or uploads (an uploaded folder too); Repository folders, once that feature exists, are planned for later.

```rule
id: legal-review-watched-folder.r.only-outside-service-folders-are-watched
ears: ubiquitous
uses: [legal-review-watched-folder.f.provider]
cases: []
states: []
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.a-repository-search]
sources:
  - pm:request-2026-11-30-review-tables.md "Not Repository searches, not hand-picked files or uploads."
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.a-repository-search
rules: [legal-review-watched-folder.r.only-outside-service-folders-are-watched]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt made a table from a Repository search for NDAs
when: a new NDA is added to the Repository
then:
  - nothing is counted as new in his table
proof: none
```

#### legal-review-watched-folder.r.hand-picked-files-uploads-computer-documents · Hand-picked files, uploads and Repository documents are not watched
**When** files are hand-picked, uploaded from the computer or added from the Repository, **the system shall** watch nothing for them.

```rule
id: legal-review-watched-folder.r.hand-picked-files-uploads-computer-documents
ears: event
uses: [legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.x.three-hand-picked]
sources:
  - pm:request-2026-11-30-review-tables.md "Hand-picked files, uploads from the computer and documents from the Repository are not watched."
```

```example
id: legal-review-watched-folder.x.three-hand-picked
rules: [legal-review-watched-folder.r.hand-picked-files-uploads-computer-documents]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace ticks three files, not their folder, in the SharePoint picker
when: they become rows and a fourth file lands in that folder
then:
  - no folder is watched for them
  - the fourth file is not counted as new
proof: none
```

#### legal-review-watched-folder.r.no-list-watched-folders-show-manage · There is no list of watched folders
**The system shall** show no list of watched folders and offer no way to manage them or to stop watching one; a folder is watched until its table is archived or deleted.

```rule
id: legal-review-watched-folder.r.no-list-watched-folders-show-manage
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.x.no-stop-watching]
sources:
  - pm:request-2026-11-30-review-tables.md "There is no list of watched folders to show or manage. A folder is watched until the table is archived or deleted."
  - pm:request-2026-11-30-review-tables.md "There is no list of watched folders and no Stop watching."
```

```example
id: legal-review-watched-folder.x.no-stop-watching
rules: [legal-review-watched-folder.r.no-list-watched-folders-show-manage]
case: n/a: an always-true rule, not a case
states: []
given:
  - a table watches two folders
when: Matt looks through the table's header, toolbar and menus
then:
  - nothing lists the folders
  - nothing offers Stop watching
proof: none
```

### New, changed and removed files

#### legal-review-watched-folder.r.new-files-changed-files-removed-files · Changes are noticed and shown; nothing enters until someone presses
**When** a file is added to, changed in or removed from a watched folder, **the system shall** notice and show it (legal-review-watched-folder.notice-changes), and shall change nothing in the table until someone presses Sync.

```rule
id: legal-review-watched-folder.r.new-files-changed-files-removed-files
ears: event
uses: [legal-review-watched-folder.f.new-files, legal-review-watched-folder.f.changed-files, legal-review-row.f.no-longer-in-the-folder]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.x.a-new-version]
sources:
  - pm:request-2026-11-30-review-tables.md "New files, changed files and removed files in a watched folder are noticed and shown; nothing enters or changes the table until someone presses a button."
```

```example
id: legal-review-watched-folder.x.a-new-version
rules: [legal-review-watched-folder.r.new-files-changed-files-removed-files]
case: n/a: an always-true rule, not a case
states: []
given:
  - a file already a row gets a new version in its folder
when: the change is noticed
then:
  - Sync shows on the toolbar of the table
  - the row's answers stay as they were until someone presses Sync
proof: none
```

#### legal-review-watched-folder.r.nothing-enters-by-itself · Nothing is added or changed by itself
**The system shall** add or change nothing in a table from its watched folders by itself: new files become rows, and changed files are read again, only when a person presses Sync.

```rule
id: legal-review-watched-folder.r.nothing-enters-by-itself
ears: ubiquitous
uses: [legal-review-row.add-from-watched-folders, legal-review-reading.update-changed-files]
cases: []
states: []
status: decided
decision: dec.2026-12-02.sync-replaces-the-watched-folder-bar
questions: []
examples: [legal-review-watched-folder.x.three-wait]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing is added or changed by itself."
  - pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept."
```

```example
id: legal-review-watched-folder.x.three-wait
rules: [legal-review-watched-folder.r.nothing-enters-by-itself]
case: n/a: an always-true rule, not a case
states: []
given:
  - three new files are in a watched folder
when: a day passes and no one presses a button
then:
  - the table has no new rows
  - Sync still reads Sync 3 new documents, and the list still shows 3 new beside the table's name
proof: none
```

#### legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents · The marks and Sync show only to who may add documents
**The system shall** show the watched-folder marks on the list beside the name, and Sync on the table's toolbar, only to the owner, Edit and Legal Admins (legal-review-table.c.may-change-documents).

```rule
id: legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents
ears: ubiquitous
uses: [legal-review-table.c.may-change-documents]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.x.nina-sees-no-sync]
sources:
  - pm:request-2026-11-30-review-tables.md "The marks show on the list beside the name (7.1), and in the table as a bar above the grid, for the owner, Edit and Legal Admins only:"
  - pm:request-2026-12-02-review-tables-new-design.md "beside a table's name."
```

```example
id: legal-review-watched-folder.x.nina-sees-no-sync
rules: [legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents]
case: who-may
states: []
given:
  - a watched folder has 3 new files; Grace has Edit and Nina has Review
when: each opens the table
then:
  - Grace sees Sync on the toolbar, reading Sync 3 new documents
  - Nina sees no Sync
proof: none
```

#### legal-review-watched-folder.r.the-bar-words · The bar's words and buttons (removed)
Removed on 2026-12-02: the bar above the grid went, and Sync replaced it (dec.2026-12-02.sync-replaces-the-watched-folder-bar).
Sync's words are legal-review-row.add-from-watched-folders.r.sync-shows-its-count.

```rule
id: legal-review-watched-folder.r.the-bar-words
ears: ubiquitous
uses: [legal-review-watched-folder.f.new-files, legal-review-watched-folder.f.changed-files]
cases: [figures]
states: []
status: removed
decision: dec.2026-12-02.sync-replaces-the-watched-folder-bar
questions: []
examples: []
sources:
  - pm:request-2026-11-30-review-tables.md "3 new files in the folders this table uses."
  - pm:request-2026-12-02-review-tables-new-design.md "bar goes."
```

#### legal-review-watched-folder.r.onedrive-and-dropbox-folders · OneDrive and Dropbox folders are watched
**When** a person picks a folder in the OneDrive or Dropbox picker, **the system shall** watch it as a SharePoint or Google Drive folder is watched: its new, changed and removed files are noticed while the table is Active, and Sync brings them in.

```rule
id: legal-review-watched-folder.r.onedrive-and-dropbox-folders
ears: event
uses: [legal-review-watched-folder.f.provider, legal-review-watched-folder.f.folder]
cases: []
states: []
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.a-dropbox-folder]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.a-dropbox-folder
rules: [legal-review-watched-folder.r.onedrive-and-dropbox-folders]
case: n/a: a folder of a newly watched provider, not a case
states: []
given:
  - Grace adds the Dropbox folder "Vendor NDAs" to "Supplier renewals"; a new NDA lands in it the next day
when: she opens the list
then:
  - "Supplier renewals" shows 1 new, and Sync reads Sync 1 new document
proof: none
```

#### legal-review-watched-folder.r.archived-tables-stop-watching · Archived tables stop watching; Restore starts again
**While** a table is Archived, **the system shall** not watch its folders, and **when** it is restored, **the system shall** watch them again and show the files that arrived meanwhile as new.

```rule
id: legal-review-watched-folder.r.archived-tables-stop-watching
ears: complex
uses: [legal-review-watched-folder.f.watching]
cases: []
states: [legal-review-watched-folder.s.paused, legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.x.two-arrived-meanwhile]
sources:
  - pm:request-2026-11-30-review-tables.md "Archived tables stop watching; Restore starts again, and any files that arrived meanwhile show as new."
```

```example
id: legal-review-watched-folder.x.two-arrived-meanwhile
rules: [legal-review-watched-folder.r.archived-tables-stop-watching]
case: n/a: an always-true rule, not a case
states: [legal-review-watched-folder.s.paused, legal-review-table.s.archived]
given:
  - Matt archived a table on 1 Nov; two files landed in its folder on 5 Nov
when: he restores it on 10 Nov
then:
  - the list shows 2 new beside the table's name, and Sync reads Sync 2 new documents
proof: none
```

#### legal-review-watched-folder.r.a-folder-picked-again-is-watched-once · A folder picked again stays one watched folder
**When** a SharePoint, Google Drive, OneDrive or Dropbox folder that a table already watches is picked again for that table, **the system shall** keep it one watched folder, and add its files again as rows, as the same file added twice makes two rows (legal-review-row.r.same-file-can-added-twice-makes).

```rule
id: legal-review-watched-folder.r.a-folder-picked-again-is-watched-once
ears: event
uses: [legal-review-watched-folder.f.folder, legal-review-watched-folder.f.table]
cases: [same-time]
states: [legal-review-watched-folder.s.watching]
level: edge
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.renewals-picked-again]
sources:
  - pm:request-2026-11-30-review-tables.md "The table remembers the folders it fetched from."
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.renewals-picked-again
rules: [legal-review-watched-folder.r.a-folder-picked-again-is-watched-once]
case: same-time
states: [legal-review-watched-folder.s.watching]
given:
  - "Supplier renewals" watches the SharePoint folder Renewals 2027, whose 12 PDFs are rows
when: Matt picks Renewals 2027 again in Add files
then:
  - the 12 files are added again, as 12 more rows
  - the table still watches Renewals 2027 once: a new file dropped there counts once towards "1 new"
  - read back: Matt reloads the table; it has 24 rows from the folder, and the list row shows "1 new" after the next drop
proof: none
```

#### legal-review-watched-folder.r.a-gone-folder-changes-nothing · A folder that is gone changes nothing already in the table
**If** a watched folder is deleted in SharePoint, Google Drive, OneDrive or Dropbox, or the company connection loses access to it, **then the system shall** change nothing in the table: each row that came from it keeps its answers and reads No longer in the folder (legal-review-row.f.no-longer-in-the-folder), and nothing new is counted for it.

```rule
id: legal-review-watched-folder.r.a-gone-folder-changes-nothing
ears: unwanted
uses: [legal-review-watched-folder.f.folder, legal-review-row.f.no-longer-in-the-folder, legal-review-watched-folder.f.new-files]
cases: [deleted-link]
states: [legal-review-watched-folder.s.watching]
level: edge
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-watched-folder.x.renewals-folder-deleted]
sources:
  - pm:request-2026-11-30-review-tables.md "**Removed file** (no longer in the folder): its row stays, and its name shows"
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

```example
id: legal-review-watched-folder.x.renewals-folder-deleted
rules: [legal-review-watched-folder.r.a-gone-folder-changes-nothing]
case: deleted-link
states: [legal-review-watched-folder.s.watching]
given:
  - "Supplier renewals" watches Renewals 2027, whose 12 PDFs are rows with answers
when: someone deletes Renewals 2027 in SharePoint
then:
  - the 12 rows stay with every answer, each reading No longer in the folder under its name
  - the list row shows no new or changed mark for the folder
  - read back: Grace reopens the table; the 12 rows and their answers are there, marked No longer in the folder
proof: none
```

## 10. Actions
The folder's one action is the watcher's notice, and it is not built (`ours: no-code-yet`). The other
rows below are actions of other things that make, pause, restart or empty a folder.

| verb | action | source |
|---|---|---|
| create | legal-review-row.add-from-a-folder-service | pm:request-2026-11-30-review-tables.md "picking a folder adds every PDF, DOC and DOCX in it and **watches** it (13.5)." |
| update | legal-review-watched-folder.notice-changes | pm:request-2026-11-30-review-tables.md "New files, changed files and removed files in a watched folder are noticed and shown" |
| add its new files, on Sync | legal-review-row.add-from-watched-folders | pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." |
| read its changed files again, on the same Sync | legal-review-reading.update-changed-files | pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." |
| pause | legal-review-table.archive | pm:request-2026-11-30-review-tables.md "Archived tables stop watching;" |
| watch again | legal-review-table.restore | pm:request-2026-11-30-review-tables.md "Restore starts again, and any files that arrived meanwhile show as new." |
| delete | n/a: there is no Stop watching; a folder goes only with its table | pm:request-2026-11-30-review-tables.md "There is no list of watched folders and no Stop watching." |
| archive | n/a: a folder has no archive of its own; it pauses with its table (legal-review-watched-folder.s.paused) | pm:request-2026-11-30-review-tables.md "Archived tables stop watching;" |
| restore | n/a: a folder has no archive of its own; its table's Restore watches it again | pm:request-2026-11-30-review-tables.md "Restore starts again, and any files that arrived meanwhile show as new." |
| move | n/a: a folder belongs to one table and never moves | pm:request-2026-11-30-review-tables.md "The table remembers the folders it fetched from." |
| copy | n/a: a duplicate watches its original's folders, with its marks at zero (legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders) | pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| merge | n/a: folders are never merged; a folder picked twice stays one watched folder (legal-review-watched-folder.r.a-folder-picked-again-is-watched-once) | pm:request-2026-11-30-review-tables.md "There is no list of watched folders and no Stop watching." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-watched-folder.history.none | legal-review-watched-folder.notice-changes | none: noticing a change writes no history, audit, activity or log row; the request names no History for a folder | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | pm:request-2026-11-30-review-tables.md "New files, changed files and removed files in a watched folder are noticed and shown" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-watched-folder.keep.with-its-table | A watched folder is kept as long as its table: paused while the table is archived, and gone at once and for good when the table is deleted (legal-review-table.delete.r.what-else-goes-with-the-table). Nothing else removes one, and it holds no personal field | n/a: no duty on the goals page names a watched folder | pm:request-2026-11-30-review-tables.md "A folder is watched until the table is archived or deleted." |

## 13. Conflicts
None: no two sources disagree on a watched folder. The decisions log's P1/Q1 says Update re-reads
with verified answers kept; the description's later Update is a re-run in which a verified or
hand-edited answer that reads differently waits for Accept or Reject. The 2 Dec 2026 request says both
for Sync: verified answers are kept, and a re-run that differs from one still offers Accept or Reject
(legal-review-reading.update-changed-files).

## 14. Open questions

```question
id: q.legal-review-watched-folder-on-duplicate
blocks: [legal-review-watched-folder.l.table, legal-review-row.l.watched-folder]
ask: A table that watches folders is duplicated. Does the copy watch the same folders?
options: [yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero | no: the copy's rows are plain rows and nothing is watched for it]
recommended: yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero
default_if_no_answer: yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, watches too (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the copy watches the same folders, its rows keep their folder, and its marks start at zero, carried into legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders
```

```question
id: q.legal-review-watched-folder-the-folder-is-gone
blocks: [legal-review-watched-folder.f.folder]
ask: A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do?
options: [nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted | the table shows a note that a folder can't be reached, and the rows stay as they are | the folder is forgotten and its rows become plain rows]
recommended: nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted
default_if_no_answer: nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 9 of the open-question groups, given for every question of the group (owner rule: a watched folder counts only what could become a row, the PDF, DOC and DOCX files directly in it, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table); for this question it means the recommended option: nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted, carried into legal-review-watched-folder.f.folder, and legal-review-watched-folder.r.a-gone-folder-changes-nothing
```

```question
id: q.legal-review-watched-folder-picked-twice
blocks: [legal-review-watched-folder.f.folder]
ask: The same SharePoint or Google Drive folder is picked again for a table that already watches it. Is it watched twice?
options: [no: it stays one watched folder; its files are added again as rows, as the same file twice is | yes: each pick is watched on its own]
recommended: no: it stays one watched folder; its files are added again as rows, as the same file twice is
default_if_no_answer: no: it stays one watched folder; its files are added again as rows, as the same file twice is
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 9 of the open-question groups, given for every question of the group (owner rule: a watched folder counts only what could become a row, the PDF, DOC and DOCX files directly in it, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table); for this question it means the recommended option: no: it stays one watched folder; its files are added again as rows, as the same file twice is, carried into legal-review-watched-folder.f.folder, and legal-review-watched-folder.r.a-folder-picked-again-is-watched-once
```
