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
The four places a row's document can come from, stored on the row in `source` (legal-review-row.f.source).
It is set once, when the row is added, and never changed; it says where the file is read from. The same
four sources are on the table's Add files menu and on the Create page's + menu; the chat adds documents
from the Repository or from files sent to it. A duplicated table copies its rows with their sources
(legal-review-table.duplicate). The source is never shown on the list, in the document view or in an
export (N2).

The list is closed: the request names the sources in its sections N2 and C3. Files from the computer, SharePoint or Google
Drive stay in the table only and never go into the Repository (legal-review-row.add-from-the-computer). Only a SharePoint or
Google Drive folder is watched (legal-review-watched-folder); hand-picked files, uploads and Repository
documents are not. Without a company connection the SharePoint and Google Drive items are off, and the
platform team connects them (legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off,
dec.2026-11-30.an-unconnected-folder-source-shows-off). Intake documents and Repository folders as sources
are planned for later. SharePoint and Google Drive reach outside the app through the company's connection.
Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-source.upload | `upload` | Upload files — from the computer's own file chooser, several at once, or dragged onto the table; files sent in the chat too. PDF, DOC and DOCX only; the file is kept in the table only | planned | legal-review-row.add-from-the-computer | n/a: the row holds its own copy of the file (legal-review-row.f.file), not an id | no | n/a: a source is not a trigger | pm:request-2026-11-30-review-tables.md "**Upload files** — the computer's own file chooser, several files at once." · pm:request-2026-11-30-review-tables.md "N2 Sources: Upload, Repository (Vault), SharePoint, Google Drive." |
| kind.legal-review-source.repository | `repository` | Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is | planned | legal-review-row.add-from-the-repository or legal-review-row.add-from-chat | legal-review-row.f.repository-document (legal-review-row.l.repository-document) | no | n/a: a source is not a trigger | pm:request-2026-11-30-review-tables.md "Tick the documents to add. Each one becomes a row, read for every column." · pm:request-2026-11-30-review-tables.md "The Repository picker lists only what the person may open there." |
| kind.legal-review-source.sharepoint | `sharepoint` | SharePoint — files or a folder picked in SharePoint's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only | planned | legal-review-row.add-from-a-folder-service or legal-review-row.add-from-watched-folders | legal-review-row.f.watched-folder and legal-review-row.f.folder-item, for a file from a watched folder | yes | n/a: a source is not a trigger; new and changed files in its folder are noticed by legal-review-watched-folder.notice-changes | pm:request-2026-11-30-review-tables.md "**SharePoint** and **Google Drive** — each in its own native picker, through the company's connection." · pm:request-2026-11-30-review-tables.md "picking a folder adds every PDF, DOC and DOCX in it and **watches** it (13.5)." |
| kind.legal-review-source.google-drive | `google-drive` | Google Drive — files or a folder picked in Google Drive's own picker, through the company's connection; a folder adds every PDF, DOC and DOCX in it and is watched. The file is kept in the table only | planned | legal-review-row.add-from-a-folder-service or legal-review-row.add-from-watched-folders | legal-review-row.f.watched-folder and legal-review-row.f.folder-item, for a file from a watched folder | yes | n/a: a source is not a trigger; new and changed files in its folder are noticed by legal-review-watched-folder.notice-changes | pm:request-2026-11-30-review-tables.md "C3 Sources: Repository, this computer, SharePoint, Google Drive, each in its own picker." · pm:request-2026-11-30-review-tables.md "Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository." |

## 3. Open questions
None of its own. Where the files of SharePoint and Google Drive rows are kept is q.legal-review-row-file-store,
on legal-review-row.
