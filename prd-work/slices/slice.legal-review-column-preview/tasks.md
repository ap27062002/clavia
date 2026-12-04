---
id: tasks.legal-review-column-preview
kind: tasks
slice: slice.legal-review-column-preview
change: chg.2026-12-04.legal-review-column-preview
planned_by: loop-lb-1884
status: draft
---

# Tasks: slice.legal-review-column-preview

This is a build-only slice on the frontend: `chg.md` changes four rows that already exist and adds none, and
every row keeps its book text, so `plan-tasks`' `start.py` has no added row and no proof row agreed for a new
one. The plan is the same shape the merged build-only slice `slice.lb-1988-review-table-cells-and-columns`
uses, one row per piece of the change. One data module, one screen file and
their tests: all of it lands in one worktree and one pull request.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/data/reviewTables.ts`: `addColumn` takes the preview tag explicitly and defaults it off, and a preview add reads the first 5 rows of the order the screen passes in (every row when the table has 5 or fewer), records the reading, and returns the column; the Add checks (prompt required, a taken name refused, 100 columns refused with preview columns counted) hold on both paths | UI | legal-review-column.preview, legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order, legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole, legal-review-column.preview.r.preview-only-from-add-column-and-add-columns | n/a: build-only slice, no proof row is written by this ticket | this PR |
| task.2 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: the column card's **Preview** beside Add/Save, the "Reading the first 5 documents…" then "Answers are in the first 5 rows. Run it on the rest when you are happy." lines, and the table moving to the new column | UI | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order, legal-review-column.preview.t.reading-the-first-5 | n/a: build-only slice | this PR |
| task.3 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: the Add columns dialog's **Preview on 5** adds every checked draft as a preview column through the same write, closes the dialog, reads them on the same 5 and says "N columns previewed on 5 documents. Run them when you are happy." | UI | legal-review-column.preview.r.preview-on-5-from-the-dialog, legal-review-column.preview.t.n-columns-previewed | n/a: build-only slice | this PR |
| task.4 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: a preview column's cells outside the first 5 rows draw "···" with the hover "Not run yet", decided by the column's `preview` tag and the row's place in the order as drawn | UI | legal-review-column.preview.r.other-rows-show-not-run-yet, legal-review-column.preview.t.not-run-yet | n/a: build-only slice | this PR |
| task.5 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx` and `reviewTables.css`: the toolbar's one box "N columns in preview · Discard · Run all", reading "Previewing N columns…" while the 5 are read, with Discard off then; shown only to the people who may change columns | UI | legal-review-column.preview.r.while-in-preview, legal-review-column.preview.t.in-preview-box | n/a: build-only slice | this PR |
| task.6 | `app/src/data/reviewTables.test.ts` and `app/src/clavia/reviewTables/ReviewTableScreen.dom.test.ts`: the store's preview add (5 rows of the order given, 3-row table read whole, tag off by default for the chat's callers), and the screen's Preview, Preview on 5, "···" cells and the toolbar box | UI | all rows of cases.md, through tasks 1 to 5 | n/a: build-only slice | this PR |

## Not run
None: this slice builds no backend item (`backend/` is untouched, the store is sample data in the app), so no
task waits on UnifyApps Headless, a tenant, or a Studio case.