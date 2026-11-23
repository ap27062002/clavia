---
id: tasks-review.legal-request-assign-picker
kind: tasks-review
slice: slice.legal-request-assign-picker
reviewed_by: size-checker-lb-995 (fresh; wrote no task, not planner-lb-995)
verdict: pass
goes_to: none
cost: 1 reader run (automation-code open_workflow of Update Field, deployed, on the solution's own tenant), about 120k tokens, about 20 minutes
task_count: 18
range: 10 to 32
judged: 54cded1f4f52539c167d2a8ce9600fe5b83eabb207a227dd1e0e95cca2b6a65e
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.legal-request-assign-picker

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (size-first.json "depth how": chosen; feat.intake-work in features.md, part-4-requests) | yes |
| c.rows | rows to cover | 20 | 20: cases.md 17 (8 ripple in section 3, 3 history in section 6, 6 other in section 7; sections 4 and 5 empty) plus 3 rule or screen-text ids from chg.md's change block (r.only-the-legal-side-may-be-picked, t.remove, r.assign-by-user-or-by-name); the ripple ~legal-request.l.assignee is in both and counted once; the two screen.* control rows are not a counted kind | yes |
| c.nobuild | rows that need no build | 11 | 11 in section 4 | yes |
| c.build | rows to build | 9 | 9: obj-lb-request.assign~obj-lb-request.l.assignee, update-field~legal-request.l.assignee, k.assignee-under-another-name, k.holder-off-the-legal-side, k.side-read-answers-empty, k.side-changes-while-menu-open, k.picker-and-server-disagree, r.only-the-legal-side-may-be-picked, t.remove | yes |
| c.items | build items | 2 | 2: Legal Intake \| Update Field (automation) and the Legal Brain code app (page); Change Deal Team, Create Request, Route Request and Update Draft are not changed by these rows (they are kept hard parts with out-of-slice targets in hard-parts.md) | yes |
| c.layers | layers | 2 | 2: automation, page | yes |
| c.moves | data moves | 0 | 0: no stored row is rewritten; the old off-side owners wait on q.legal-request-assign-old-non-legal-owners and are kept | yes |
| c.proofs | proofs | 7 | 7 agreed rows in prd/proofs.md that prove an id the slice touches | yes |
| c.range | range | 10 to 32 | build 3 (max(2, ceil(9/3))) to 18 (max(2, 9 x 2)); proofs 7 to 14 (each counted two at the high end); 10 to 32 | yes |
| c.count | tasks | 18 | 18: 6 build-side tasks (4 marked built, 1 waiting on the PM, 1 owed export) and 12 test tasks; inside 10 to 32 | yes |
| c.per-row | tasks per row to build | at most 3 rows per task | largest build task names 3 rows (task:app-assignee-legal-side-read, task:app-assignee-menu-legal-side-only, task:app-deal-team-assignee-remove-admin-only); 9 build rows over 6 build tasks | yes |
| c.tests | test tasks per proof | 12 for 7 | 5 proofs have a screen part with screen-only actions (greyed Remove and its tooltip, picker items, Add a stakeholder) and an api or stored part with hand calls, so two tasks each; the 2 stored-plus-screen proofs whose screen part only reads Activity lines the API also returns have one automation-agent task each | yes |

## 2. Rows I opened
Sample: all 9 rows to build (more than 1 in 5 and more than 5), every section 4 row whose source is not a book row with status today, and the one task that waits on a q. id.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | obj-lb-request.assign.r.only-the-legal-side-may-be-picked | task:app-assignee-legal-side-read, task:app-assignee-menu-legal-side-only | yes: the picker filters the users by a Legal-side set built from the person's own and their teams' ROLE_MAPPING rows against legalAccess, and offers nobody while that is read or failed | fe:data/intakeRecords.ts "export function useLegalSide()" · fe:clavia/intake/common.tsx "people.users.filter((u) => legalSide.has(u.id))" (46e304ff, 7dcd3ca8) |
| s.2 | obj-lb-request.assign.r.only-the-legal-side-may-be-picked, k.picker-and-server-disagree | task:auto-update-field-refuses-off-legal-side | yes, on QA: the ledger records v34 deployed #26 with a second fetch_users_roles step and the refusal words, and test runs refusing three off-side users and saving two on-side users on RQ-1784; v34's code is not in the repo, so I read the ledger and the v33 revert copy (its refusal shape: `ok: false` with `errors`) | be:docs/access-rollout/ledger.json "a second fetch_users_roles step reads the new assignee's roles" · be:docs/access-rollout/ledger.json "526035, 530609, 518614 refused" |
| s.3 | update-field~legal-request.l.assignee | task:auto-update-field-save-v34-export | yes: the row's source quotes the _12 export, which has no roles read; the task saves v34 so the row can quote the code that does the read. The quote it keeps meanwhile is still true of v33 and _12 (both hold it) | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "set('assignee', uid); set('assigneeName', aname)" |
| s.4 | obj-lb-request.assign~obj-lb-request.l.assignee | task:app-assignee-menu-legal-side-only | yes: the menu offers only the filtered list, and a pick goes through assign(), which Update Field gates | fe:clavia/intake/common.tsx "onPick={(id) => void assign(r, people.byId.get(id) ?? null)}" |
| s.5 | k.side-read-answers-empty | task:app-assignee-legal-side-read | yes, as the case row's answer says (block, nobody offered): an empty ROLE_MAPPING answer gives an empty map, so nobody is on the side and the menu shows its empty line, not the read error; only a non-empty inaccessibleObjects is an error. The wording slip is the kept hard part hp.side-read-empty-passes-as-nobody | fe:data/intakeRecords.ts "Array.isArray(refused) && refused.length > 0" |
| s.6 | k.side-changes-while-menu-open | task:app-assignee-legal-side-read, task:app-assignee-menu-legal-side-only | yes: the side is kept five minutes with keepPreviousData; Update Field answers ok false with its errors, useUpdateRequestField throws them as an Error, and failureMessage shows that Error's message in the toast | fe:data/intakeActions.ts "throw new Error(result.errors?.filter(Boolean).join('; ')" · fe:clavia/intake/common.tsx "could not be assigned." |
| s.7 | t.remove, k.assignee-under-another-name | task:app-deal-team-assignee-remove-admin-only | yes: Remove on the assignee row is live only with canAssign, greyed with the tooltip otherwise; a deal-team entry holding the assignee's user id is filtered out of the list, so no second live Remove that unassigns through Change Deal Team is drawn | fe:clavia/intake/RequestPage.tsx "why: 'Only a legal admin can assign a request.'" · fe:clavia/intake/RequestPage.tsx "p.user_id === r.assignee_user_id" (0d237816) |
| s.8 | k.holder-off-the-legal-side (waits on q.legal-request-assign-old-non-legal-owners) | task:app-owner-off-legal-side-follows-pm | yes: the q. id is open in questions.md with this case; today's assigneeRows marks `on` only among picker rows, so an off-side holder is marked by nobody, which is the kept behaviour the task names; the task says the slice goes back to decide-cases if the answer takes rights away, clears or lists such owners | fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId" |
| s.9 | legal-activity.legal-intake-change-deal-team~legal-request.l.assignee (section 4, code source) | task:test-taking-assignee-off-deal-team-unassigns-run | no-build holds: Change Deal Team is not changed; the quoted words are in its newest repo export; the hand-call gate is a kept hard part with an out-of-slice target | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "removing the assignee also unassigns the request" |
| s.10 | legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name (section 4, code source) | task:test-request-goes-to-user-nobody-name-run | no-build holds: the rule text is kept and only its source quote moved; the store of handle and name is the same line in _12 and in the v33 copy the fix was built on | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "set('assignee', uid); set('assigneeName', aname)" |
| s.11 | legal-activity.legal-intake-update-field.k.more-than-200-users (section 4, code source) | task:test-assignee-picker-and-server-legal-side-only-screen | no-build holds: the users read is still one page of 200; the case row decided it two-way, kept, with an out-of-slice target; it does not make the slice's rule false (the picker still offers nobody off the side) | fe:data/intakeRecords.ts "page: { limit: PEOPLE_LIMIT, offset: 0 }" |
| s.12 | ~legal-activity.history.thread and ~legal-request.history.activity (section 4; history rows carry no status column) | task:test-contract-fields-line-per-changed-name-run, task:test-request-goes-to-user-nobody-name-run | no-build holds: the line writer is unchanged in v33, and v34 adds a refusal before any write | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "act('unassigned this', 'assign')" |
| s.13 | the five "see" rows of section 4 (change-deal-team~l.request, ~l.deal-team-member; update-field~l.request, ~l.who, ~l.main-document) | their named test tasks | each points at a book ripple row with status today, checked in prd/part-4-requests | prd/part-4-requests/legal-activity/legal-intake-update-field.md, legal-intake-change-deal-team.md |

Too many? No padding: no write-and-verify twins, no one-row re-check tasks (the 11 no-build rows ride on 5 of the proof tests), and the export task is a distinct repo item owed by CLAUDE.md, not a twin of the QA build task.
Too few? No item the rows reach is missing a task: the other assignee writers (Create Request, Route Request, Update Draft, route_request) and the Change Deal Team hand call are kept hard parts with `out of slice` targets; no stored field is added, so P22 has no writer to open; the code-app tasks name their callers and I found no other caller of useLegalSide, rolesOf or roleMappingKey.
Scale: the 61 read limits marked left out are in automations the slice does not change, or in out-of-slice writers; none is a read the slice's rows depend on. The role keys are paged by 100 (lookupPages).

Notes for the person, not faults:
- The solution's own tenant (orbit, UAT) runs Update Field at definition v27, which has one fetch_users_roles step (the caller's) and no Legal-side check (open_workflow deployed, read 2026-11-21). The plan says "built on QA" and the side-and-level rollout is QA-first, so this is not this slice's to build; but the v34 export into backend/entities will then differ from what orbit runs, and the picker filter will offer nobody on any tenant whose settings row lacks legalSideRoleIds (hp.empty-legal-access-stops-assigning). Whoever moves the rollout to UAT owns it.
- task:test-main-document-and-obligations-no-line-run gives the due-date pick, a screen action in the proof, to ua:automation-agent. SKILL.md's rule 3 allows one automation-agent task when the screen part only reads what the API returns, and P04 passes; the prover should know the due date will be set by a call, not a click.
- No agreed proof checks the failure toast of k.side-changes-while-menu-open; it rides on proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side. Section 6 of tasks.md lists the other missing proofs for the proofs step; this one could join them.

## 3. Send back
None: every count matches my own count, the task count is inside 10 to 32, and every sampled row is built by its task or its no-build reason holds at the highest version I could read.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review. (The card asks to open the code "at the highest saved version", and here that version lives only on another tenant than the repo's export; the plan named the ledger as the record, which was enough.)
