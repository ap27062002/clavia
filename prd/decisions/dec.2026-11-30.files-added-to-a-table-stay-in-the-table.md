---
id: dec.2026-11-30.files-added-to-a-table-stay-in-the-table
kind: decision
title: Files added to a review table from the computer, SharePoint or Google Drive stay in the table only
status: agreed
---

# Files added to a review table from the computer, SharePoint or Google Drive stay in the table only

## 1. Question
A file added to a review table from the computer, SharePoint or Google Drive: does it go into the Repository too?

## 2. Choice

```decision
id: dec.2026-11-30.files-added-to-a-table-stay-in-the-table
question: A file added to a review table from the computer, SharePoint or Google Drive: does it go into the Repository too?
options: [it stays in the table only and never goes into the Repository; it is also added to the Repository]
chosen: it stays in the table only and never goes into the Repository
reason: Hitansh Chandra, for the PM team, 2026-11-30: pm:request-2026-11-30-review-tables.md "they never go into the Repository." Nothing is saved back to the Repository in this version (pm:request-2026-11-30-review-tables.md "and nothing is saved back to the Repository").
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only, feat.review-table-documents.scope.after-picking]
may_change_if: the Vault or Save to Repository is built
```

## 3. Why
Where an outside file is kept is stored data. How it is kept (the table’s own copy, or a link) is q.legal-review-row-file-store, an engineering question on legal-review-row/00-about.md.
