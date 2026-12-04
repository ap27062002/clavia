---
id: tasks.lb-1986-review-tables-list-foundation
kind: tasks
slice: slice.lb-1986-review-tables-list-foundation
change: chg.2026-12-02.lb-1986-review-tables-list
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1986-review-tables-list-foundation

This is a build-only slice on the frontend: no action page is touched, so `cases.md` holds no grid row
and `plan-tasks`' `start.py` refuses for want of an agreed proof row. The plan below is the same shape
the merged build-only slice `slice.lb-1711-extract-context-hint` uses, one row per piece of the change.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The Review Tables rail item after the Repository, Legal roles only: `app/src/clavia/railNav.ts` (`ALL_NAV`, `navFor`) with its glyph in `app/src/clavia/icons.tsx`, and `railNav.test.ts`'s ordering and Legal-only cases | UI | feat.review-tables-list.scope.menu-item, screen.rail | proof.review-tables-rail-item-after-repository (to be written by write-proofs for feat.review-tables-list) | this PR |
| task.2 | The `/review-tables` route in `app/src/App.tsx`, behind `LegalOnly`, registered under the rail item | UI | screen.review-tables-list | proof.review-tables-list-opens-for-legal-roles (to be written by write-proofs for feat.review-tables-list) | this PR |
| task.3 | `app/src/data/reviewTables.ts` and `app/src/data/reviewTablesSample.ts`: the sample store with a typed async function for every read and write the later tickets need, changes kept in memory for the session and marked sample data | UI | feat.review-tables-list.scope.same-as-intake | proof.review-tables-sample-store-answers-every-call (to be written by write-proofs for feat.review-tables-list) | this PR |
| task.4 | `app/src/data/reviewTables.test.ts`: the sample module's own unit tests (the list, the counts, the who-may readings, the writes, the watcher) | UI | feat.review-tables-list.scope.same-as-intake | proof.review-tables-sample-store-answers-every-call (to be written by write-proofs for feat.review-tables-list) | this PR |
| task.5 | The list page `app/src/clavia/reviewTables/ReviewTablesListScreen.tsx` and `reviewTables.css`: the header and New review table's two-way menu, the status view with counts, the Owner menu with its search, + Add filter › Last updated, the search box, the six columns with the N new mark, the sorts, each row's ⋯ menu per role, and the empty, loading and error states, as `prototype/review-tables/review-tables.html` draws them | UI | screen.review-tables-list, feat.review-tables-list.scope.layout, feat.review-tables-list.scope.new-review-table-menu, feat.review-tables-list.scope.status-view, feat.review-tables-list.scope.owner-filter, feat.review-tables-list.scope.add-filter, feat.review-tables-list.scope.search, feat.review-tables-list.scope.table, feat.review-tables-list.scope.sort, feat.review-tables-list.scope.row-menu, feat.review-tables-list.scope.empty-states, feat.review-tables-list.scope.source-column | proof.review-tables-list-shows-the-six-columns-and-the-marks (to be written by write-proofs for feat.review-tables-list) | this PR |
| task.6 | The book rows the prototype changes: the column order in `feat.review-tables-list.scope.table` and `screen.review-tables-list.col-documents` / `.col-source`, and Start in chat's second line, carried by `dec.2026-12-02.the-review-tables-list-follows-the-prototype` | UI | screen.review-tables-list.col-documents, screen.review-tables-list.col-source, screen.review-tables-list.new-start-in-chat | proof.review-tables-list-columns-in-the-prototypes-order (to be written by write-proofs for feat.review-tables-list) | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test
Studio case.
