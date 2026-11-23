---
id: tasks.legal-activity-legal-intake-change-deal-team
kind: tasks
slice: slice.legal-activity-legal-intake-change-deal-team
change: chg.2026-11-24.change-deal-team-caller-test
planned_by: task-planner-lb1021
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Tasks: slice.legal-activity-legal-intake-change-deal-team

Written by hand after the build, from the template. `start.py` refused to write it: the slice's proofs are not ready (no agreed row for legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes, legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once or legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side for their changed sentences, and the three lb995 rows were agreed for the old sentences). The proofs step (write-proofs for feat.intake-work, `--slice` this folder) is owed before `check.py` can pass P05 and P20, so `weigh.py` was not run and section 1 holds the counts by hand. The build tasks below that are marked **done** were built in commit 274b9388 (Change Deal Team v29 saved and deployed on QA; the Deal Team tab's gates).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-work | features.md row whose part (part-4-requests) holds the touched action; the action's own feature is feat.intake-work.scope.prototype-controls |
| depth | full | features.md |
| rows to cover | 16 | cases.md sections 3 to 7: 10; chg.md changed: 6 (counted by hand, start.py wrote nothing) |
| rows that need no build | 4 | section 4 |
| rows to build | 12 | rows to cover minus section 4 |
| proofs | 3 agreed, all stale | prd/proofs.md: proof.lb995-a-known-user-joins-the-deal-team-once, proof.lb995-the-stakeholder-picker-with-nobody-left-and-an-entry-kept-with-no-id, proof.lb995-taking-the-assignee-off-the-deal-team-unassigns; the decided rule has no row |
| build items | 4 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full |
| range | not weighed | weigh.py not run while the proofs are not ready |
| first range | none | size-first.json not written |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (from scripts/common.py):
     automation (backend): automation ua:automation-agent
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks -->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Intake \| Change Deal Team | automation | the add and remove caller tests, the never-remove-the-requester test, the assignee row's removal | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json "boolean callerIsAssignee = meId && meId" | 6add009bf14ba609d4f885d9 |
| code-app: Clavia app | page | the Deal Team tab's gates (fe:clavia/intake/RequestPage.tsx, fe:clavia/intake/dealTeamAccess.ts) | fe:clavia/intake/RequestPage.tsx "const teamPowers = dealTeamPowers(" | fe |
| code-app: Clavia app, comment step | page | the comment step and the Word-tag prompt offer an add the run now refuses (fe:clavia/intake/dealTeamStep.tsx, fe:clavia/intake/wordTagPrompt.tsx) | fe:clavia/intake/dealTeamStep.tsx "const gate = request ? mentionGate(named, request, { legal })" | fe |
| automation: Legal Intake \| Change Deal Team, side | automation | whose side an added entry carries, if the PM picks the caller's side | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json "LEGAL_SIDE_T) ? 'legal' : 'business'" | 6add009bf14ba609d4f885d9 |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:change-deal-team-split-caller-test | **done in 274b9388 (v29 on QA):** the run refuses an add unless the caller is the assignee or already has an entry, refuses a remove unless the caller is the assignee or a requester on the legal side (legalAccess side roles), refuses removing the requester for every caller, and writes nothing on any refusal; writers: none other, the run is the only writer of properties.dealTeam it changes | backend | automation: Legal Intake \| Change Deal Team | legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | proof.lb995-a-known-user-joins-the-deal-team-once | none | automation | ua:automation-agent | none: reads the request, the user and the settings row by id, limit 1 | none |
| task:change-deal-team-assignee-row-removes | **done in 274b9388 (v29 on QA):** removing the assignee works when the list holds no entry for them and clears both assignee and assigneeName; the thread line names them by entry name or stored assignee name | backend | automation: Legal Intake \| Change Deal Team | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | none | automation | ua:automation-agent | none: one request by id | none |
| task:change-deal-team-requester-by-email | **open, not built:** the never-remove-the-requester test also matches a requester kept by email only, by reading the removed person's email in the user lookup (fields today: id, name, username, deleted) | backend | automation: Legal Intake \| Change Deal Team | legal-activity.legal-intake-change-deal-team.k.a-requester-kept-by-email | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | task:change-deal-team-split-caller-test | automation | ua:automation-agent | none: the lookup is by id, limit 1 | none |
| task:deal-team-tab-gates | **done in 274b9388:** in fe:clavia/intake/dealTeamAccess.ts the new dealTeamPowers works out mayAdd (assignee or on the deal team) and mayRemove (assignee or legal requester, matched on id or email); in fe:clavia/intake/RequestPage.tsx Add a stakeholder is greyed with a reason when !mayAdd, Remove on the assignee's row and on deal-team rows calls Change Deal Team's remove when mayRemove and is greyed with a reason otherwise, and the requester's row stays not pickable; canAssign is no longer used there; searched: dealTeamPowers\|mayRemove\|canRemove in app/src: none before; callers: changeTeam\|dealTeamPowers in app/src: RequestPage.tsx only | frontend | code-app: Clavia app | legal-activity.legal-intake-change-deal-team.t.remove | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | task:change-deal-team-split-caller-test | page | ua:code-app-agent | none: one request on screen | none |
| task:deal-team-tooltip-words | **waits on the PM:** the greyed Remove item, the greyed Add a stakeholder button and the run's refusals show the PM's words (today the screen's own); callers: dealTeamPowers\|mayRemove in app/src: RequestPage.tsx only | frontend | code-app: Clavia app | legal-activity.legal-intake-change-deal-team.k.remove-and-add-words | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | task:deal-team-tab-gates | page | ua:code-app-agent | none: words only | q.legal-activity-change-deal-team-remove-and-add-words |
| task:comment-step-for-a-writer-who-may-not-add | **waits on the PM:** in fe:clavia/intake/dealTeamStep.tsx and fe:clavia/intake/wordTagPrompt.tsx the add step is offered as the PM decides to a Legal writer who is neither the assignee nor on the deal team; callers: useDealTeamStep\|changeDealTeam in app/src: CommentsPane.tsx, RequestPage.tsx, wordTagPrompt.tsx | frontend | code-app: Clavia app, comment step | legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add | proof.lb995-a-known-user-joins-the-deal-team-once | task:change-deal-team-split-caller-test | page | ua:code-app-agent | none: one comment at a time | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add |
| task:deal-team-entry-side | **waits on the PM:** an added entry's side follows the PM's answer (the run takes the person's side role today; nothing to build if the PM keeps that, else the run reads the caller's side) | backend | automation: Legal Intake \| Change Deal Team, side | legal-activity.legal-intake-change-deal-team.k.whose-side, legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | proof.lb995-a-known-user-joins-the-deal-team-once | none | automation | ua:automation-agent | none: one add | q.legal-activity-change-deal-team-whose-side-an-entry-carries |
| task:assignee-takes-themselves-off | **waits on the PM:** v29 lets the assignee remove their own row and unassign; if the PM says no, the run and the tab refuse it | backend | automation: Legal Intake \| Change Deal Team | legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | task:change-deal-team-assignee-row-removes | automation | ua:automation-agent | none: one request | q.legal-activity-change-deal-team-the-assignee-takes-themselves-off |
| task:whom-a-member-may-add | **waits on the PM:** whom a non-legal deal-team member may add follows the PM's answer (any user today) | backend | automation: Legal Intake \| Change Deal Team | legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add | proof.lb995-a-known-user-joins-the-deal-team-once | task:change-deal-team-split-caller-test | automation | ua:automation-agent | none: one add | q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add |
| task:deal-team-entry-title | **not buildable here:** an entry's title has no source since member rows stopped being read; goes back to write-prd (f.2026-11-02-deal-team-title-has-no-source, out of slice: slice.legal-activity-legal-intake-change-deal-team-title); callers: changeTeam\|dealTeamPowers in app/src: RequestPage.tsx only | frontend | code-app: Clavia app | legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side | proof.lb995-a-known-user-joins-the-deal-team-once | none | page | ua:code-app-agent | none: one add | none |
| task:test-add-and-remove-split | a test run proves the split on QA: a non-legal deal-team member's add goes through, their remove is refused, a legal admin who is neither assignee nor requester is refused a remove, a legal requester removes, and removing the requester is refused for every caller, with nothing written on a refusal (needs a new agreed row for the decided rule: proofs step owed) | test | test: deal-team add and remove by part | legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | proof.lb995-a-known-user-joins-the-deal-team-once | task:change-deal-team-split-caller-test, task:deal-team-tab-gates | test | ua:automation-agent | none: one request, five callers | none |
| task:test-assignee-removal | a test run proves taking the assignee off clears assignee and assigneeName in one save and writes one team line (proof row stale: rewrite for the new sentence) | test | test: take the assignee off the deal team | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | task:change-deal-team-assignee-row-removes | test | ua:automation-agent | none: one request | none |
| task:test-stakeholder-picker | a screen test proves the picker with nobody left and an entry kept with no id (proof row stale: rewrite with an adder who is the assignee or on the deal team) | test | test: Add a stakeholder with nobody left | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | proof.lb995-the-stakeholder-picker-with-nobody-left-and-an-entry-kept-with-no-id | task:deal-team-tab-gates, task:deal-team-entry-side | test | ua:automation-agent | none: one request | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | a carried-out change still writes one team line, a refusal writes none | see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | an add and a refused remove on one request | task:test-add-and-remove-split |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | the platform user is never changed, only the request's entry | see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | an add of a known user | task:test-add-and-remove-split |
| legal-activity.legal-intake-change-deal-team~legal-activity.history.thread | the thread line copies the same fields as before | see legal-activity.history.thread | an add on one request | task:test-add-and-remove-split |
| legal-activity.legal-intake-change-deal-team.k.same-time | the chg row only says what the code does today; the re-read is out of slice (slice.legal-activity-legal-intake-change-deal-team-same-time) | see legal-activity.legal-intake-change-deal-team.k.same-time | two adds on one request at once | task:test-add-and-remove-split |

## 5. Read limits
None: limits.md lists 170 lines, all "not shown"; the scale finder traced none from this run, which reads the request, the user and the settings row by id with limit 1.

## 6. Notes for the person
- The proofs step is owed: the decided rule has no agreed row, and the three lb995 rows were agreed for the old sentences (one expects a legal admin off the deal team to add, which the rule now refuses). Until it runs, plan-tasks' check fails P05 and P20, and prove cannot mark the slice done.
- The repo export of Change Deal Team is v27; QA runs v29. The v29 copy in backend/docs/access-rollout/after/ was removed from the branch by commit 3053136f, so the export must be refreshed (S7, backend refresh) before any changeset or re-import from the repo.
- Five tasks wait on the PM: q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add, q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add, q.legal-activity-change-deal-team-the-assignee-takes-themselves-off, q.legal-activity-change-deal-team-whose-side-an-entry-carries, q.legal-activity-change-deal-team-remove-and-add-words. Review finding rv2.01 is handed to the PM with the first.
- One task is open and needs no PM answer: task:change-deal-team-requester-by-email (a requester kept by email only can still be removed).
- depth full is chosen in features.md.
