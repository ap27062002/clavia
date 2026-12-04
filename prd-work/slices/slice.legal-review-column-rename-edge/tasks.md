---
id: tasks.legal-review-column-rename-edge
kind: tasks
slice: slice.legal-review-column-rename-edge
change: chg.2026-12-03.legal-review-column-rename-edge
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-column-rename-edge

This is a build-only slice on the frontend: the change keeps the two rules of
`legal-review-column.rename` as the book has them and adds no grid row of its own, so `cases.md` holds one
action row and two ripple rows and no changed row, and `plan-tasks`' `start.py` refuses for want of an agreed
proof row. The plan below is the same shape the merged build-only slices `slice.lb-1989-review-table-chat-panel`
and `slice.lb-1986-review-tables-list-foundation` use, one row per piece of the change. Everything it builds
reads and writes `app/src/data/reviewTables.ts` over `app/src/data/reviewTablesSample.ts`; there is no backend.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The store's `editColumn` refuses a name another column of the same table already has — names compared without capitals and with leading/trailing spaces dropped — and keeps the old name when the new name is empty or unchanged; `app/src/data/reviewTables.test.ts` covers the refusal, the empty name and the case- and space-insensitive comparison | UI | legal-review-column.rename.r.a-taken-or-empty-name | proof.review-table-column-rename-keeps-the-old-name (to be written by write-proofs for feat.review-table-columns) | this PR |
| task.2 | A mention renders by its column's name, from the column and not from stored words, so a renamed column's header and every prompt that mentions it show the new name at once and no answer is read again | UI | legal-review-column.rename.r.renaming-renames-the-mention | proof.review-table-column-rename-shows-everywhere (to be written by write-proofs for feat.review-table-columns) | this PR |
| task.3 | The column card keeps the card open with the name as typed and shows "<name> is already a column in this table. Give this one another name." instead of saving when the store refuses the name, and stops making a name up from the prompt when the name is empty | UI | legal-review-column.rename.r.a-taken-or-empty-name, screen.review-column-card.name | proof.review-table-column-rename-keeps-the-old-name (to be written by write-proofs for feat.review-table-columns) | this PR |
| task.4 | The card's own DOM tests beside the screen (`ReviewTableScreen.dom.test.ts`): a rename to a name the table has is refused with the name-taken words and the card stays open; a cleared name keeps the old one and the header still reads the old name | UI | legal-review-column.rename.r.a-taken-or-empty-name, legal-review-column.rename.r.renaming-renames-the-mention | proof.review-table-column-rename-keeps-the-old-name (to be written by write-proofs for feat.review-table-columns) | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test Studio
case. The review table has no backend (the ticket's decision), so the store stands in for it.
