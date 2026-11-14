---
id: tasks-review.legal-repository-document-set-type
kind: tasks-review
slice: slice.legal-repository-document-set-type
reviewed_by: size-checker-fresh-2026-11-14 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, chg.md, today.md, rules-in-code.md, questions.md, the slice proof and the code; about 5 minutes for this slice
task_count: 2
range: 1 to 2
judged: 91a6f5b57f979aa85e003a16312ccdfc74c5bfc2bd73ec9356a5cb67fd3a20ac
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-document-set-type

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 1 | 1: the history row in cases.md section 6; chg.md's changed list names the action and the screen, not a rule id, so it adds none | yes |
| c.nobuild | rows that need no build | 1 | 1: the history row | yes |
| c.items | build items | 0 | 0: the Type field is already wired end to end | yes |
| c.proofs | proofs | 1 | 1, oracle "screen, stored" (two agents) | yes |
| c.range | range | 1 to 2 | proofs 1 to 2, build 0, data moves 0: 1 to 2 | yes |
| c.count | tasks | 2 | 2, at the top of 1 to 2: a screen task and a stored task for the one proof | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | task:test-type-dropdown-offers-eight | yes: the page already renders `FieldPicker cell value={d.type} options={TYPE_OPTIONS} ...` where `TYPE_OPTIONS = REPOSITORY_TYPES.map((t) => ({ code: t, label: TYPE_LABEL[t] }))`, the same 8-value, ordered set the list's own filter uses, with Other last and the current value ticked by `FieldPicker`'s own cell render; no build is needed, only the screen check | fe:clavia/repository/RepositoryDocumentPage.tsx:56 "const TYPE_OPTIONS = REPOSITORY_TYPES.map((t) => ({ code: t, label: TYPE_LABEL[t] }))"; fe:clavia/repository/RepositoryDocumentPage.tsx:554 "FieldPicker cell value={d.type} options={TYPE_OPTIONS} disabled={saving} onPick={(v) => void run('type', v)}" |
| s.2 | legal-repository-document.set-type.r.a-picked-type-is-saved | task:test-type-picked-saved-stored | yes: the Update automation's `'type'` case refuses a value outside `TYPES`, no-ops on the current value, and otherwise sets `documentType` and `typeLabel` and moves `lastUpdated`, the one generic write every Document Field edit shares | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "case 'type':\n if (!TYPES.containsKey(val)) return out(error: 'Pick one of the eight types.')\n if (val == str(d.documentType)) return out(ok: true, document: view(d, today))\n set('documentType', val); set('typeLabel', TYPES[val])" |
| s.3 | legal-repository-document.set-type~legal-repository-document.history.none | task:test-type-picked-saved-stored | yes: the whole Update automation file has 0 occurrences of "history" and 0 of "activity"; every op (`type` included) only calls the same `set`/`unset` helpers that stage `properties.<field>` writes and the generic `lastUpdated` bump, so a type change writes no history, audit, log or activity row, as the book says | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (grep count "history": 0, "activity": 0) |

Notes from the pass (not faults):
- The build item search in today.md section 4 ("no Type row yet") is stale: it was true when check-today (S1) read the branch before this ticket's code was merged. The code on this branch now wires the Type row fully (confirmed above), so section 2's "none: the code already does it" is right at the branch's current state, not at today.md's.
- The server half of this no-build reason (the Update automation) does have its export in `backend/entities/`, at `6af6f0d8f3a78544d06d12fe_8.json` version 8, matching today.md's "v8 / highest on disk v8", so this slice has no gap the repository-list slices' reviews flagged (their automation had no backend/ export).

## 3. Send back
None: every count matches my own count, the task count is inside the range, no task is cut below one row on one item, and both sampled rows hold at the code on this branch.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
