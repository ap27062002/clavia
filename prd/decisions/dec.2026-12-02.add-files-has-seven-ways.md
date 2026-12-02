---
id: dec.2026-12-02.add-files-has-seven-ways
kind: decision
title: Add files has seven ways in
status: agreed
---

# Add files has seven ways in

## 1. Question
Add files had Upload files, Repository, SharePoint and Google Drive. The new design adds Upload folder, OneDrive and Dropbox. Which?

## 2. Choice

```decision
id: dec.2026-12-02.add-files-has-seven-ways
question: Add files had Upload files, Repository, SharePoint and Google Drive. The new design adds Upload folder, OneDrive and Dropbox. Which?
options: [Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox, the last four each with its own picker | keep the four]
chosen: Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox, the last four each with its own picker
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-documents.scope.add-files-menu, feat.review-table-documents.scope.intake-documents-and-more-sources, legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker, legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser, screen.review-add-files-menu, legal-review-row.add-from-a-folder-service~legal-review-row.l.table]
may_change_if: a source cannot be connected
```

## 3. Why
The PM's second round of answers settled the rest. OneDrive and Dropbox folders are watched (dec.2026-12-02.onedrive-and-dropbox-folders-are-watched), their pickers show only what the person may read (dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read). An uploaded folder brings in the PDF, DOC and DOCX directly in it (q.legal-review-row-upload-folder-what-it-takes). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
