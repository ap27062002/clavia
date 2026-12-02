---
id: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
kind: decision
title: A picked OneDrive or Dropbox folder is watched
status: agreed
---

# A picked OneDrive or Dropbox folder is watched

## 1. Question
Add files now offers OneDrive and Dropbox. When a person picks a folder there, does the table keep watching it?

## 2. Choice

```decision
id: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
question: Add files now offers OneDrive and Dropbox. When a person picks a folder there, does the table keep watching it?
options: [yes: watched like a SharePoint or Google Drive one, and Sync brings in its new and changed files | no: OneDrive and Dropbox files are taken once]
chosen: yes: watched like a SharePoint or Google Drive one, and Sync brings in its new and changed files
reason: Hitansh Chandra, for the PM team, on a question card, 2026-12-02 (round 2 of the request): pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: [q.legal-review-row-onedrive-and-dropbox-folders-watched]
changes: [feat.review-table-documents.scope.watched-folders, kind.legal-review-source.onedrive, kind.legal-review-source.dropbox, legal-review-table.archive.r.stops-watching-folders, legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder, legal-review-watched-folder.f.provider, legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched, legal-review-row.add-from-a-folder-service~legal-review-row.l.watched-folder, legal-review-row.add-from-a-folder-service~legal-review-watched-folder.l.table, legal-review-table.archive~legal-review-watched-folder.l.table, legal-review-watched-folder.l.table]
may_change_if: watching costs too much
```

## 3. Why
Watching reads an outside system for as long as the table is Active, so a person decides it. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
