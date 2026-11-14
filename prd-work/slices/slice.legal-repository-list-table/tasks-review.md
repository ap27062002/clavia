---
id: tasks-review.legal-repository-list-table
kind: tasks-review
slice: slice.legal-repository-list-table
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, questions.md, the slice proofs and the code; about 6 minutes for this slice
task_count: 5
range: 4 to 5
judged: f1b2c088bd04009b1fb982ad47717671e10104f183daaf1e65767a35e5613503
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-list-table

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen | yes |
| c.rows | rows to cover | 3 | 3 rules in chg.md, no k row | yes |
| c.nobuild | rows that need no build | 2 | 2: cut text, status and source icons | yes |
| c.items | build items | 1 | 1: the details page has no × today | yes |
| c.proofs | proofs | 3 | 3; details-opens-in-place is screen, stored (two agents) | yes |
| c.range | range | 4 to 5 | build 1 to 1, proofs 3 to 4: 4 to 5 | yes |
| c.count | tasks | 5 | 5, inside 4 to 5 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.the-details-page-opens-in-place | task:details-page-gets-its-close | yes: the page has ← Repository and Escape (with the defaultPrevented check) but no ×, which the rule names; Enter on a row and View details already open it | fe:clavia/repository/RepositoryDocumentPage.tsx "BackLink to={back}"; "if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)" |
| s.2 | legal-repository-document.r.cut-text-shows-in-full-on-hover | task:test-long-text-cut-shows-on-hover | yes: a cut cell carries its full text in title | fe:clavia/repository/RepositoryListScreen.tsx "title={text}" |
| s.3 | legal-repository-document.r.status-and-source-show-their-icon | task:test-status-and-source-icons | yes: the cells draw through StatusCell and SourceCell from marks.tsx | fe:clavia/repository/RepositoryListScreen.tsx "return <StatusCell status={r.status} label={r.statusLabel} />" |
| s.4 | callers of RepositoryDocumentPage | task:details-page-gets-its-close | yes: App.tsx route /repository/:documentId is its only caller | app/src grep: RepositoryDocumentPage only in App.tsx |

Notes from the pass (not faults):
- task:test-details-in-place-screen and task:test-details-in-place-stored will fail until feat.repository-details builds the Renewal dropdown the proof opens; tasks.md section 6 says so, but neither task names that wait. Not a size fault: no task in this slice can build it.
- The server half of every no-build reason here rests on Legal Repository \| List, whose export is not in backend/ and which this check could not read (no tenant calls). S1 (today.md, the o rows) chose to prove it in the browser, so no build task is missing on the evidence in the repo; if a test run fails on it, the missing task is an automation-agent change to that automation, and its export must first be synced into backend/entities/.

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and every sampled row holds at the code on this branch.

## 4. Skill problems
- step: S5 size check; what: the rule "Read the highest saved version of every automation before you say a row needs no build" cannot be met when the automation's export is not in the repo and the checker may make no tenant call, and no check says so; fix: let check.py report a no-build row whose why names an automation with no backend/ export, so the planner reads it or the slice notes say who will.
