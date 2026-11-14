---
id: tasks-review.legal-repository-list-end-date-range
kind: tasks-review
slice: slice.legal-repository-list-end-date-range
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 6
range: 5 to 7
judged: 53661574048cdbcf1b403a256c6cca4f62c6c6cb020b477f993ad80bddcdf201
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-list-end-date-range

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 4 | 4: 1 k row in cases.md, 3 rules in chg.md | yes |
| c.nobuild | rows that need no build | 2 | 2: end-date-windows-count-from-today, today-is-the-persons-own-date | yes |
| c.items | build items | 1 | 1: the code app (the × in EndDateMenu) | yes |
| c.proofs | proofs | 4 | 4; end-date-windows-from-today is screen, run (two agents) | yes |
| c.range | range | 5 to 7 | build 1 to 2, proofs 4 to 5: 5 to 7 | yes |
| c.count | tasks | 6 | 6, inside 5 to 7: 1 build, 5 tests | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | screen.repository-list.k.range-taken-off-alone | task:end-date-range-x-follows-the-answer | yes: the × exists today and takes off only from and to; the task keeps or replaces it by the answer | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onChange({ ...value, from: '', to: '' })}" |
| s.2 | legal-repository-document.r.today-is-the-persons-own-date | task:test-today-is-the-browsers-date | yes: today is taken once from the browser and sent to List with the state | fe:clavia/repository/RepositoryListScreen.tsx "const [today] = useState(todayIso)"; fe:data/repository.ts "today," |
| s.3 | legal-repository-document.r.end-date-windows-count-from-today | task:test-end-date-windows-screen, task:test-end-date-windows-run | yes: the chip lists the four windows in the book order; the counts come from List, re-checked by the run task | fe:data/repository.ts "export const END_WINDOWS = ['next90', 'later', 'passed', 'none'] as const" |
| s.4 | q.repository-list-range-taken-off-alone (waits) | task:test-custom-range-picked-backwards, task:test-custom-range-starts-over | yes: both proofs read the menu's range row, where the × sits, so running them after the answer's change is sound ordering, not a needless wait | proof.repository-custom-range-picked-backwards-includes-both-ends expected "the menu's last row shows the range" |

Notes from the pass (not faults):
- task:test-custom-range-starts-over names screen.repository-list.k.range-taken-off-alone, but its proof never presses the ×, so no test checks that row yet. The row is still built by task:end-date-range-x-follows-the-answer, so nothing is uncovered. After the PM answers, write-proofs should add a proof row for it; section 6 of tasks.md could say so, as the empty-state slice does. Not a size fault.
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
- step: S5 tasks, P02/P03; what: a k row decided by an open PM question can be named on a test task whose proof never reaches that case, and no check notices; fix: have check.py report a test task row that is not in its proof's proves list and not in section 4, so the plan says plainly that write-proofs owes a row after the answer.
