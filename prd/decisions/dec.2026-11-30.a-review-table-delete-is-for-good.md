---
id: dec.2026-11-30.a-review-table-delete-is-for-good
kind: decision
title: Deleting a review table asks first, and has no Undo
status: agreed
---

# Deleting a review table asks first, and has no Undo

## 1. Question
Deleting a table: the design deleted with Undo. Keep the confirm, or delete at once with Undo?

## 2. Choice

```decision
id: dec.2026-11-30.a-review-table-delete-is-for-good
question: Deleting a table: the design deleted with Undo. Keep the confirm, or delete at once with Undo?
options: [a) delete at once, with Undo for 10 seconds; b) keep the confirm, and no Undo]
chosen: b) keep the confirm, and no Undo
reason: Hitansh Chandra, round 7 in chat, 2026-11-30: pm:request-2026-11-30-review-tables.md "S4 Delete: option b) Keep the confirm, and no Undo." A delete erases the table, its answers, comments and history for everyone, at once (pm:request-2026-11-30-review-tables.md "It can’t be undone. The documents stay where they came from.").
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-table.delete.r.asks-first-and-says-what-goes, legal-review-table.delete.r.delete-name-deletes-table-answers-comments, legal-review-table.delete.r.there-is-no-undo, legal-review-table.delete.r.name-deleted-no-undo-table-leaves, canvas.l.review-table, feat.review-table-lifecycle.scope.delete, legal-review-chat.keep.as-its-conversation, legal-review-chat.l.open-table, legal-review-column.l.table, legal-review-row.l.table, legal-review-table.delete.t.delete-dialog, legal-review-table.delete.t.deleted, legal-review-table.delete~legal-review-chat.l.open-table, legal-review-table.delete~legal-review-column.l.table, legal-review-table.delete~legal-review-row.l.table, legal-review-table.delete~legal-review-row.s.assigned, legal-review-table.delete~legal-review-table.l.chat, legal-review-table.delete~canvas.l.review-table]
may_change_if: people lose work to deletes they did not mean
```

## 3. Why
Deleting data is a one-way door, decided by the person. The delete page asks, in q.legal-review-table-delete-erases-added-files, which of the table’s own pieces go with it.
