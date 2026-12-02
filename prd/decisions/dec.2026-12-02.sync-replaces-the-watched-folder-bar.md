---
id: dec.2026-12-02.sync-replaces-the-watched-folder-bar
kind: decision
title: A toolbar Sync replaces the watched-folder bar
status: agreed
---

# A toolbar Sync replaces the watched-folder bar

## 1. Question
New and changed files in a table's folders showed in a bar (N new files … Add and read them; 1 file has changed. Update). The new design has a toolbar Sync. Which?

## 2. Choice

```decision
id: dec.2026-12-02.sync-replaces-the-watched-folder-bar
question: New and changed files in a table's folders showed in a bar (N new files … Add and read them; 1 file has changed. Update). The new design has a toolbar Sync. Which?
options: [the toolbar Sync (Sync N new documents) adds the new files and reads the changed ones again, keeping verified answers; the bar goes; the list keeps the N new mark | keep the bar]
chosen: the toolbar Sync (Sync N new documents) adds the new files and reads the changed ones again, keeping verified answers; the bar goes; the list keeps the N new mark
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "**Sync replaces the watched-folder bar.**" and pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." and pm:request-2026-12-02-review-tables-new-design.md "bar goes." and pm:request-2026-12-02-review-tables-new-design.md "The list keeps the".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-tables-list.scope.table, feat.review-table-documents.scope.sync, feat.review-table-screen.scope.toolbar, legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun, legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync, legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column, legal-review-row.add-from-watched-folders.r.sync-shows-its-count, legal-review-row.add-from-watched-folders.r.sync-with-nothing-new, screen.review-table.watched-bar-add, screen.review-table.watched-bar-update, word.watched-folder, actor.folder-watcher, legal-review-reading.update-changed-files.t.sync-reads-changed-files, legal-review-reading.update-changed-files~legal-review-reading.l.columns, legal-review-reading.update-changed-files~legal-review-reading.l.rows, legal-review-reading.update-changed-files~legal-review-reading.l.started-by, legal-review-reading.update-changed-files~legal-review-reading.l.table, legal-review-row.add-from-watched-folders.t.sync-n-new-documents, legal-review-row.add-from-watched-folders~legal-review-reading.l.rows, legal-review-row.add-from-watched-folders~legal-review-row.l.table, legal-review-row.add-from-watched-folders~legal-review-row.l.watched-folder]
may_change_if: people want to add new files without re-reading changed ones
```

## 3. Why
One press runs legal-review-row.add-from-watched-folders and legal-review-reading.update-changed-files. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
