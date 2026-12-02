---
id: dec.2026-11-30.only-pdf-doc-and-docx-become-rows
kind: decision
title: Home still takes any file type; only PDF, DOC and DOCX become rows of a review table
status: agreed
---

# Home still takes any file type; only PDF, DOC and DOCX become rows of a review table

## 1. Question
Files sent on Home: any type, or PDF, DOC and DOCX only?

## 2. Choice

```decision
id: dec.2026-11-30.only-pdf-doc-and-docx-become-rows
question: Files sent on Home: any type, or PDF, DOC and DOCX only?
options: [Home’s box keeps taking any type; when Clavia makes a review table from what was sent, only PDF, DOC and DOCX become rows and Clavia says how many other files it left out; the Create page and the table’s Add files refuse other types | the request wins everywhere: Home’s box refuses other types too]
chosen: Home’s box keeps taking any type; when Clavia makes a review table from what was sent, only PDF, DOC and DOCX become rows and Clavia says how many other files it left out; the Create page and the table’s Add files refuse other types
reason: Hitansh Chandra at the plan check, 2026-11-30: pm:request-2026-11-30-review-tables.md "Rows only (Recommended)": Home still takes any type; only PDF, DOC and DOCX become rows. dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling stands for Home’s box.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types, legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows, legal-review-row.upload-a-better-copy.r.another-type-is-refused, legal-review-row.add-as-rows.r.only-pdf-doc-and-docx, feat.review-table-start.scope.documents-sent, feat.review-table-documents.scope.file-types-and-scans, legal-review-table.start-from-sent-documents.t.files-left-out, legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new, legal-review-table.start-from-sent-documents.t.added-n-documents-to]
may_change_if: review tables read other file types
```

## 3. Why
What a send accepts is a one-way door. The card's Add to <table>, for documents sent in a chat that holds a table, follows the same choice: only PDF, DOC and DOCX become rows, and the Added message counts them (legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new). What happens when no file sent can be a row is open (legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row). The exact words for the files left out are q.legal-review-table-files-left-out-words on legal-review-table/start-from-sent-documents.md.
