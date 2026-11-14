---
id: tasks-review.legal-counterparty-name-add
kind: tasks-review
slice: slice.legal-counterparty-name-add
reviewed_by: size-checker-lb747
verdict: pass
goes_to: none
cost: 1 reader run, this session, about 25 minutes
task_count: 10
range: 7 to 12
judged: 1684fcee7190ab58dc576c9b87566490a91726a52e1ce404b80fb4d8b3c4c3f3
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-counterparty-name-add

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 3 | 3: cases.md section 6 (1 history row) + chg.md changed (2 rule ids) | yes |
| c.nobuild | rows that need no build | 2 | 2: history.none, spaces-around-a-name | yes |
| c.build | rows to build | 1 | 1: a-drafts-name-joins-on-submit | yes |
| c.proofs | proofs | 6 | 6 agreed rows in prd/proofs.md proving legal-counterparty-name.add.r.* ids | yes |
| c.items | build items | 1 | 1: automation: Legal Intake \| Create Request | yes |
| c.count | tasks | 10 | 10, inside 7 to 12 | yes |
| c.per-row | tasks per row to build | 1 build task for 1 row | 1 build task + 9 test tasks for 6 proofs | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | task:intake-submit-joins-counterparty-list | yes, as a build (not a no-build row): opened the locally saved automation (version 7) and both of its called sub-automations; none writes legal_counterparty_name; prd-work/inventory.json's own cached writes list for the same automation at version 24 (17 versions ahead) still names no legal_counterparty_name. The no-build treatment this slice's today.md and chg.md implied does not hold at the highest known version | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Legal Intake \| Create Request"; prd-work/inventory.json automation 6adca356a9322f77ca4a336b "writes": ["legal_activity", "legal_intake_settings", "legal_request"] |
| s.2 | legal-counterparty-name.add.r.spaces-around-a-name | task:test-counterparty-trimmed-new-name-stored (section 4's named test task) | yes, no-build holds: book status is decided (not today), so opened anyway; the trim runs in n_plan before the match, and the frontend's commit() refuses an only-spaces type-in before it is ever sent | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "replaceAll(/\s+/, ' ')"; fe:clavia/repository/RepositoryDocumentPage.tsx "if (!trimmed" |
| s.3 | legal-counterparty-name.add~legal-counterparty-name.history.none | task:test-drafts-joins-on-submit-stored (section 4's named test task) | yes, no-build holds: add.md's writes_history is [], and the new build task's own task cell promises only one write, to legal_counterparty_name | book: legal-counterparty-name.add (writes_history: []); 00-about.md section 11 |
| s.4 | legal-counterparty-name.add.r.two-near-names-at-once (old rule, proof-only) | task:test-counterparty-two-near-names-stored | yes: the merged automation-agent task's setup matches the proof's own given/when/then word for word, and the proof's then cell names nothing a screen shows that the stored read and the save's own response do not already cover, confirming the merge from two tasks to one | prd/proofs.md proof.repository-details-counterparty-two-near-names-at-once |
| s.5 | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit (via its stored test) | task:test-drafts-joins-on-submit-stored | yes: the proof's then cell ("no row while unsubmitted... exactly one row once submitted") matches the task's own wording, and the task correctly needs task:intake-submit-joins-counterparty-list | prd/proofs.md proof.repository-details-counterparty-drafts-name-joins-only-on-submit |

## 3. Send back
One round already folded in before this review was written: the first draft split proof.repository-details-counterparty-two-near-names-at-once and proof.repository-details-counterparty-add-fails-leaves-record-saved into a screen task and a stored task each (twelve tasks total). Opened both proofs' then cells: neither names a screen behaviour beyond a document field value and "no error", which the stored read and the automation's own save response already return — SKILL.md's exception for a single automation-agent task applies to both. Sent back to merge into task:test-counterparty-two-near-names-stored and task:test-counterparty-add-fails-stored; the planner merged them, dropped the two now-redundant screen tasks, and reduced the plan to ten tasks. This review judges that merged, 10-task plan (judged: hash above matches tasks.md now).

## 4. Skill problems
None for plan-tasks itself in this review. The one substantive miss this round surfaced — a required row treated as needing no build when it needed one — is logged against check-today's today.md (went-wrong.md), not against plan-tasks' own checks or cards.
