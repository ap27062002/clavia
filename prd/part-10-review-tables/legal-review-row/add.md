---
id: legal-review-row.add
kind: action
thing: legal-review-row
verb: create
title: Add documents to a review table from the computer or the Repository
feature: feat.review-table-documents.scope.after-picking
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-add-files-menu.upload-files, screen.review-table.drop-files, screen.review-repository-picker.add, screen.review-create-page.send]
started_by: [legal-review-table.start-from-sent-documents, legal-review-table.start-from-a-search, legal-review-table.duplicate, legal-review-row.add-from-chat]
touches: [legal-review-row.l.table, legal-review-row.l.repository-document, legal-review-row.l.added-by, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.table, legal-review-row.f.name, legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.source, legal-review-row.f.repository-document, legal-review-row.f.position, legal-review-row.f.added-on, legal-review-row.f.added-by]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-repository-document, legal-review-column]
ours: no-code-yet
status: removed
old_ids: []
---

# Add documents to a review table from the computer or the Repository

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add.md](../../answers/legal-review-row-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-30 (chg.2026-11-30.split-row-add). It held 13 main rules, and one ticket may reach at most 10
(check R39). It is split along its triggers, grouped by where the documents come from (kind.legal-review-source): the
triggers that bring files from the computer, the triggers that bring Repository documents, and the rules every
add shares, with the duplicate and the Create page's Send. Every
rule, example, case row, ripple row, part-way row, screen text row and question moved to one of these, under the
new action's id:

- legal-review-row.add-from-the-computer: files from the computer: Upload files, files dropped on the table (screen.review-add-files-menu.upload-files, screen.review-table.drop-files), and files sent in the chat (legal-review-table.start-from-sent-documents); kind.legal-review-source.upload.
- legal-review-row.add-from-the-repository: documents from the Repository: Add N rows in Add from Repository (screen.review-repository-picker.add), a search start (legal-review-table.start-from-a-search) and a chat add (legal-review-row.add-from-chat); kind.legal-review-source.repository.
- legal-review-row.add-as-rows: what every add does once the documents are picked (feat.review-table-documents.scope.after-picking); a duplicate (legal-review-table.duplicate) and the Create page's Send (screen.review-create-page.send) start it.

What the page said before it was split:

The owner, an Edit person or a Legal Admin adds documents to a review table: files from the
computer (Upload files, or dragged onto the table) or signed documents from the Repository picker
("Add from Repository"). Each document becomes one row at the end of the table, and every column the
table already has is read for the new rows only (legal-review-reading.start). The table's starts and a
duplicate add their rows through this action too, and so does a confirmed chat add
(legal-review-row.add-from-chat). SharePoint and Google Drive picks are
legal-review-row.add-from-a-folder-service. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-review-row.add-as-rows and legal-review-row.add-from-the-repository.

## 5. People part way through
None: the page is removed. Its row moved to legal-review-row.add-as-rows.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None: its questions moved to legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository and legal-review-row.add-as-rows.
