---
id: tasks-review.repository-list-search
kind: tasks-review
slice: slice.repository-list-search
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 1
range: 1 to 1
judged: cc859ba6855b8353a445badbb064e7b90bb83a4ad41f85189ffd775b4568cab8
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.repository-list-search

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 1 | 1 rule in chg.md, no k row | yes |
| c.nobuild | rows that need no build | 1 | 1 | yes |
| c.items | build items | 0 | 0 | yes |
| c.proofs | proofs | 1 | 1, oracle screen | yes |
| c.range | range | 1 to 1 | proofs 1 to 1 | yes |
| c.count | tasks | 1 | 1 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.search-matches-name-counterparty-and-type | task:test-search-name-counterparty-and-type | yes: the trimmed text goes to List with the filters; Escape empties the box; Clear filters and All set only the filters, so q stays | fe:data/repository.ts "search: state.q.trim(),"; fe:clavia/repository/RepositoryListScreen.tsx "if (e.key === 'Escape' && typed)" |

Notes from the pass (not faults):
- The match on name, counterparty and type in any case is done by List. today.md o.01 says the branch was checked on orbit with ?q=, which is the only server evidence; the screen test re-checks it.
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
