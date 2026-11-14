---
id: tasks-review.repository-list-filters
kind: tasks-review
slice: slice.repository-list-filters
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 6
range: 4 to 7
judged: ec03ddb1a3aa8d20b4fe2ff681438e35a0e35082018740ec329c6fc1020bc031
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.repository-list-filters

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 3 | 3: 1 k row in cases.md, 2 rules in chg.md | yes |
| c.nobuild | rows that need no build | 1 | 1: chips-or-within-and-and-across | yes |
| c.items | build items | 1 | 1: the code app (the chip options) | yes |
| c.proofs | proofs | 3 | 3; chips-offer is screen, stored, run and ticks-or is screen, stored (two agents each) | yes |
| c.range | range | 4 to 7 | build 1 to 2, proofs 3 to 5: 4 to 7 | yes |
| c.count | tasks | 6 | 6, inside 4 to 7: 1 build, 5 tests | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | screen.repository-list.k.ticked-value-no-document-has | task:ticked-value-no-document-has-follows-the-answer | yes: a ticked value List does not return is listed with 0, which is the recommended answer; the task keeps or removes that line | fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))" |
| s.2 | legal-repository-document.r.chips-or-within-and-and-across | task:test-ticks-or-within-and-across-screen, task:test-ticks-or-within-and-across-run | yes: the ticks of all five chips go to List together; OR within and AND across is done by List, re-checked by the run task | fe:data/repository.ts "filters: state.filters," |
| s.3 | legal-repository-document.r.a-chip-offers-only-values-in-use | task:test-chips-offer-values-in-use-screen, task:test-chips-offer-values-in-use-run | yes: every option but a stale tick comes from the List facets; the run task covers the proof's stored and run parts | fe:clavia/repository/RepositoryListScreen.tsx facets options |
| s.4 | q.repository-list-ticked-value-no-document-has (waits) | the build task and the two chips-offer tests | yes: the build task changes the option list the chips-offer proof reads, so its tests run after it | tasks.md section 3 |

Notes from the pass (not faults):
- task:test-chips-offer-values-in-use-screen names screen.repository-list.k.ticked-value-no-document-has, but its proof ticks nothing, so no test checks that case yet. The row is built by the build task. After the answer, write-proofs should add a proof row; section 6 of tasks.md could say so. Not a size fault.
- prd-work/findings.md f.repository-chips-or-within-a-chip doubts that the read can OR ticks within a chip. The no-build reason for chips-or-within-and-and-across rests on List doing it; task:test-ticks-or-within-and-across-run is the check. If it fails, an automation-agent task on List is the missing work.
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
- step: S5 tasks, P02/P03; what: a k row decided by an open PM question can be named on a test task whose proof never reaches that case, and no check notices; fix: have check.py report a test task row that is not in its proof's proves list and not in section 4, so the plan says plainly that write-proofs owes a row after the answer.
