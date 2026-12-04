---
id: dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy
kind: decision
title: A file added to a review table from outside is the table's own copy in the app's file storage; a Repository row links its document
status: agreed
---

# A file added to a review table from outside is the table's own copy in the app's file storage; a Repository row links its document

## 1. Question
Where does a file added to a review table from the computer, SharePoint or Google Drive live, and how is a Repository document's row read?

## 2. Choice

```decision
id: dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy
question: Where does a file added to a review table from the computer, SharePoint or Google Drive live, and how is a Repository document's row read?
options: [outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is (recommended) | every file, the Repository's too, copied into the table's own storage | outside files read straight from SharePoint or Google Drive each time, with no copy kept]
chosen: outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-03, answering q.legal-review-row-file-store (an engineering question he answered so the build is not blocked): pm:answers.md "outside files: the table's own copy in the app's file storage, never the Repository, erased with the row or the table; a Repository row: a link to the Repository document, read where it is"
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: [q.legal-review-row-file-store]
changes: [legal-review-row.f.file, legal-review-row.f.source, legal-review-row.f.repository-document, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-row.keep.until-removed]
may_change_if: a firm refuses to have its SharePoint or Google Drive files copied out of their own system
```

## 3. Why
He took the recommended option. dec.2026-11-30.files-added-to-a-table-stay-in-the-table said what people see; this says how it is stored. Each uploaded or folder-service file becomes one copy owned by the table, kept in the app's file storage and gone when its row or table goes. A Repository row holds only a link and reads the document where it is, so the Repository's own keep and erase rules stay in charge of it.

**What it costs.** Outside files are copied, so a copy of a firm's file lives in the app until the row goes; a changed file in a watched folder is copied again when it is updated (legal-review-reading.update-changed-files). A Repository row depends on its document still being there (q.legal-review-row-repository-document-gone).

**Who decided.** The question was the engineering team's (`who: [engineering]`). Hitansh Chandra answered it for the PM team so the build is not blocked.
