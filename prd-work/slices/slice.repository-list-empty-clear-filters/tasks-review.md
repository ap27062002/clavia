---
id: tasks-review.repository-list-empty-clear-filters
kind: tasks-review
slice: slice.repository-list-empty-clear-filters
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 3
range: 3 to 5
judged: bd4c86d39be9f7b36544b4cb8cecb0f48ac3da682e82807e7ff59b0442c7d87f
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.repository-list-empty-clear-filters

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 4 | 4: 3 k rows in cases.md, 1 rule in chg.md | yes |
| c.nobuild | rows that need no build | 0 | 0; nothing-matches-says-why works today for filters alone and search alone, but the both-empty answer may change listBody, so keeping it a build row is fair | yes |
| c.items | build items | 1 | 1: the code app (listBody and the body switch) | yes |
| c.proofs | proofs | 1 | 1, oracle screen | yes |
| c.range | range | 3 to 5 | build max(1, ceil(4/3)) = 2 to 4, proofs 1: 3 to 5 | yes |
| c.count | tasks | 3 | 3, inside 3 to 5: 2 build tasks on two files, 1 test | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | screen.repository-list.k.empty-repository | task:empty-state-choice-follows-the-answers | yes: listBody falls through to none-yet, drawn as "No documents yet." with no button, which is the recommended answer | fe:clavia/repository/repositoryView.ts "return 'none-yet'" |
| s.2 | screen.repository-list.k.filters-and-search-both-empty | task:empty-state-choice-follows-the-answers | yes: a search is checked before filters, so both empty gives the search state with Clear filters beside it while a filter is on | fe:clavia/repository/repositoryView.ts "if (s.query.trim()) return 'no-match-search'" |
| s.3 | screen.repository-list.k.in-process-beside-empty-state | task:empty-state-words-and-in-process-follow-the-answers | yes: showTable stays on while In process rows exist, beside the empty-state words | fe:clavia/repository/RepositoryListScreen.tsx "const showTable = (body === 'rows' \|\| inProcess.length > 0)" |
| s.4 | legal-repository-document.r.nothing-matches-says-why | task:test-nothing-matches-says-why | yes: the two nothing-matches states and their words match the proof | fe:clavia/repository/RepositoryListScreen.tsx "title=\"No documents match these filters\"" |
| s.5 | q waits (3 questions) | all three tasks | yes: each build task changes code the proof reads, so the test runs after the answers; the two build tasks are on two files with different rows, not cut below one row on one item | tasks.md section 3 |

Notes from the pass (not faults):
- task:test-nothing-matches-says-why names the three k rows, but its proof sets up none of them (no empty Repository, no both-empty case, no In process row), so no test checks them yet. tasks.md section 6 says this and points to write-proofs after the answers. Not a size fault: the rows are built by the two build tasks.
- Both build tasks change no code with the recommended answers; this is a sized wait on the PM, not padding (the minimum is 2 build tasks for 4 build rows at a cap of 3).

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 tasks, P02/P03; what: a k row decided by an open PM question can be named on a test task whose proof never reaches that case, and no check notices; fix: have check.py report a test task row that is not in its proof's proves list and not in section 4, so the plan says plainly that write-proofs owes a row after the answer.
