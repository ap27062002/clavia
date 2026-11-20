---
id: tasks-review.legal-request-side-and-level-access
kind: tasks-review
slice: slice.legal-request-side-and-level-access
reviewed_by: size-checker (fresh agent, wrote no task)
verdict: send-back
goes_to: none
cost: 0 reader runs, about 60k tokens, about 15 minutes
task_count: 423
range: 240 to 563
judged: 8f4e2d040535a09cd1ab735493a2180e1dd3d93dc96709e5bb81738d65a79858
---

# Size check: slice.legal-request-side-and-level-access

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-10-28.intake-depth) | yes |
| c.rows | rows to cover | 211 | 211 (74 in task rows, 137 in section 4) | yes |
| c.items | build items | 63 | 63 in section 2, but 5 automations changed on QA for rows of this slice are missing (see 3) | no |
| c.layers | layers | 3 | 3: automation, object, page | yes |
| c.moves | data moves | 1 | 1 (settings legalAccess keys), 1 move task | yes |
| c.proofs | proofs | 176 | 176; 340 test tasks = 164 proofs with a screen and a stored part x 2 agents + 12 single (166 ua:automation-agent, 174 ua:test-author-agent) | yes |
| c.range | range | 240 to 563 | low max(63, ceil(74/3)) + 1 + 176 = 240; high max(63, 74 x 3) + 1 + 340 = 563 | yes |
| c.count | tasks | 423 | 82 build + 1 move + 340 test = 423, inside 240 to 563 | yes |
| c.per-row | rows per build task | at most 3 | P08 0; no build task over 3 rows | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-request.r.which-gates-read-the-team-and-which-the-app-role | task:app-access-reads-five-keys | yes: parseLegalAccess reads the five keys, isLegalSide etc. answer from app roles | app:src/data/access.ts "export function parseLegalAccess" |
| s.2 | legal-repository-document.r.where-the-repository-sits | task:app-shell-rail-repository | yes: the rail is built from navFor(isLegalUser(me)) | app:src/clavia/Shell.tsx "navFor(isLegalUser(me))" |
| s.3 | legal-request.delete.r.only-a-legal-admin-may-delete | task:app-request-page-gates, task:auto-legal-intake-delete-request | yes: screen mayDelete = isLegalAdmin; server v23 on QA per ledger | app:src/clavia/intake/RequestPage.tsx "const mayDelete = isLegalAdmin(signedIn)"; be:docs/access-rollout/ledger.json "Legal Intake \| Delete Request" |
| s.4 | obj-lb-contract-review-clause.r.who-may-redline | task:app-review-screen | yes: controls behind isLegalUser | app:src/clavia/screens/ReviewScreen.tsx "const legal = isLegalUser(signedIn)" |
| s.5 | obj-lb-request.assign.r.only-the-legal-side-may-be-picked | task:app-assignee-picker-legal-side-only | yes, as owed: the TODO is in the code and the task says not built | app:src/clavia/intake/common.tsx "TODO(obj-lb-request.assign.r.only-the-legal-side-may-be-picked)" |
| s.6 | obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives | task:auto-lb-playbook-archive | yes: v21 deployed on QA matches the ledger | be:docs/access-rollout/ledger.json "LB \| playbook.archive" |
| s.7 | legal-request.r.roles-widen-who-may-read | task:auto-legal-intake-get-request, task:auto-legal-intake-list-comments-gated | yes; list-comments-gated is honestly marked held (compiler refuses), matching the ledger | be:docs/access-rollout/ledger.json "Legal Intake \| List Comments (gated)" |
| s.8 | legal-repository-document.share.r.only-the-owner-and-legal-admin-share | task:auto-legal-repository-list | no: List only answers canShare; the share itself is enforced by Legal Repository \| Share (6af9b6f1…), changed to v26 on QA, and no task touches it | be:docs/access-rollout/ledger.json "Legal Repository \| Share" |
| s.9 | obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over | task:app-playbook-change-owner-menu | no: the screen task alone cannot make a server rule true; LB \| playbook.change_owner (6ae915db…) has no task | be:docs/access-rollout/ledger.json "LB \| playbook.change_owner" |
| s.10 | legal-intake-settings.f.legal-access | task:settings-legal-access-five-keys | yes: one data move, waits on the answered one-way question q.legal-request-side-and-level-switch-order | be:docs/access-rollout/ledger.json "legalAccess: 4 new keys added" |
| s.11 | legal-intake-settings.legal-intake-create-request~legal-request.l.submitter (section 4) | task:test-legal-intake-a-lawyer-raises-her-own-request-and-holds-it-run | holds: the change moves only the gate; the ripple answer keep is unchanged | prd:part-4-requests (ripple table) "legal-request.l.submitter" |
| s.12 | legal-activity.legal-intake-update-field~legal-request.l.assignee (section 4) | task:test-a-legal-admin-assigns-and-sets-the-due-date-from-the-list-run | holds: ripple keep, status today in the book; only the gate moves | prd:part-4-requests/legal-activity/legal-intake-update-field.md "legal-activity.legal-intake-update-field~legal-request.l.assignee" |
| s.13 | obj-lb-document-version.finish-review~obj-lb-document-version.l.document (section 4) | task:test-each-level-widens-who-reads-a-request-run | holds for this change, though its source rule is unknown (waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved, outside this change) | prd:part-7-contracts/obj-lb-document-version/finish-review.md "finish-saves-a-new-version" |
| s.14 | section 4 rows citing obj-lb-playbook.set-audience (status draft) | test tasks of the playbook audience proofs | holds for this change: only the gate moves; the draft rule waits on q.playbook-sharing-view-choices | prd:part-2-playbooks "obj-lb-playbook.set-audience" |

Section 4: all 137 rows cite `see <book id>`; 55 distinct sources. 52 are link or history definition rows (no status column), 3 decided, 1 today, 1 unknown, 1 draft. I opened the unknown and draft ones (s.13, s.14) and two link ones (s.11, s.12). The reason "only the gate moves, the ripple is unchanged" holds for an access-gate change. Tasks waiting on q. ids (R03): the three on q.legal-request-side-and-level-switch-order are answered (dec.2026-11-19.side-and-level-switch-order); task:auto-lb-review-analyse-document waits on an open question and says so.

Padding: none found. The 340 test tasks are 2 per proof that has a screen and a stored part, as the size sum allows; no "verify" twins of build tasks; the two-task items (playbook.archive and archive-restore, Legal Document | Change and change-erase, add-note and add-note-mentions) cut different rows on one item. Too big: none (P08 0).

## 3. Send back

- s.8 / missing item: automation Legal Repository | Share (6af9b6f1a8d78841dab06c2b, changed and deployed on QA per the ledger) has no the build items section item and no task, yet it is the server gate of legal-repository-document.share.r.only-the-owner-and-legal-admin-share (the caller gate and the "shared-with person is on the Legal side" check). Add the item and a task `task:auto-legal-repository-share` naming that row; keep task:auto-legal-repository-list on it only for its canShare answer.
- s.9 / missing item: automation LB | playbook.change_owner (6ae915db96b0a2559c467de3, saved on QA, never deployed, per the ledger) has no item and no task, yet obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over and .r.who-may-be-the-new-owner are server rules. Add the item and a backend task, marked owed (not deployed).
- missing item: automation Legal Document | Propose Edits (6aeb715fa3092015b2aa493a, changed and deployed on QA per the ledger) is a different automation from Legal Document | Propose Edit (6aed5648ad938653b0173d49), which the build items section has; it used a hard-coded LEGAL_ROLES set that counts the share role Admin as Legal (ledger "why"). Add it with a task on the legal-document.propose-edits-by-chat rows.
- missing item: automations Legal Repository | Filing (6afb456e3f798f3a6f5f5042) and its QA app binding copy (6afb81e4ae623e4378f9264b) changed their Legal and Legal Admin gate on QA per the ledger; no task. Add them on legal-repository-document.r.only-legal-roles-use-the-repository, or the filing row they gate.
- The notes section of tasks.md names these automations as "not in the build items section because the sync step could not run". That says the inventory is behind, not that the work is absent: hand-to-nebula and prove read the task table, so these changes would go unbriefed and unproven. Run the sync (dev-loop sync_items.py, or export them from QA into backend/entities/) so P06 resolves, then add them. The count stays well inside the range.

## 4. Skill problems
- plan-tasks, step 2: P06 and P21 only check items that are in section 2; nothing compares section 2 against a change ledger or tenant list when work was built before the plan, so items named only in section 6 pass every check. Smallest fix: a report check that flags any entity id named in section 6 notes as "not in section 2" (or in a ledger file the slice cites) with no task.
- plan-tasks, test task text: the `-run` twin of a proof with both parts copies the whole oracle including the `screen:` lines (for example task:test-a-reload-starts-the-pane-clean-run), so the automation agent's task reads like the screen task. Smallest fix: start.py writes only the stored part into the `-run` task text and only the screen part into the `-screen` one.
