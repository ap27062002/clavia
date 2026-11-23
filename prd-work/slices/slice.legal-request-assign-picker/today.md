---
slice: slice.legal-request-assign-picker
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-995
made_at: 2026-11-21T12:00:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: the assignee picker offers only the Legal side, and a lawyer's Deal Team Remove on the assignee is greyed

Read at fbd6ca7c (origin/main, "Intake part 2: Slack form, ..."), branch lb-995, before the fix.
The fix has since been committed on this branch by another agent (46e304ff, "LB-995: only
Legal-side people can be given a request ..."), in `app/` (common.tsx, RequestPage.tsx,
intakeRecords.ts, access.ts) and on QA. Every claim below is about the code at fbd6ca7c
(`git show fbd6ca7c:<file>`). Each quote was picked from a line that HEAD and the working tree both
still hold; where HEAD's own line has since changed, the claim says what HEAD's line did, in words.
The backend copy read is the copy of `Legal Intake | Update Field` that was deployed on QA before
the fix, version 33 (`backend/docs/access-rollout/before/6adca4097922217b4163b717_v33.json`, kept as
the revert copy in the access-rollout ledger). The `backend/entities` export (version 12) is an
older UAT copy and was not used; its assignee code is word for word the same. After the fix QA runs
version 34 (deployed #26, ledger entry of 2026-11-21).

## 1. The ask
> Atlas LB-995 (Bug, Normal, UI+BE), found by the Intake role test sheet on QA, 21 Nov, rows R-28
> and R-16. R-28: book rule obj-lb-request.assign.r.only-the-legal-side-may-be-picked says a request
> may be given only to someone on the Legal side (a Legal access role listed in
> `legal_intake_settings.legalAccess.legalSideRoleIds`, any level), the system refuses otherwise,
> and the picker offers nobody else. Today the picker lists every app user, and `Legal Intake |
> Update Field` only checks that the caller is a legal admin; its `assignee` case saves any user id.
> R-16: on the request page's Deal Team list, the assignee's row ⋯ Remove unassigns through Update
> Field (legal admin only), but the item is enabled for a lawyer who is not an admin, and the server
> then refuses. Fix: show it disabled for anyone but a legal admin, reason "Only a legal admin can
> assign a request". Not changed on purpose: any Legal-side person adds and removes deal team
> members; only a legal admin deletes a request; legal reads every request.

The old gap row `seed:legal-request-the-assignee-picker-offers` names this slice, but it is
`dropped` (its reason says the rule sat on a removed page and the PM must decide again; since then
dec.2026-11-19.side-and-level-roles-given-by-six-teams decided it), so it is not a confirmed row
and is not listed below. The ticket is the ask.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: obj-lb-request.assign.r.only-the-legal-side-may-be-picked,
legal-activity.legal-intake-change-deal-team.t.remove, screen.intake-list.assignee-option,
screen.request-page.assignee-option, screen.request-page.remove-stakeholder.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-request.assign.r.only-the-legal-side-may-be-picked | part-4-requests/obj-lb-request/assign.md | changes | the rule is decided and right; its own words say "no code refuses this today", which the fix makes false, so its sentence is brought up to date at write-back | t.01, t.04 |
| obj-lb-request.assign.x.a-requester-cannot-be-given-it | part-4-requests/obj-lb-request/assign.md | reads | the example the build must meet: a requester is refused and never offered | t.01, t.04 |
| obj-lb-request.assign.k.who-may | part-4-requests/obj-lb-request/assign.md | reads | the who-may case points at the rule; its answer does not change | t.01 |
| obj-lb-request.assign | part-4-requests/obj-lb-request/assign.md | reads | the removed page that holds the rule; the live write is legal-activity.legal-intake-update-field | t.04 |
| obj-lb-request | part-4-requests/obj-lb-request/00-about.md | not touched | the old record; the assignee now lives on legal_request | n/a: the old record is not read or written by the picker or by Update Field |
| obj-lb-request.f.assignee | part-4-requests/obj-lb-request/00-about.md | not touched | named by the rule's uses; the field written today is legal-request.f.assignee | n/a: the old record's field is not written by any assign path today |
| obj-lb-request.c.may-touch | part-4-requests/obj-lb-request/00-about.md | not touched | named by the rule's uses; who may act is not what this slice changes | n/a: the caller's own gate (legal admin) does not change |
| dec.2026-11-19.side-and-level-roles-given-by-six-teams | decisions/dec.2026-11-19.side-and-level-roles-given-by-six-teams.md | reads | the decision the rule rests on: the Legal side is a Legal access role, given by a team or directly | t.05 |
| screen.intake-list.assignee-option | screens/part-4-requests.md | changes | its words say "one item per user of the app", which is what the code does and what the rule forbids | t.01, t.02 |
| screen.request-page.assignee-option | screens/part-4-requests.md | reads | "the same assignee menu" as the list's; it names no list of people of its own, so its words stay | t.01 |
| screen.request-page.remove-stakeholder | screens/part-4-requests.md | changes | its words name which rows cannot be picked (the person who asked, a row kept with no id) and not the assignee's row for someone who is not a legal admin | t.09, t.10, t.11 |
| legal-activity.legal-intake-change-deal-team.t.remove | part-4-requests/legal-activity/legal-intake-change-deal-team.md | changes | the same gap in the screen text row: it says the assignee's row unassigns, not that only a legal admin can pick it | t.09, t.12 |
| legal-activity.legal-intake-change-deal-team | part-4-requests/legal-activity/legal-intake-change-deal-team.md | reads | who_may lawyer and legal admin for the deal team: deliberately unchanged | t.10, t.13 |
| legal-activity | part-4-requests/legal-activity/00-about.md | not touched | thing of the screen text row; no field of it changes | n/a: no activity line changes its words or kind |
| legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | part-4-requests/legal-activity/legal-intake-update-field.md | reads | added by reader: the rule that only a legal admin assigns; the Deal Team Remove on the assignee's row must follow it on the screen as the picker already does | t.03, t.08, t.09 |
| legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | part-4-requests/legal-activity/legal-intake-update-field.md | reads | added by reader: the name-only and unassign paths, which the ticket keeps as they are | t.06, t.07 |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | part-4-requests/legal-activity/legal-intake-update-field.md | changes | added by reader: the ripple row says the run "reads no record to check either"; after the fix it reads the picked person's roles | t.04, t.05 |
| obj-lb-request.assign.r.unassign-is-the-same-control | part-4-requests/obj-lb-request/assign.md | reads | added by reader: choosing nobody stays allowed with no side test | t.07 |
| legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | part-4-requests/legal-activity/legal-intake-change-deal-team.md | reads | added by reader: a server path that also clears the assignee, through the deal team | t.13 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/common.tsx | n/a | n/a | yes | added by reader: `AssigneeButton` (the gate) and `AssigneeMenu` (the list of people) live here; at HEAD `AssigneeMenu` built its list as `people.users.map((u) => ({ id: u.id, name: u.name }))`, every app user, under a TODO naming this rule |
| fe:data/members.ts | n/a | n/a | yes | added by reader: `canAssign` is `isLegalAdmin(me)`, the screen gate for assigning |
| fe:data/intakeRecords.ts | n/a | n/a | yes | `useAppUsers` reads the platform USER lookup, first 200 users, and `usePeople` hands them to every picker |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the Deal Team list (`teamNames`) and its ⋯ menu (`teamRemove`); at HEAD the assignee's row returned a live Remove that runs `assign(r, null)`, with no `canAssign` test |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: an older UAT export of `Legal Intake \| Update Field`; the QA copy deployed before the fix (v33, below) was read instead, and its assignee code is the same |
| be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json | n/a | n/a | yes | added by reader: `Legal Intake \| Update Field` as deployed on QA before the fix (v33): reads the caller's roles and teams, refuses an assignee change from anyone but a legal admin, and in `case 'assignee'` stores the handle and name it was handed |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | yes | `Legal Intake \| Change Deal Team`: removing the person who has the request also unsets the assignee |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/ENTITY_TYPE/OBJ_lb_request_3.json | 3 | 3 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json | 1 | 1 | no | skipped: listed only because it names the table OBJ_lb_request, OBJ_lb_request_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/ENTITY_TYPE/OBJ_lb_request_document_1.json | 1 | 1 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/ENTITY_TYPE/OBJ_lb_routing_rule_1.json | 1 | 1 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json | 2 | 2 | no | skipped: listed only because it names the table OBJ_lb_request, OBJ_lb_request_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json | 2 | 2 | no | skipped: listed only because it names the table OBJ_lb_request, OBJ_lb_request_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json | 2 | 2 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_3.json | 3 | 3 | no | skipped: listed only because it names the table OBJ_lb_request, OBJ_lb_request_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json | 4 | 4 | no | skipped: listed only because it names the table OBJ_lb_request, OBJ_lb_request_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_3.json | 3 | 3 | no | skipped: listed only because it names the table OBJ_lb_request; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_1.json | 1 | 1 | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: listed only because it writes legal_request, which a seed or called automation reads; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:clavia/intake/dealTeamStep.tsx | n/a | n/a | no | skipped: listed only because it starts legal-activity.legal-intake-change-deal-team; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: listed only because it starts legal-activity.legal-intake-change-deal-team; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:data/bindings.ts | n/a | n/a | no | skipped: listed only because it names the table OBJ_lb_request_activity, legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:data/callables.ts | n/a | n/a | no | skipped: listed only because it names automation 6add009bf14ba609d4f885d9; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:data/contracts.ts | n/a | n/a | no | skipped: listed only because it names the table OBJ_lb_request_activity, legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: listed only because it names the table legal_activity; it neither builds the assignee list, nor reads or writes who may be given a request, nor draws the Deal Team Remove item |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The assignee menu offers every user of the app. At HEAD `AssigneeMenu` built its list from `people.users` with no filter, and a pick hands `people.byId.get(id)`, any user, to `assign`. Nothing in the file tests a person's side; its TODO said the browser could not tell a lawyer from a requester. | obj-lb-request.assign.x.a-requester-cannot-be-given-it | fe:clavia/intake/common.tsx "onPick={(id) => void assign(r, people.byId.get(id) ?? null)}" | no |
| t.02 | `people.users` is the platform USER lookup, read once, at most 200 users from offset 0, with id and name only; no role ids come with them. | screen.intake-list.assignee-option | fe:data/intakeRecords.ts "lookupType: 'USER', page: { limit: PEOPLE_LIMIT, offset: 0 }" | yes |
| t.03 | Update Field refuses an `assignee` change from a caller who is not a legal admin, with the words "Only a legal admin can assign a request, so nothing was changed." and writes nothing. | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "else if (field == 'assignee' && !legalAdmin)" | yes |
| t.04 | Update Field's `case 'assignee'` stores whatever user id and name it is handed. It reads nothing about the person picked: no role, no team, no side. A searched grep of the file for the picked id next to a role read finds none; the only role read is the caller's. So a legal admin can give a request to a requester by a hand call, and the run takes it. | legal-activity.legal-intake-update-field~legal-request.l.assignee | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "set('assignee', uid); set('assigneeName', aname)" | yes |
| t.05 | The run already reads roles for one person, the caller: a `standard_entities_fetch_users_roles` step (`readTheCallerS`) for the run's user, and the caller's teams. Those reads are what the legal-admin gate uses. No step reads them for the person picked. | dec.2026-11-19.side-and-level-roles-given-by-six-teams | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "const readTheCallerS = op(" | yes |
| t.06 | An `assignee` call with no user id and a name stores the name alone ("someone on the legal team the tenant has no user for yet"); no side can be tested for it, since there is no user. | legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "someone on the legal team the tenant has no user for yet" | yes |
| t.07 | An `assignee` call with no id and no name clears the owner and writes the line "unassigned this"; it is the Remove assignee item and the Deal Team Remove on the assignee's row. | obj-lb-request.assign.r.unassign-is-the-same-control | fe:clavia/intake/common.tsx "remove={hasOne ? { label: 'Remove assignee', run: () => void assign(r, null) } : undefined}" | yes |
| t.08 | The assignee button (list cell and request page header) opens the menu only for a legal admin: `canAssign(me)` gates it, and anyone else sees the name greyed with the title "Only a legal admin can assign a request". | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | fe:clavia/intake/common.tsx "const may = canAssign(me)" | yes |
| t.09 | On the Deal Team list, the assignee's row ⋯ Remove was live for every viewer at HEAD: `teamRemove` returned `{ ...base, run: () => void assign(r, null) }` for the `'assignee'` row with no `canAssign` test, so a lawyer who is not a legal admin could pick it and Update Field then refused it (t.03). | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | fe:clavia/intake/RequestPage.tsx "const base = { label: 'Remove', icon: 'trash' as const, danger: true }" | no |
| t.10 | The ⋯ button on every Deal Team row is greyed only while a deal-team or assign call runs; who is looking does not grey it. | screen.request-page.remove-stakeholder | fe:clavia/intake/RequestPage.tsx "aria-label={`More for ${p.name}`}" | yes |
| t.11 | On the row of the person who asked, and on a deal-team row kept with no user id, Remove is shown and cannot be picked, with its reason as the tooltip. | screen.request-page.remove-stakeholder | fe:clavia/intake/RequestPage.tsx "They asked for this request, so they stay on it." | yes |
| t.12 | The assignee gets one Deal Team row of their own (kind `'assignee'`), and a deal-team entry with the same name is folded into it, so from the screen a Remove on that person always goes through Update Field, never through Change Deal Team. | legal-activity.legal-intake-change-deal-team.t.remove | fe:clavia/intake/RequestPage.tsx "...(assignee ? [{ name: assignee, role: '', remove: 'assignee' as const }] : [])," | yes |
| t.13 | Change Deal Team, taking off a deal-team member who is also the assignee, unsets the assignee too. The screen never sends that call for the assignee (t.12), but a hand call by anyone the run lets change the deal team would unassign the request. | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "removing the assignee also unassigns the request" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's 7 JSON paths: obj-lb-request `split_ids[]`, `thread_ref.thread_id`, `thread_ref.message_id`; legal-activity `mentions[].userId`, `ref.docId`, `who.userId`, `who.onBehalfOf.userId`. None holds who may be given a request; `who.userId` is the writer of a line, not the assignee | 0 |
| used-by | grep of app/src for `people.users` and `usePeople(`: the same user list feeds the assignee menu, the deal owner menu (`DealOwnerButton`), Add a stakeholder and the filters | 1 |
| history | the assign line (kind assign, "assigned this to <name>" / "unassigned this") is written by Update Field; a refused call writes no line; the fix adds no line | 0 |
| timer | no timer or schedule reads or writes the assignee's side; the routing run is not a timer and is not touched | 0 |
| shared-code | `canAssign` (fe:data/members.ts) is read by the assignee button and, after the fix, by the Deal Team Remove; Update Field's role read is shared by every field's gate | 1 |
| copy | grep for `assigneeName`: the name is copied beside the id at the write; a later change of the person's roles does not touch requests already given to them | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `usePeople().users` | the assignee menu, the deal owner menu, Add a stakeholder and the Assigned to filter | not stored: one shared user list in the browser | filtering the shared list itself, rather than the assignee menu's own copy, would also strip non-Legal people from the deal owner menu and Add a stakeholder, where the book lets anyone be picked | screen.intake-list.assignee-option | fe:data/intakeRecords.ts "lookupType: 'USER', page: { limit: PEOPLE_LIMIT, offset: 0 }" |
| h.02 | shared-code | `canAssign` | the assignee button and the Deal Team Remove on the assignee's row | not stored: one function | the two places must give the same answer; a different test in one of them gives a lawyer a Remove the server refuses (R-16) | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | fe:clavia/intake/common.tsx "const may = canAssign(me)" |
| h.03 | copy | the person given the request | `legal_request.assignee` and `assigneeName` | `properties.assignee`, `properties.assigneeName` | a person later moved off the Legal side keeps the requests already given to them; the side test runs only at the moment of picking | legal-activity.legal-intake-update-field~legal-request.l.assignee | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "set('assignee', uid); set('assigneeName', aname)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-request.assign.x.a-requester-cannot-be-given-it | the picker never offers a requester as somebody a request can be given to | the picker offers every app user, requesters too | wrong-fact |
| d.02 | t.09 | legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | only a legal admin assigns or changes the assignee, and anyone else sees the value with no control | the Deal Team Remove on the assignee's row is a live control for a lawyer who is not a legal admin, and the server refuses it | wrong-fact |

## 7. Already true?
Answer: part
- Already true: only a legal admin may assign, on the assignee button (t.08) and at the server
  (t.03); unassigning and the name-only path work (t.06, t.07); the submitter's and no-id rows'
  Remove is greyed with a reason (t.11).
- Not true: the picker offers everybody (t.01, t.02), the server stores any user id it is handed
  (t.04, t.05), and the Deal Team Remove on the assignee's row is live for a lawyer who is not a
  legal admin (t.09, t.10).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Change Deal Team unassigns the request when the person taken off is the assignee (t.13). A lawyer who is not a legal admin may change the deal team, so a hand call by that lawyer unassigns, past the admin-only assign rule. The screen never sends it (t.12). Is that a gap to file, or allowed? The ticket keeps the deal team rules as they are, so this slice does not change it. | no | t.12, t.13 |
| o.02 | A request already given to somebody who is not on the Legal side (before the fix, by the open picker) keeps that owner; the picker then lists no such person, and the header shows the stored name (h.03). The book's rule speaks of the moment of picking only. Nothing here moves stored owners. | no | t.04 |
