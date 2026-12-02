---
id: dec.2026-12-02.rows-and-columns-go-at-once-with-undo
kind: decision
title: Remove from table and Delete column act at once, with Undo for 10 seconds
status: agreed
---

# Remove from table and Delete column act at once, with Undo for 10 seconds

## 1. Question
Remove from table and Remove column asked first in a dialog. The new design removes at once. Keep the dialogs, or act at once with Undo?

## 2. Choice

```decision
id: dec.2026-12-02.rows-and-columns-go-at-once-with-undo
question: Remove from table and Remove column asked first in a dialog. The new design removes at once. Keep the dialogs, or act at once with Undo?
options: [act at once, with an Undo message for 10 seconds; deleting a table still asks first and is for good | keep the dialogs]
chosen: act at once, with an Undo message for 10 seconds; deleting a table still asks first and is for good
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "Remove from table (one row or the ticked rows) and Delete column happen at once, with an Undo message that stays 10 seconds. They no longer ask first." and pm:request-2026-12-02-review-tables-new-design.md "Deleting a table still asks first and is for good".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-documents.scope.remove-rows, feat.review-table-columns.scope.remove, legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from, legal-review-row.remove.r.several-rows-go-at-once, legal-review-column.remove.r.goes-at-once-with-undo, legal-review-column.remove.r.a-mention-becomes-plain-text, legal-review-column.remove.k.confirm-first, screen.review-remove-column-dialog, screen.review-remove-rows-dialog, screen.review-remove-column-dialog.cancel, screen.review-remove-column-dialog.remove, screen.review-remove-rows-dialog.cancel, screen.review-remove-rows-dialog.remove, screen.review-column-menu.k.dialogs, screen.review-selection-bar.k.dialogs, screen.review-remove-column-dialog.k.figures, screen.review-remove-column-dialog.k.before-first-answer, screen.review-remove-column-dialog.k.loads-in-pieces, screen.review-remove-column-dialog.k.speed, screen.review-remove-column-dialog.k.how-records-open, screen.review-remove-column-dialog.k.keyboard, screen.review-remove-column-dialog.k.where-items-show, screen.review-remove-column-dialog.k.dialogs, screen.review-remove-rows-dialog.k.figures, screen.review-remove-rows-dialog.k.before-first-answer, screen.review-remove-rows-dialog.k.loads-in-pieces, screen.review-remove-rows-dialog.k.speed, screen.review-remove-rows-dialog.k.how-records-open, screen.review-remove-rows-dialog.k.keyboard, screen.review-remove-rows-dialog.k.where-items-show, screen.review-remove-rows-dialog.k.dialogs, legal-review-answer.l.column, legal-review-answer.l.row, legal-review-column.discard-preview~legal-review-column.l.mentions, legal-review-column.l.mentions, legal-review-column.remove.t.removed, legal-review-column.remove~legal-review-answer.l.column, legal-review-column.remove~legal-review-column.l.mentions, legal-review-row.keep.until-removed, legal-review-row.remove-from-chat~legal-review-answer.l.row, legal-review-row.remove.t.n-documents-removed, legal-review-row.remove.t.removed-from-the-table, legal-review-row.remove~legal-review-answer.l.row, legal-review-row.remove~legal-review-row.l.assignee, legal-review-row.remove~legal-review-row.l.repository-document, legal-review-row.remove~legal-review-row.l.table, legal-review-row.remove~legal-review-row.l.watched-folder]
may_change_if: people lose rows or columns they did not mean to remove
```

## 3. Why
Undo within 10 seconds puts the rows or the column back with their answers, comments and history. dec.2026-11-30.a-review-table-delete-is-for-good stands for deleting a whole table. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
