---
id: tasks.legal-review-answer-reject-rerun-edge
kind: tasks
slice: slice.legal-review-answer-reject-rerun-edge
change: chg.2026-12-03.lb-1831-reject-rerun-history-line
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-answer-reject-rerun-edge

This is a build-only slice on the frontend: the change touches one action page of the book and adds no grid row
of its own, so `plan-tasks`' `start.py` finds no proof row agreed for a new row and refuses. The plan below is
the same shape the merged build-only slices `slice.lb-1988-review-table-cells-and-columns` and
`slice.lb-1989-review-table-chat-panel` use, one row per piece of the change. Everything it changes reads and
writes `app/src/data/reviewTables.ts` over `app/src/data/reviewTablesSample.ts`; there is no backend, and the
5-document preview, the 10,000-document limit and the 100-column limit are untouched.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/data/reviewTables.ts`: `rejectRerun` reads the waiting reading's value before it clears `a.waiting` and writes the book's History line `kept <the answer's value> over the re-run <the waiting reading's value>` through the one `touch` writer, so legal-review-answer.reject-rerun.t.history-kept's words reach the card | UI | legal-review-answer.reject-rerun~legal-review-answer.history.events, legal-review-answer.reject-rerun.t.history-kept | proof.review-table-reject-keeps-the-answer-and-drops-the-reading (to be written by write-proofs for feat.review-table-reading) | this PR |
| task.2 | `app/src/data/reviewTables.lb1988.test.ts`: a Reject under a waiting re-run reading keeps the answer's value and its verification, drops the waiting reading, and leaves the newest History line reading `kept <old> over the re-run <new>` | UI | legal-review-answer.reject-rerun~legal-review-answer.history.events | the proof row above | this PR |
| task.3 | `app/src/clavia/reviewTables/ReviewTableScreen.dom.test.ts`: the cell card's Reject shows no toast and no Undo, and its History list shows the kept-over-rerun line with the person's name | UI | screen.review-side-panel.tab-history, screen.review-cell-card.reject, legal-review-answer.reject-rerun.r.no-message-after-a-reject | the proof row above | this PR |

## Not run
None: this slice builds no backend item (`backend/` is untouched and the store is sample data in the app), so
no task waits on UnifyApps Headless, a tenant, or a Studio case.
