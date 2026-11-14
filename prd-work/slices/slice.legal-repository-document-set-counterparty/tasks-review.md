---
id: tasks-review.legal-repository-document-set-counterparty
kind: tasks-review
slice: slice.legal-repository-document-set-counterparty
reviewed_by: fresh-size-checker
verdict: pass
goes_to: none
cost: 1 reader pass, under 10 minutes; no script run beyond check.py
task_count: 6
range: 3 to 6
judged: b78e4a98511debbd3e73cde7a96f0d5ee8d652b43416b77b94a7e0ea9e625b32
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-document-set-counterparty

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (feat.repository-details row) | yes |
| c.rows | rows to cover | 1 | 1 (cases.md section 6, the one history row) | yes |
| c.nobuild | rows that need no build | 1 | 1, the same history row | yes |
| c.build | rows to build | 0 | 0 | yes |
| c.items | build items | 0 | 0: the Counterparty dropdown, typed-name path and the hand-off to legal-counterparty-name.add are already wired to the Update automation's existing `counterparty` case on this branch | yes |
| c.proofs | proofs | 3 | 3 (prd/proofs.md: picked-already-stored, typed-new-name-trimmed, dropdown-reads-25-at-a-time) | yes |
| c.count | tasks | 6 | 6, inside 3 to 6 | yes |
| c.per-proof | tasks per proof | 2.0 | each of the 3 proofs has a `screen, stored` or `screen, run` oracle, so each needs both test agents: 6 tasks for 3 proofs | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.set-counterparty~legal-repository-document.history.none | task:test-counterparty-picked-stored | yes: no task in this slice's branch adds a write to a history, audit, log or activity kind; `finders/code.md`'s read of n_plan's `counterparty` case shows its only writes are the document's own counterparty field and `legal_counterparty_name` rows, never a history row | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "records": "{{ n_plan.outputs.result.names }}" (n_nameW, object_type legal_counterparty_name) |
| s.2 | proof.repository-details-counterparty-picked-already-stored | task:test-counterparty-picked, task:test-counterparty-picked-stored | yes: the `counterparty` case's exact-match path (quoted in `finders/code.md` code.1) already does not re-insert an already-stored name, matching the proof's "nothing new is written" | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "String exact = ... find { ... norm(it) == norm(val) }" |
| s.3 | proof.repository-details-counterparty-typed-new-name-trimmed | task:test-counterparty-typed-new-name, task:test-counterparty-typed-new-name-stored | yes: the same case's no-match path queues a trimmed new row (`nameRow(nm)`), and the dropdown's own `add` computation (code.2) is a separate write path this task's test reads back, not one this slice builds | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "names << nameRow(nm)" |
| s.4 | proof.repository-details-counterparty-dropdown-reads-25-at-a-time | task:test-counterparty-dropdown-paging, task:test-counterparty-dropdown-paging-run | yes: `app/src/data/repository.ts`'s `useRepositoryNames`/`mergeNamesPage`/`REPOSITORY_PAGE_SIZE` already page the dropdown at 25, read live on orbit UAT (see `evidence.md`, the dropdown-reads-25 row) | fe:app/src/data/repository.ts (named in evidence.md's "changed file" table) |

## 3. Send back
None: the task count (6) sits at the top of the range (3 to 6) because every one of this slice's 3 proofs needs both a screen test and a stored/run test (none has a screen-only or stored-only oracle); that is not padding, since each pair of tasks checks a different half of the same proof (what the screen shows vs. what is stored or sent), and no two tasks here re-check the same half of the same proof. No item the one row reaches goes untouched: the row (history.none) is only ever written by the same automation already read in full for the 3 proofs' tasks, and nothing else touches it. The hard-part judge's two open findings on this slice's finder evidence (a possible duplicate-counterparty-name race on concurrent saves, and the dropdown's own read-cap gap, see `finders/book.md` and `finders/code.md`) are not a reason to send this plan back: they are not rows this slice's `cases.md` names, decide-cases (S2) never kept them as hard parts of this slice (hard-parts.md section 2 is empty), and plan-tasks "never adds rows to cases.md" when one is missing — it goes back to decide-cases instead. I flag it in section 4 below as it is the same miss make-decisions' own review already named.

## 4. Skill problems
None for plan-tasks itself in this round. (The miss sits one step earlier, in decide-cases' hard-part judge for this slice; see the `skills_todo.py` line already filed against make-decisions for the same evidence.)
