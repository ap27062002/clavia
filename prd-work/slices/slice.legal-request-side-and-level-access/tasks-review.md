---
id: tasks-review.legal-request-side-and-level-access
kind: tasks-review
slice: slice.legal-request-side-and-level-access
reviewed_by: size-checker round 2 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, about 35k tokens, about 8 minutes
task_count: 428
range: 245 to 563
judged: 07265d2ca911acdd61d29afe603b161fdc569401dcee25d51927ec2e24183698
---

# Size check: slice.legal-request-side-and-level-access

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-10-28.intake-depth) | yes |
| c.rows | rows to cover | 211 | 211: 74 to build, 137 in section 4 (unchanged since round 1; check.py P02 0) | yes |
| c.items | build items | 68 | 68: round 1's 63 plus the five QA automations round 1 named (section 2 lines for Share, playbook.change_owner, Propose Edits, Filing, Filing QA app binding) | yes |
| c.layers | layers | 3 | 3: automation, object, page | yes |
| c.moves | data moves | 1 | 1 (settings legalAccess keys), 1 move task | yes |
| c.proofs | proofs | 176 | 176; test tasks 340 (166 -run, 174 -screen); the new items reuse agreed proofs, so no new test tasks | yes |
| c.range | range | 245 to 563 | low max(68, ceil(74/3)) + 1 + 176 = 245; high max(68, 74 x 3) + 1 + 340 = 563; size-first.json moves line says why | yes |
| c.count | tasks | 428 | 87 build + 1 move + 340 test = 428, inside 245 to 563 | yes |
| c.per-row | rows per build task | at most 3 | P08 0; the five new tasks name one or two rows each | yes |

## 2. Rows I opened
Round 1's samples s.1 to s.7 and s.10 to s.14 still hold (those rows and tasks are unchanged). This round opened every row round 1 failed, plus the rows the new items carry.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.8 | legal-repository-document.share.r.only-the-owner-and-legal-admin-share | task:auto-legal-repository-share | yes: the task moves the server gate (caller and each shared-with person) of Share to settings legalAccess; ledger shows the change deployed on QA; entity now exported | be:docs/access-rollout/ledger.json "Legal Repository \| Share"; be:docs/access-rollout/before/6af9b6f1a8d78841dab06c2b_v25.ts "legalTeamId"; backend/entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_12.json |
| s.9 | obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over, .r.who-may-be-the-new-owner | task:auto-lb-playbook-change-owner | yes, as owed: the task removes the hard-coded LEGAL_ROLE_IDS and ADMIN_ROLE_IDS; it is marked saved, never deployed, matching the ledger's latest row ("v8 saved, NOT deployed") | be:docs/access-rollout/ledger.json "LB \| playbook.change_owner"; be:docs/access-rollout/before/6ae915db96b0a2559c467de3_vx.ts "LEGAL_ROLE_IDS" |
| s.15 | legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats | task:auto-legal-document-propose-edits | yes: the task drops the LEGAL_ROLES set that counted the share role Admin as Legal; a separate item from Propose Edit (6aed5648…) | be:docs/access-rollout/ledger.json "Propose Edits"; be:docs/access-rollout/before/6aeb715fa3092015b2aa493a_v2.ts "LEGAL_ROLES" |
| s.16 | legal-repository-document.r.only-legal-roles-use-the-repository | task:auto-legal-repository-filing | yes: the Legal and Legal Admin tests move off legalTeamId and its fallback to settings legalAccess | be:docs/access-rollout/ledger.json "Filing"; be:docs/access-rollout/before/6afb456e3f798f3a6f5f5042_v7.ts "legalTeamId" |
| s.17 | legal-repository-document.r.only-legal-roles-use-the-repository | task:auto-legal-repository-filing-qa-app-binding-lb-862 | yes: same gate on the QA-only copy; its item says "new, searched" in backend/entities and explains why the Orbit export cannot hold it (P18 0); P09 0, as it is a different item from s.16 | be:docs/access-rollout/before/6afb81e4ae623e4378f9264b_v0.ts "legalTeamId" |
| s.18 | proof.repository-share-a-legal-admin-sets-everyone-and-removes-a-viewer, proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | their -run and -screen test tasks | yes: both proofs are agreed and already had test tasks; the new backend tasks name them, so S8 proves the server change | tasks.md section 3 test rows for these proofs |
| s.19 | -run test tasks (all 166) | e.g. task:test-a-reload-starts-the-pane-clean-run | fixed since round 1: no -run task text holds a `screen:` line now (the three hits for "screen:" are -screen tasks whose names contain "run") | tasks.md "task:test-a-reload-starts-the-pane-clean-run \| test run on QA: stored:" |

Too few: none left. The five automations round 1 found are items with tasks; I found no other entity id named in the notes without a task. Too many: none; the five new tasks are one item each, no verify twins.

Note for the planner, not a fault: the section 6 lines "Not in the inventory, so P06 blocks them" and "Sync step not run" are now stale (four of the five are in backend/entities and inventory.json, and P06 is 0). Tidying them changes tasks.md, so it needs a fresh judged hash and review; it does not change any task, so it can wait for the next plan change.

## 3. Send back
None: round 1's faults are fixed (each missing automation has a section 2 item and a task naming its rows and an agreed proof), every count matches, and no sample row fails.

## 4. Skill problems
- plan-tasks, notes section: nothing flags a section 6 note that claims a check blocks when check.py shows it at zero, so stale notes survive a fix round. Smallest fix: P-report that greps section 6 for "P<nn> blocks" and warns when that check's block count is zero.
