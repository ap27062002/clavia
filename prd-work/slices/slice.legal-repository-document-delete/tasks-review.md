---
id: tasks-review.legal-repository-document-delete
kind: tasks-review
slice: slice.legal-repository-document-delete
reviewed_by: sonnet-size-checker
verdict: pass
goes_to: none
cost: 1 reader run of check.py, 1 of judged.py, backend code reads (2 automation files at line level), 1 git branch check; about 20 minutes
task_count: 48
range: 26 to 49
judged: 7f62ed363c1493b9b920cebe262284caf6540fa735e37a91c6cb8cbf999e5012
---

# Size check: slice.legal-repository-document-delete

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 38 | counted the listed rows in section 3's comment block: 13 cases.md rows + 23 chg.md changed rows + 2 more (delete~past-retention, l.document) = 38 | yes |
| c.nobuild | rows that need no build | 35 | counted section 4: 35 rows | yes |
| c.build-rows | rows to build | 3 | 38 - 35 = 3 | yes |
| c.proofs | proofs | 25 | counted the proof list in section 3's comment: 25 | yes |
| c.count | tasks | 48 | 48 rows in the table | yes, inside 26 to 49 |
| c.per-row | build tasks per build row | 2 build tasks for 3 build rows across 1 item | 2 automation tasks, same item, chained with `needs`; not cut smaller than one row | yes |
| c.check | check.py | 0 blocking | ran it myself: 0 blocking, 48 tasks, range 26-49 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.delete.r.a-delete-that-stops-part-way | task:delete-retry-partial-failure | yes: `n_idel` and `n_ddel` are both `"fallbackMode": "STOP"` today, confirmed by direct read of the json, no retry exists | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json lines 769 ("n_idel"..."fallbackMode":"STOP") and 901 ("n_ddel"..."fallbackMode":"STOP") |
| s.2 | legal-repository-document.delete.r.when-the-delete-is-made | task:delete-held-schedule-confirm | yes, as a confirm-only task: `n_sched` already schedules a `ONE_TIME` callable with `op: erase` at `n_plan.outputs.result.at`, and `n_plan`'s groovy sets `deleteHeldAt`/`deleteHoldId` on hold — the mechanism exists today, so "confirm" (not "build") is the right task shape | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json lines 1215-1420 (n_plan groovy, n_holdW, n_holdQ, n_sched) |
| s.3 | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted (section 4) | task:recheck-delete-in-process-refused(-stored) | yes: `n_plan`'s groovy literally returns `str(imp.fileName) + ' is still being imported.'` when `!d.id && imp.id && imp.state == 'in-process'`, matching the row's wording exactly | same file, n_plan groovy body, the `in-process` branch |
| s.4 | legal-repository-document.delete.r.gone-for-good-once-the-message-goes (section 4) | task:recheck-delete-gone-for-good-screen/stored | yes: the cascade (`n_fdel`, `n_idel`, `n_ddel`) deletes the file, the import and the document with no history node anywhere in the automation | same file, `n_idel`/`n_ddel` titles "The import it came from" / "The document, with its custom fields"; no history-write node found in a scan of the file |
| s.5 | proof.repository-add-no-one-overrides-a-refusal (screen-only oracle) | task:recheck-add-no-override-refusal | yes, correctly one task only: `prd/proofs.md` oracle cell for this proof is `screen` alone, so `ua:test-author-agent` alone is right, no automation-agent twin needed | prd/proofs.md row for this proof id, oracle column |
| s.6 | proof.repository-delete-of-a-document-already-past-retention-leaves-nothing-for-the-run (oracle `stored, run, screen`) | task:recheck-delete-past-retention-screen + -stored | yes, two tasks is right per "which agent runs a test": the `run`/`stored` parts need `ua:automation-agent` (one task covers both), the `screen` part needs `ua:test-author-agent` | prd/proofs.md oracle column; SKILL.md "Which agent runs a test" |
| s.7 | the automation-owner note for build items (section 6) | task:delete-held-schedule-confirm, task:delete-retry-partial-failure | the plan's own disclosure that `app/src/clavia/repository/RepositoryListScreen.tsx` still shows the pre-PR634 disabled stub is true: `git branch -a` shows `feat/repository-download-delete-ui` exists only on `origin`, not merged into this worktree's base, and the file still has `disabled: true` on the Delete/Download menu items | `git branch -a`; `app/src/clavia/repository/RepositoryListScreen.tsx` lines ~753-757 and ~887-888 |

That is 7 opened items against 3 build rows + several no-build rows + several proof/agent checks — well past the 1-in-5 and 5-row floors.

## 3. Send back
None: nothing to send back. Both automation-owner-flagged build tasks describe a real, verified gap in the deployed automation (STOP fallback with no retry) and a real, verified mechanism already in place (the held one-time schedule), and the task text matches what the code does. The two build tasks are correctly sequenced (`delete-retry-partial-failure` needs `delete-held-schedule-confirm`), every test task's agent split matches the proof's oracle cell by the 3-line rule, and the plan is transparent about the unmerged UI PR rather than hiding it.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
