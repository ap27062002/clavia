---
id: tasks.share-dialog-footer
kind: tasks
slice: slice.share-dialog-footer
change: chg.2026-11-20.share-dialog-footer
planned_by: planner-share-dialog-footer
status: draft
---

# Tasks: slice.share-dialog-footer

## 1. Size
| measure | value | source |
|---|---|---|
| feature | none: the change touches no feature's scope row (chg.md adds, changes and removes nothing) | chg.md |
| depth | n/a | the slice has no rule to cover |
| rows to cover | 0 | cases.md (no touched action, no ripple, no part-way, no step-kind, no history row) and chg.md (0 added, 0 changed, 0 removed) |
| rows that need no build | 0 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 0 | `prd/proofs.md` names no row for this change; no rule changed for a proof to drive |
| build items | 0 | section 2 |
| layers | 0 | n/a |
| data moves | 0 | section 2 |

## 2. Build items
None. The CSS change (PR #831, commit 1e1fd04e, `app/src/clavia/clavia.css`) is already built and
merged into this branch before this slice folder was opened; it is the whole content of the PR
this slice documents, not a new build item.

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|

None. `chg.md`'s change block adds, changes and removes no row, so there is no row for a task to
name (plan-tasks' own rule: every task names at least one row and one proof). The code that makes
this true is the already-merged commit 1e1fd04e; no further task is needed to build it, and no
proof row exists in `prd/proofs.md` to drive a test task from, because no rule of the book changed
(today.md section 7: "part" — nothing the book records disagreed with the code; chg.md: no rows).

## 4. Rows that need no build
None: there are no rows to cover (section 1).

## 5. Read limits
None relevant. `limits.md` (decide-cases, S2) lists 12 candidate numbers from
`fe:clavia/clavia.css`, all unrelated `position: absolute` percentages on other selectors found
by scanning the file, not the touched rule; none is a read limit, page size or count for this
change (finders/scale.md).

## 6. Notes for the person
None: nothing for the person. This slice exists to give PR #831's already-merged CSS change a
book id to cite (the CI "slice path" check), not to plan new work. `chg.md` explains why no book
row needs to change: the book's screen rows for these four dialogs' feet already say which
controls are there and, where there is more than one, their order; none of them records a padding
value, a top rule, or which edge a lone button sits against, which is exactly what the commit
changes, at a level of visual detail the book does not track for any dialog in this app.
