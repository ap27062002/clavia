---
id: tasks.legal-review-column-discard-preview
kind: tasks
slice: slice.legal-review-column-discard-preview
change: chg.2026-12-04.legal-review-column-discard-preview
planned_by: loop-lb-1883
status: draft
---

# Tasks: slice.legal-review-column-discard-preview

This is a build-only slice on the frontend: `chg.md` changes three rows that already exist and adds none, and
every row keeps its book text, so `plan-tasks`' `start.py` has no added row and no proof row agreed for a new
one. The plan is the same shape the merged build-only slice `slice.legal-review-column-preview` uses, one row per
piece of the change. One data module, one screen file and their tests: all of it lands in one worktree and one
pull request.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/data/reviewTables.ts`: add one discard beside `discardPreviewColumns` — `discardPreviewColumn(tableId, columnId)` — that takes the one preview column with its answers and comments out, writes the table's history line, returns whether it went, and writes no `RemovedColumn` (no Undo); a column that is not a preview is refused | UI | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | n/a: build-only slice, no proof row is written by this ticket | this PR |
| task.2 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: `doRemoveColumn` branches on `column.preview` — a preview column goes through the one-column discard and says "Removed the preview of <name>" with no Undo, any other column keeps `removeColumn` and its 10-second Undo; the words have one home beside the toolbar's "Discarded the preview" | UI | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu, legal-review-column.discard-preview.t.removed-the-preview | n/a: build-only slice | this PR |
| task.3 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: × on the column card discards a preview column (closes the card and takes the column out) while any other column's × only closes the card; × and the menu's Delete column are off while that column's 5 rows are still being read, as the toolbar's Discard is | UI | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu, legal-review-column.discard-preview.k.input-while-busy | n/a: build-only slice | this PR |
| task.4 | `app/src/data/reviewTables.test.ts` and `app/src/clavia/reviewTables/ReviewTableScreen.dom.test.ts`: the store's one-column discard (the column, its 5 answers and its comments go, another preview column stays, no `RemovedColumn`), and the screen's × and Delete column (the message "Removed the preview of <name>", no Undo, off while the 5 rows are read, an ordinary column's × still only closes) | UI | all rows of cases.md, through tasks 1 to 3 | n/a: build-only slice | this PR |

## Not run
None: this slice builds no backend item (`backend/` is untouched, the store is sample data in the app), so no
task waits on UnifyApps Headless, a tenant, or a Studio case.
