---
id: tasks-review.repository-list-column-sort
kind: tasks-review
slice: slice.repository-list-column-sort
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 3
range: 3 to 3
judged: 9809e95f47d89ed73021bea00af8404bd5e3b052dd9249f39dd55804fb9069e8
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.repository-list-column-sort

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 3 | 3: 2 k rows in cases.md, 1 rule in chg.md | yes |
| c.nobuild | rows that need no build | 3 | 3 | yes |
| c.items | build items | 0 | 0 | yes |
| c.proofs | proofs | 3 | 3, all oracle screen (two of them belong to one-level-of-grouping) | yes |
| c.range | range | 3 to 3 | proofs 3 to 3 | yes |
| c.count | tasks | 3 | 3 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.every-heading-sorts-and-blanks-go-last | task:test-every-heading-sorts-blanks-last | yes: a new heading sorts ascending and the same one turns round; field and direction go to List | fe:clavia/repository/repositoryView.ts "now.dir === 'asc' ? 'desc' : 'asc'" |
| s.2 | screen.repository-list.k.default-sort-no-heading | task:test-every-heading-sorts-blanks-last | yes: the default is createdOn desc and is left out of the address; the proof reads the opening order | fe:data/repository.ts "DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" |
| s.3 | screen.repository-list.k.sorted-column-grouped-away | task:test-sort-grouped-by-type | yes, in part: the grouped column is dropped and the sort stays in state; the proof sorts by End date, not by the hidden Type column, so the exact case (sort on the column then group it away) is not exercised. Its source is a decided rule, so it holds | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" |

Notes from the pass (not faults):
- task:test-sort-grouped-by-type and task:test-sort-grouped-by-counterparty test the same two proofs as slice.legal-repository-list-group. start.py put those proofs in this slice, so the planner had to name them; one Test Studio case per proof should serve both slices, as section 6 says.
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
- step: S5 start.py; what: the two grouping proofs (proving legal-repository-document.r.one-level-of-grouping, not a row to cover here) are pulled into this slice because a k row cites that rule, so the same tests are planned in two slices; fix: start.py pulls a proof only when its proves names a row to cover, or marks it shared with the slice that owns the rule.
