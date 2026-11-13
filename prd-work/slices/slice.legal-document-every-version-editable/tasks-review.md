---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-c3r2
round: 2
verdict: pass
goes_to: none
cost: 0 reader runs (no tenant call), about 40k tokens, about 8 minutes
task_count: 176
range: 92 to 307
judged: 56ccca53d27135ea524f6fa44651f8086d41cd898628dc8c562da2d8c2a6a7dc
---

# Size check: slice.legal-document-every-version-editable

Round 2 of cycle 3. A fresh checker: I wrote no task and did no earlier round. Round 1 (tasks-review-round-1.md) sent back one fault, f.1. This round re-checks f.1 against tasks.md and the saved automations, and re-counts the size. Round 1 passed every other row it opened (s.2 to s.10); those rows' tasks are unchanged in substance.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, features.md (dec.2026-11-11.every-version-editable-depth) | yes |
| c.rows | rows to cover | 118 | 118, as round 1 counted; no row added or removed since | yes |
| c.nobuild | rows that need no build | 25 | 25 (section 4) | yes |
| c.build | rows to build | 93 | 118 - 25 = 93 | yes |
| c.proofs | proofs | 61 | 61 | yes |
| c.items | build items | 20 | 20 (19 automations, 1 code app), 0 data moves | yes |
| c.range | range | 92 to 307 | low max(20, 31) + 0 + 61 = 92; high max(20, 186) + 0 + 61 + 60 = 307 | yes |
| c.count | tasks | 176 | 176 task rows in tasks.md, inside 92 to 307 | yes |
| c.per-row | tasks per row to build | 55 build tasks for 93 rows | about 1.7 rows per build task, none over 3; the f.1 fix added no task | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.add.r.who-may-add, legal-document.add.k.who-may (f.1 re-check) | task:add-checks-who-may-add | yes now: the task keeps today's timer path for the editor's intoLiveDoc sync only, refuses any other call with no signed-in person, and reuses Add v27's own LEGAL_ROLES read. Add v27 (highest saved version) has that exact gate today: editorOk = timer or a Legal role, refused with code not-allowed | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "boolean timer = me == '' \|\| me == '-1' \|\| me.toLowerCase() == 'null'"; same file "out.editorOk = timer \|\| (me != '' && myRoles.any { it in LEGAL_ROLES })"; same file "Set LEGAL_ROLES" |
| s.2 | the timer's callers | task:add-checks-who-may-add | yes: the three callers the task names are the ones that reach Add with intoLiveDoc true: Sync Now v7 and SharePoint v26 each call add_doc with "intoLiveDoc": true; Editor Sync v7 is the scheduled start that drives them. Highest saved versions: 27, 26, 7 | be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json "intoLiveDoc\": true"; be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "intoLiveDoc\": true"; be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json "Legal Document \| Editor Sync" |
| s.3 | legal-document.add.r.who-may-add (proof) | task:test-only-legal-and-priya-while-submitting-add-stored | yes: its api part now re-checks the timer path ("the editor's idle timer still brings Word's words back into a version through Add with no signed-in person") and that a no-person call that is not the intoLiveDoc sync is refused | tasks.md row task:test-only-legal-and-priya-while-submitting-add-stored |
| s.4 | book gap for the timer exception | task:add-checks-who-may-add (section 6 note) | yes: the finding exists and names the rule and the who_may it conflicts with; reclaim-as-version gives the path to timer.editor-idle | prd-work/findings/part-4-requests.md "F-2026-11-11-583086"; prd/part-4-requests/legal-document/reclaim-as-version.md "timer.editor-idle" |
| s.5 | legal-document.add.k.asker-still-submitting | task:create-request-makes-the-askers-papers-in-its-run, task:request-form-sends-its-papers-with-the-submit | yes, unchanged from round 1 s.2 and s.3; still ship with task:add-checks-who-may-add | tasks.md rows of these tasks |

## 3. Send back
None: f.1 is closed. The task keeps the timer path for the intoLiveDoc sync only, reuses Add v27's own role read, the stored test re-checks the timer path, and finding F-2026-11-11-583086 carries the book gap to write-prd. Counts match and no sampled row fails.

## 4. Skill problems
None: no new problem with the plan-tasks skill in this round (round 1's "searched" note still stands for the main session to file).
