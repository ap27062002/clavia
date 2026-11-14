---
id: tasks-review.legal-repository-list-group
kind: tasks-review
slice: slice.legal-repository-list-group
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 3
range: 3 to 3
judged: 35da3da0e95c38a12ea153f36bb860636ac12e49368938a8eecf74864d07bd61
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-list-group

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 2 | 2 rules in chg.md, no k row | yes |
| c.nobuild | rows that need no build | 2 | 2 | yes |
| c.items | build items | 0 | 0 | yes |
| c.proofs | proofs | 3 | 3, all oracle screen | yes |
| c.range | range | 3 to 3 | proofs 3 to 3 | yes |
| c.count | tasks | 3 | 3, one screen test per proof | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.one-level-of-grouping | task:test-grouped-by-type | yes: GROUP_BYS is counterparty and type only, the grouped column is dropped, a blank counterparty reads No counterparty | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)"; fe:clavia/repository/RepositoryListScreen.tsx "'No counterparty'" |
| s.2 | legal-repository-document.r.a-group-header-says-its-name-and-count | task:test-group-header-name-and-count | yes: the header's accessible name is the name and documentsWord(count), singular for one | fe:clavia/repository/RepositoryListScreen.tsx "documentsWord(g.count)" |

Notes from the pass (not faults):
- proof.repository-grouped-by-type and proof.repository-grouped-by-counterparty-hides-empty-groups are also tested in slice.repository-list-column-sort. Each slice must name each of its proofs once, so this is not padding inside the slice; the two slices should share one Test Studio case per proof (see section 4).
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
- step: S5 start.py; what: a proof is pulled into two slices (here the two grouping proofs into slice.legal-repository-list-group and slice.repository-list-column-sort), so each slice plans its own test task for the same proof; fix: start.py marks a proof already owned by another slice's tasks.md as shared, and the size sum counts it once.
