---
id: kind.legal-review-source
kind: kinds
title: Where a review-table document came from
of: legal-review-row.f.source
closed: yes
status: draft
---

# Where a review-table document came from

## 1. What the list is
The six places a row's document can come from, stored on the row in `source` (legal-review-row.f.source).
It is set once, when the row is added, and never changed; it says where the file is read from. On the table's
Add files menu, Upload files and Upload folder both give `upload`, and Add from Repository, SharePoint, Google
Drive, OneDrive and Dropbox give the others (dec.2026-12-02.add-files-has-seven-ways); the Create page's
+ menu holds two, Upload files and Add from Repository (dec.2026-12-03.the-create-pages-plus-menu-has-two-items); the chat adds documents from the Repository or from files sent to it. A duplicated
table copies its rows with their sources (legal-review-table.duplicate). Since dec.2026-12-02.the-source-column-is-back
the list's Source column names every way a table's documents came in, each by its word in the "Source column"
part of its label below, in the order first used (for example Uploaded, SharePoint), and never Mixed; the
source is still not shown in the document view or in an export.

The list is closed: the 30 Nov request named its sources in its sections N2 and C3, and the 2 Dec request adds
OneDrive and Dropbox. Files from the computer, SharePoint, Google Drive, OneDrive or Dropbox stay in the table
only and never go into the Repository (legal-review-row.add-from-the-computer). A SharePoint, Google Drive, OneDrive or Dropbox
folder is watched (legal-review-watched-folder), and so is a OneDrive or Dropbox folder (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched); hand-picked files, uploads (an uploaded folder too) and
Repository documents are not. Without a company connection the SharePoint and Google Drive items are off, and the
platform team connects them (legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off,
dec.2026-11-30.an-unconnected-folder-source-shows-off); OneDrive and Dropbox then show off too,
reading Connect … in Settings. Intake documents, iManage, Box and Repository folders
as sources are planned for later; the Vault is later too. The four folder services reach outside the app through
the company's connection. Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-source.upload | `upload` | Upload files or Upload folder — from the computer's own file or folder chooser, several files at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only. Source column: Uploaded | planned | legal-review-row.add-from-the-computer | n/a: the row holds its own copy of the file (legal-review-row.f.file), not an id | no | n/a: a source is not a trigger | pm:request-2026-11-30-review-tables.md "**Upload files** — the computer's own file chooser, several files at once." · pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." · pm:request-2026-11-30-review-tables.md "N2 Sources: Upload, Repository (Vault), SharePoint, Google Drive." |
| kind.legal-review-source.repository | `repository` | Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository | planned | legal-review-row.add-from-the-repository or legal-review-row.add-from-chat | legal-review-row.f.repository-document (legal-review-row.l.repository-document) | no | n/a: a source is not a trigger | pm:request-2026-11-30-review-tables.md "Tick the documents to add. Each one becomes a row, read for every column." · pm:request-2026-11-30-review-tables.md "The Repository picker lists only what the person may open there." |
| kind.legal-review-source.sharepoint | `sharepoint` | SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: SharePoint | planned | legal-review-row.add-from-a-folder-service or legal-review-row.add-from-watched-folders | legal-review-row.f.watched-folder and legal-review-row.f.folder-item, for a file from a watched folder | yes | n/a: a source is not a trigger; new and changed files in its folder are noticed by legal-review-watched-folder.notice-changes | pm:request-2026-11-30-review-tables.md "**SharePoint** and **Google Drive** — each in its own native picker, through the company's connection." · pm:request-2026-11-30-review-tables.md "picking a folder adds every PDF, DOC and DOCX in it and **watches** it (13.5)." |
| kind.legal-review-source.google-drive | `google-drive` | Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only. Source column: Google Drive | planned | legal-review-row.add-from-a-folder-service or legal-review-row.add-from-watched-folders | legal-review-row.f.watched-folder and legal-review-row.f.folder-item, for a file from a watched folder | yes | n/a: a source is not a trigger; new and changed files in its folder are noticed by legal-review-watched-folder.notice-changes | pm:request-2026-11-30-review-tables.md "C3 Sources: Repository, this computer, SharePoint, Google Drive, each in its own picker." · pm:request-2026-11-30-review-tables.md "Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository." |
| kind.legal-review-source.onedrive | `onedrive` | OneDrive — files or a folder picked in OneDrive's own picker (actor.onedrive-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: OneDrive | planned | legal-review-row.add-from-a-folder-service or legal-review-row.add-from-watched-folders | legal-review-row.f.watched-folder and legal-review-row.f.folder-item, for a file from a watched folder | yes | n/a: a source is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." |
| kind.legal-review-source.dropbox | `dropbox` | Dropbox — files or a folder picked in Dropbox's own picker (actor.dropbox-picker), through the company's connection (dec.2026-12-01.the-drives-are-the-organizations-connections); a folder adds every PDF, DOC and DOCX in it, and the folder is watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). The file is kept in the table only. Source column: Dropbox | planned | legal-review-row.add-from-a-folder-service or legal-review-row.add-from-watched-folders | legal-review-row.f.watched-folder and legal-review-row.f.folder-item, for a file from a watched folder | yes | n/a: a source is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." |

## 3. Open questions
None of its own. The files of SharePoint, Google Drive, OneDrive and Dropbox rows are the table's own copy in the app's file storage
(dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy), on legal-review-row.
