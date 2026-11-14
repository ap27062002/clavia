---
id: tasks-review.legal-repository-document-set-terminated
kind: tasks-review
slice: slice.legal-repository-document-set-terminated
reviewed_by: fresh size checker, wrote no task of this slice
verdict: pass
goes_to: none
cost: 1 reader run, this session, about 10 minutes
task_count: 2
range: 1 to 2
judged: 1cb8392ff1ca11081ac90b40888b1abf576b5a24582c6c255535207ba2e519c1
---

# Size check: slice.legal-repository-document-set-terminated

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 1 | 1: cases.md section 6, the one history row (chg.md's two `changed` ids are the action and screen ids themselves, neither a rule/ripple/part-way/field/link/state/condition/history/keep/case/screen-text row, so start.py is right not to count them) | yes |
| c.nobuild | rows that need no build | 1 | 1: the history row — confirmed independently: `legal-repository-document.history.none`'s own page (`writes_history: []` on this action's `00-about.md`), and the shipped `terminated` op in `be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json` only sets `terminatedOn`, `terminatedWhileInForce`, `eraseNotBefore`-style fields and `lastUpdated` — no history/audit/log/activity write anywhere in that op | yes |
| c.build | rows to build | 0 | 0 | yes |
| c.proofs | proofs | 1 | 1: `proof.repository-details-terminated-and-undone` in prd/proofs.md, status agreed, proving `legal-repository-document.set-terminated.r.terminated-ends-it-that-day` and `legal-repository-document.set-terminated.r.undo-clears-the-date`; its oracle cell reads `screen, stored`, so it needs one test task per agent | yes |
| c.items | build items | 0 | 0: confirmed the control and the op both already exist and run today — nothing to build to reach the one row | yes |
| c.count | tasks | 2 | 2, inside 1 to 2 | yes |
| c.per-row | tasks per row to build | 0 build tasks for 0 build rows | 0 build tasks + 2 test tasks for the 1 proof (screen, stored) | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.set-terminated~legal-repository-document.history.none | task:test-terminated-and-undone-stored (section 4's named test task) | yes, no-build holds: re-read the `terminated` case in the Update automation myself; it writes only `terminatedOn`, `terminatedWhileInForce`, retention-erase fields and `lastUpdated`, nothing history-shaped, on both the terminate and the undo direction | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "case 'terminated': ... set('terminatedOn', ...); set('terminatedWhileInForce', ...)" |
| s.2 | proof.repository-details-terminated-and-undone (screen half) | task:test-terminated-and-undone-screen | yes: the task's given/when/then wording (Ana terminates then undoes Birch Labs NDA; Meera terminates the already-expired Orbit MSA and the auto-renewing Kestrel DPA 2015) matches the proof's own given/when/then word for word, including the Status-cell and Last-updated screen checks the proof's `expected` names | prd/proofs.md proof.repository-details-terminated-and-undone |
| s.3 | proof.repository-details-terminated-and-undone (stored half) | task:test-terminated-and-undone-stored | yes: the proof's `oracle` is `screen, stored`, so two test tasks are required, not one; this task's wording matches the proof's `stored:` lines (7 years from the termination day for Birch and Kestrel, from the old expiry day for Orbit) and correctly `needs` the screen task first | prd/proofs.md proof.repository-details-terminated-and-undone |

## 3. Send back
None: nothing to send back. I checked the two hard parts this slice's own `decisions-review.md` flagged as residual risk (`hp.undo-is-a-separate-button-not-the-dropdown`, `hp.stale-mounted-today-can-misdate-a-termination`): neither names a row to cover in `cases.md`/`chg.md`, and neither has an agreed `prd/proofs.md` row of its own yet, so `check.py` P02/P03/P05 correctly ask nothing of this plan for them. A task built against them now would name a row or proof this slice does not have, which P03 blocks. They are correctly left for a later write-proofs run, not for this plan to absorb.

## 4. Skill problems
None for plan-tasks itself in this review.
