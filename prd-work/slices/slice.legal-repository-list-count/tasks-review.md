---
id: tasks-review.legal-repository-list-count
kind: tasks-review
slice: slice.legal-repository-list-count
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 2
range: 1 to 2
judged: 4c22cf94dd00fed25e70e10984a75768c361ab81a0384e96debb8b88daf9b7ca
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-list-count

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth; size-first.json depth how: chosen) | yes |
| c.rows | rows to cover | 1 | 1: all-n-clears-filters-only (chg.md); cases.md has no k row | yes |
| c.nobuild | rows that need no build | 1 | 1 | yes |
| c.items | build items | 0 | 0: clearFilters already sets only the filters | yes |
| c.proofs | proofs | 1 | 1, oracle screen, stored: both test agents, high end 2 | yes |
| c.range | range | 1 to 2 | build 0, moves 0, proofs 1 to 2: 1 to 2 | yes |
| c.count | tasks | 2 | 2, inside 1 to 2; one per test agent for the one proof | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.all-n-clears-filters-only | task:test-all-n-clears-only-filters-screen | yes: the All button and the empty-state Clear filters both call clearFilters, which writes only filters: NO_FILTERS, so q, sort and group stay; the number is answer.all from List | fe:clavia/repository/RepositoryListScreen.tsx "const clearFilters = () => setList({ filters: NO_FILTERS })" |
| s.2 | legal-repository-document.r.all-n-clears-filters-only | task:test-all-n-clears-only-filters-run | yes: the proof's stored part (no row changed) needs a run-time read, which only the automation-agent can take; not a twin of the screen task | proof.repository-all-n-clears-only-the-filters expected "stored: no legal_repository_document row changed" |

Notes from the pass (not faults):
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
