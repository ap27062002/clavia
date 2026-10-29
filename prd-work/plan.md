# Plan: Legal Brain PRD, run of 2026-10-28 (part-4-requests only)

Way 2: the PM team is the reference (`dec.2026-10-27.pm-is-the-reference`). This run writes
**part-4-requests** and nothing else. Depth and scope were delegated by the project owner in chat on
2026-10-28, step: recommended — full for `feat.intake-submit`, `feat.intake-triage`,
`feat.intake-work`; medium for `feat.intake-list`, `feat.intake-requester-view`;
`feat.intake-documents` out. The prototype is the target: a behaviour the PM walked through that the
live code lacks is written, marked `ours: no-code-yet`.

Inputs: `prd-work/inventory.json` (17 things, 18 actions, 17 automations, 31 kinds, 3 `json_id_paths`),
`prd-work/pm/request-2026-10-28.md`, `prd-work/notes/screen-controls.md` (84 verified controls),
`prd-work/notes/front-pages.md`, `prd-work/findings.md`, `prd/part-0-front/features.md`,
`prd/part-0-front/actors.md`.

## 1. Parts

Part order is the nav rail's own order (`fe:clavia/Shell.tsx:23-32` `const NAV: NavItem[] = [`).
The folders already exist; this run only fills part-4.

| part folder | menu area | order | feature ids |
|---|---|---|---|
| part-0-front | (no menu area: the front matter) | 0 | n/a: holds every feature row |
| part-1-chat | New Chat | 1 | not-written this run |
| part-2-playbooks | Playbooks | 2 | not-written this run |
| part-3-templates | Templates | 3 | not-written this run |
| part-4-requests | Intake | 4 | feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view, feat.intake-documents |
| part-5-agents | Agents | 5 | not-written this run |
| part-6-vault | Vault | 6 | not-written this run |
| part-7-contracts | Contracts (the module whose route is still `/requests`) | 7 | not-written this run |
| part-8-projects | Projects | 8 | not-written this run |
| part-9-settings | Settings (Channels, Request details, Routing rules) | 9 | not-written this run |

## 2. Things

| thing id | part folder | owner agent | placed by rule | source |
|---|---|---|---|---|
| obj-lb-request | part-4-requests/obj-lb-request/ | request-writer | rule 1: 84 of 84 Intake controls act on it or read it; 4 of the 5 live intake actions write it | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:5 "OBJ_lb_request" |
| obj-lb-request-activity | part-4-requests/obj-lb-request-activity/ | activity-writer | rule 1: three Intake controls call `post_activity`, which writes it (request-page composer and send button, requester-portal Send Answer) | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:5 "OBJ_lb_request_activity" |
| obj-lb-request-document | not written | — | documents are out this run; see §7 | be:entities/ENTITY_TYPE/OBJ_lb_request_document_1.json:5 |
| obj-lb-document-version | not written | — | documents are out this run; see §7 | be:entities/ENTITY_TYPE/OBJ_lb_document_version_1.json:5 |
| obj-lb-counterparty | not written | — | read by the Details tab; its own page waits for the part that owns parties | be:entities/ENTITY_TYPE/OBJ_lb_counterparty_1.json:5 |
| obj-lb-deal | not written | — | arrives from Salesforce; nothing in this run writes it | be:entities/ENTITY_TYPE/OBJ_lb_deal_1.json:5 |
| obj-lb-member | not written | — | a Settings record; read to name a submitter and an assignee, never written | be:entities/ENTITY_TYPE/OBJ_lb_member_2.json:5 |
| obj-lb-workspace | not written | — | a Settings record; nothing in this run writes it | be:entities/ENTITY_TYPE/OBJ_lb_workspace_1.json:5 |
| obj-lb-connector | not written | — | part-9-settings: the Channels page | be:entities/ENTITY_TYPE/OBJ_lb_connector_1.json:5 |
| obj-lb-routing-rule | not written | — | part-9-settings: the Routing rules page. The **action** that runs the rules stays in part-4 | be:entities/ENTITY_TYPE/OBJ_lb_routing_rule_1.json:5 |
| obj-lb-contract | not written | — | part-7-contracts | be:entities/ENTITY_TYPE/OBJ_lb_contract_1.json:5 |
| obj-lb-contract-review-clause | not written | — | part-7-contracts | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json:5 |
| obj-lb-playbook | not written | — | part-2-playbooks | be:entities/ENTITY_TYPE/OBJ_lb_playbook_1.json:5 |
| obj-lb-playbook-clause | not written | — | part-2-playbooks | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json:5 |
| obj-lb-playbook-version | not written | — | part-2-playbooks | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json:5 |
| e-playbook | not written | — | an import-only shape read by a Playbooks action | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_0.json:690 |
| e-artifact-detail | not written | — | an import-only shape read by a Playbooks action | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_0.json:550 |

Two folders. Fifteen `not-written` reasons. Every one of the fifteen already has a row in
`features.md`'s Not written table; §9 lists the three rows whose wording this plan asks to change.

## 3. Things that became fields

No inventory thing became a field, and no new folder was invented. The three `json_id_paths` rows are
all held by `obj-lb-request` and all have `points_to: unknown`, so none of them is a shape stored in
two or more things and none earns a folder. Each becomes a link row with `to: unknown` plus a
question, which `CONTRACT.md` allows when the inventory's `points_to` is also unknown.

| name | held in | reason |
|---|---|---|
| split_ids[] | obj-lb-request.split_ids | a list of ids with no declared target. One link row `obj-lb-request.l.split-from`, `to: unknown`, naming `q.intake-split-ids-target`. The behaviour that *writes* it (one message asking for several things) is a Channels option in part-9 and is not written this run. Source: be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:471 "split_ids" |
| thread_ref.thread_id | obj-lb-request.thread_ref | the outside thread the ask arrived on, not a record of this app. One link row, `to: unknown`, naming `q.intake-thread-ref-target`. Source: be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:570 "thread_id" |
| thread_ref.message_id | obj-lb-request.thread_ref | the one message inside that thread. Second link row on the same field, same question. Source: be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:573 "message_id" |
| the deal team | nowhere yet | the Deal Team tab lists the assignee and the submitter and stores nothing of its own (`fe:clavia/intake/RequestPage.tsx:703-716`). `OBJ_lb_request` has no stakeholder field. The target action `obj-lb-request.add-stakeholder` therefore carries `q.intake-stakeholder-store`: a new field on the request, or a new thing. Not a folder this run. |
| the acting member's right to touch a request | obj-lb-request.c.may-touch | `LB \| intake.resolve_actor` (automation 6ae1ad46c683b83e43c3378f) writes nothing, so the inventory gives it no action. It is the test every intake action runs first. It becomes one named condition on the thing page, which every action's who-may cell points at, and which holds `actor.link-guesser`'s refusal (K27). Source: be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_0.json:80 "LB \| intake.resolve_actor" |

## 4. Actions per owner

Nine action pages in part-4. **Under 20, so part-4 is not split** — but it still has two owners,
because it has two thing folders and the split rule gives each folder one owner.

| owner agent | action ids |
|---|---|
| request-writer | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-change-status, obj-lb-request.lb-intake-route-request, obj-lb-request.lb-intake-check-details, obj-lb-request.follow, obj-lb-request.delete, obj-lb-request.assign, obj-lb-request.add-stakeholder |
| activity-writer | obj-lb-request-activity.lb-intake-post-activity |

### 4a. The five live actions, with the control that starts each

The ids in the `started_from` column are **book** control ids defined on `prd/screens/part-4-requests.md`,
not inventory refs: 15 of the 18 inventory actions have an empty `started_from` (`f.reader-missed-controls`),
so K44 is satisfied by defining the control in the book from the `fe:` quotes in
`prd-work/notes/screen-controls.md`. Each control's own inventory-free source is the quote in that file.

| action id | thing | verb | automation | controls that start it (from screen-controls.md) |
|---|---|---|---|---|
| obj-lb-request.lb-intake-create-request | obj-lb-request | create | LB \| intake.create_request (v3) | screen.request-form.submit (RequestForm.tsx:266) — **the only one**. See §4c |
| obj-lb-request.lb-intake-change-status | obj-lb-request | update | LB \| intake.change_status (v1) | screen.intake-list.row-mark-completed (:372), screen.intake-list.row-reopen (:373), screen.intake-list.status-option (common.tsx:221), screen.request-page.status-button → the same menu (RequestPage.tsx:740) |
| obj-lb-request.lb-intake-route-request | obj-lb-request | update | LB \| intake.route_request (v1) | screen.intake-list.assignee-reroute (common.tsx:288), screen.request-page.more-reroute (RequestPage.tsx:871); also an inventory start: automation 6ae1a4eee88be842a1321ac6 "Route the request" |
| obj-lb-request.lb-intake-check-details | obj-lb-request | update | LB \| intake.check_details (v1) | screen.request-page.more-check (RequestPage.tsx:872), screen.request-page.check-again (RequestPage.tsx:542); also an inventory start: automation 6ae1a4eee88be842a1321ac6 "Check the details" |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity | create | LB \| intake.post_activity (v1) | screen.request-page.say-send (RequestPage.tsx:602), screen.request-page.say-box (Enter without Shift, :592), screen.requester-portal.send-answer (RequesterPortal.tsx:156) |

### 4b. The target actions (`ours: no-code-yet`)

Each page carries `ours: no-code-yet` in its front matter, so INV1 skips it (the inventory has no such
action) and R23 lists it. Each one's start is a **target control row** on the screens page, also marked
`ours: no-code-yet`, hosted inside a control that does exist.

| target action id | what it writes | target control that starts it | host control that exists today | the PM's words |
|---|---|---|---|---|
| obj-lb-request.follow | obj-lb-request.followed (the field exists: OBJ_lb_request_2.json:416 `"followed"`, titled "Following") | screen.intake-list.row-follow | screen.intake-list.row-more (ListPage.tsx:379 `aria-label="More Actions"`) | "Follow (get updates on it)" |
| obj-lb-request.delete | the request row, and every activity and document row pointing at it | screen.request-page.more-delete; screen.intake-list.row-delete | screen.request-page.more (RequestPage.tsx:741); screen.intake-list.row-more | "Delete Request" |
| obj-lb-request.assign | obj-lb-request.assignee (the field exists, titled "Assigned to") | screen.request-page.assignee-option; screen.intake-list.assignee-option | screen.request-page.assignee-button (RequestPage.tsx:759); screen.intake-list.assignee-button (common.tsx:276) | "An assignee picker that searches the legal team and marks you as 'You.'" |
| obj-lb-request.add-stakeholder | nowhere yet — carries q.intake-stakeholder-store | screen.request-page.add-stakeholder | screen.request-page.tab-deal-team (RequestPage.tsx:78); the reference's `rqp-addsh` class survives at :694 on a button that now reads "Upload a document" | "The people involved, plus 'Add a stakeholder.'" |

Four target behaviours are **not** actions. They are rules or states on pages that already exist,
because none of them writes a record of its own:

| PM behaviour | where it goes | target control row | host control |
|---|---|---|---|
| a Cancelled status | a new state `obj-lb-request.s.cancelled` on the thing page, plus one rule on `obj-lb-request.lb-intake-change-status`. The store's four values are New / In progress / Waiting / Done (OBJ_lb_request_2.json:206-222) | screen.request-page.status-option-cancelled | screen.intake-list.status-option (common.tsx:221) |
| the "Needs My Approval" view | one rule on `feat.intake-list` reading `approvals_requested_at` / `approvals_requested_on`, which **do** exist (OBJ_lb_request_2.json:499, :505) though the view does not | screen.intake-list.view-needs-my-approval | screen.intake-list.view-picker (IntakeListScreen.tsx:180) |
| the Due filter | one rule on `feat.intake-list`. Due is a column and part of the server sort, never a filter: the four filter keys are at IntakeListScreen.tsx:49 | screen.intake-list.filter-due | screen.intake-list.filter-option-tick (IntakeListScreen.tsx:253) |
| the five-step requester tracker (Intake → Drafting → Negotiation → Signing → Signed) | one rule on `feat.intake-requester-view` plus the nine stage states on the thing page. The live page draws one `<li>`, the current stage only (RequesterPortal.tsx:132-139) | screen.requester-portal.tracker-step | the `<ol>` at RequesterPortal.tsx:132 |

**Clavia's unattended first pass** is not a control and not a new action. It is a start, written as
`started_by` rows of kind actor on four pages that already exist: `actor.channel` brings the message
in and `actor.clavia` runs create-request, then check-details, then route-request (the last two are
already inventory starts of create-request), and writes the acknowledgement through post-activity.
K13 counts an actor as a start. The five steps the PM listed under Channels (acknowledge, turn it into
a request, ask for what is missing, route it, update the requester) are the settings that *configure*
this pass; the settings records are part-9, the behaviour is these four pages.

### 4c. Create-request must not claim the AI path

`screen.intake-list.new-with-ai` (IntakeListScreen.tsx:218) navigates to a chat thread. Nothing in
that path calls the automation: the conversation fills a draft and then adds a row to a browser-only
zustand store (`fe:clavia/chat/chatStore.ts:109-114`), so no stored row exists, the number is not
real, and a reload loses it. The only `useCreateRequest()` caller in the app is
`fe:clavia/intake/RequestForm.tsx:99`. `screen.request-artifact.submit`
(RequestArtifact.tsx:37) only sends the words "Submit the request" into the thread.

So on `obj-lb-request.lb-intake-create-request`:
- `started_from` lists **screen.request-form.submit only**.
- `screen.intake-list.new-with-ai` and `screen.request-artifact.submit` are **not** starts. They are
  the scope row `feat.intake-submit.scope.ai-path-writes-nothing-real` and a question.
- `not_started_from` is not used: the inventory gives this action no start at all, so there is no
  inventory ref to drop.

### 4d. Not-written actions

Thirteen of the 18 inventory actions get no page. Every one already has a row in `features.md`'s Not
written table, so INV2 passes. None of the thirteen can be started from an Intake screen control:
screen-controls.md counted 11 controls that call an automation and all 11 call one of the five live
intake actions, so the planner's "must ask" rule for a customer-startable not-written action does not
fire — with the one exception in §9.

| action id | thing | why no page |
|---|---|---|
| obj-lb-contract.lb-contract-open-from-request | obj-lb-contract | writes a part-7 record |
| obj-lb-contract.lb-playbook-match-contract | obj-lb-contract | writes a part-7 record |
| obj-lb-contract-review-clause.lb-review-start | obj-lb-contract-review-clause | a part-7 action |
| obj-lb-contract-review-clause.lb-review-decide-clause | obj-lb-contract-review-clause | a part-7 action |
| obj-lb-request-activity.lb-review-complete | **obj-lb-request-activity** | a part-7 action that writes a part-4 thing. See §9, row 1 |
| obj-lb-playbook.lb-playbook-import-from-eb | obj-lb-playbook | a part-2 action |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook | a part-2 action |
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook | a part-2 action |
| obj-lb-playbook.lb-playbook-archive-unarchive | obj-lb-playbook | a part-2 action |
| obj-lb-playbook.lb-playbook-archive-delete | obj-lb-playbook | a part-2 action |
| obj-lb-playbook.lb-playbook-restore-version | obj-lb-playbook | a part-2 action |
| obj-lb-playbook.lb-playbook-on-clause-change | obj-lb-playbook | a part-2 action; the one automation in the book with a storage trigger |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version | a part-2 action |

## 5. Kinds lists

Four kinds pages in part-4, one per inventory list whose holding field is on a part-4 thing. Placing
them by holder keeps `R11` clear for part-4 and keeps one owner per file.

| list | part folder | owner agent | held in field | values |
|---|---|---|---|---|
| kinds-request-type.md (obj-lb-request-type) | part-4-requests | request-writer | obj-lb-request.type | nda, contract_review, drafting, advice, termination, privacy, signature (7) |
| kinds-request-source.md (obj-lb-request-source) | part-4-requests | request-writer | obj-lb-request.source | teams, slack, outlook, gmail, jira, servicenow, salesforce, manual (8) |
| kinds-request-due-source.md (obj-lb-request-due-source) | part-4-requests | request-writer | obj-lb-request.due_source | requester, rule, default (3) |
| kinds-request-activity-kind.md (obj-lb-request-activity-kind) | part-4-requests | activity-writer | obj-lb-request-activity.kind | event, comment, note, reply, version, status, assign, email, clavia (9) |
| obj-lb-contract-type | part-7-contracts | not written | obj-lb-contract.type | 4 values; outside this run |

27 of the 31 inventory kinds get a page; the 4 `obj-lb-contract-type` rows are part-7. Each kind row
must call action ids: the activity kinds call `obj-lb-request-activity.lb-intake-post-activity` and
(for `status`, `assign`, `clavia`, `version`) the actions that write them; `obj-lb-request-type`'s
rows call `obj-lb-request.lb-intake-check-details`, because the required-details checklist is
per request type and that checklist **stays in part-4** (only the editing screen is part-9).

Eight further pick lists on `OBJ_lb_request` are **absent from the inventory's kinds** (see §10).
They do not get kinds pages this run: `status` and `stage` become states on the thing page, and
`pipeline`, `from`, `paper`, `waiting_on`, `handled_by` and `signing_order` are written as closed
value lists inside the thing page's fields table. One home each, no second copy.

## 6. Actors

Six, as `prd/part-0-front/actors.md` already defines them. The planner adds no actor and renames none.

| actor id | type | from |
|---|---|---|
| actor.requester | person | fe:data/intakeActions.ts:27 "a requester may only touch requests they" |
| actor.lawyer | person (role) | fe:data/intakeActions.ts:28 "admins and lawyers may touch any" |
| actor.legal-admin | person (role) | fe:data/intakeActions.ts:30 "inputs are ADMIN-ONLY OVERRIDES" |
| actor.clavia | program (agent) | pm:request-2026-10-28.md:22 "does the first pass on each one" |
| actor.channel | outside | fe:data/intakeRecords.ts:275 "export const SOURCE_LABEL" |
| actor.link-guesser | attacker | fe:App.tsx:47 "no rail, nothing internal" |

No actor of type **timer**: not one of the 17 automations has a timer trigger (16 are
`callables_from_automation`, one is `storage_by_unifyapps_on_any_change`). The PM's "within a minute"
acknowledgement is a target, carried by `actor.clavia` in §4b, not by a timer.

## 7. Not written

This table is the plan's view. Its one home in the book is the Not written table on
`prd/part-0-front/features.md`, which already holds all 28 inventory rows; §9 lists where this plan
asks for different wording.

| id | reason |
|---|---|
| the 15 things in §2 marked "not written" | as the reason column there |
| the 13 actions in §4d | as the reason column there |
| feat.intake-documents | proposed out: every control on it is a message with nothing behind it (4 stubs), and `compare.ts` / `CompareDialog.tsx` are dead code imported nowhere. No new action page for it beyond the 6 feature pages that already exist |
| obj-lb-contract-type (4 kinds) | part-7-contracts |
| the 8 pick lists in §10 row 4 | no inventory kind id exists; written as states and as field value lists on the thing page |
| part-9 routing RULES and intake CHANNELS | the records are part-9. The **action** `obj-lb-request.lb-intake-route-request` is part-4, because it writes `OBJ_lb_request` |

## 8. Owners and waves

### Folder and file owners — one owner each, never two

| path | kind | owner agent |
|---|---|---|
| prd/part-4-requests/obj-lb-request/ | thing folder: 00-about.md + 8 action pages | request-writer |
| prd/part-4-requests/kinds-request-type.md | kinds | request-writer |
| prd/part-4-requests/kinds-request-source.md | kinds | request-writer |
| prd/part-4-requests/kinds-request-due-source.md | kinds | request-writer |
| prd/part-4-requests/obj-lb-request-activity/ | thing folder: 00-about.md + 1 action page | activity-writer |
| prd/part-4-requests/kinds-request-activity-kind.md | kinds | activity-writer |
| **prd/screens/part-4-requests.md** | screens index | **screens-writer** |
| prd/part-4-requests/feature-*.md (6 pages) | feature | front-pages |
| prd/part-0-front/*.md (5 pages) | front | front-pages |
| prd/decisions/, prd/slices.md, prd/proofs.md | — | not touched this run |
| prd/answers/, prd/generated/, prd/00-contents.md | generated | build.py only; integrator runs it |

`prd/screens/` does not exist yet; **screens-writer** creates it.

### screens-writer, and why it is the spine of this run

`screens-writer` owns `prd/screens/part-4-requests.md` alone. It writes:
1. the **84 verified rows** of `prd-work/notes/screen-controls.md`, with their ids **unchanged**, each
   with its `file:line` and exact quote as the source, and its action cell in the fixed shapes
   `CONTRACT.md` allows (`<action id>`, `<a> or <b>`, `<a>, <b>`, `no action: <reason>`). 11 rows name
   an intake action; 4 rows are stubs and say `no action:` with the stub's exact toast text; 11
   navigate; the rest say `no action: <what changes on screen>`;
2. the **10 target control rows** of §4b, each `ours: no-code-yet`, each citing its host control;
3. the **6 browser-only controls already in the inventory** that belong to Intake screens, so their
   inventory ids are not orphaned: screen.request-page.download and screen.request-page.open-in-word
   are both in the 84 already (keep the inventory's ids verbatim for these two);
   screen.bot-turn.copy, screen.bot-turn.more, screen.user-turn.copy and screen.template-page.open-in-word
   belong to part-1-chat and part-3-templates and get a `not-written` pointer, not a row here.

The 84 ids are the single id list for controls. No other agent invents a control id. Do not copy the
84 rows into any other page: an action page's `started_from` names the id and stops there.

### The 15 feature-page ids that must be renamed (front-pages, wave 2)

The 6 feature pages name 28 `screen.*` ids. 13 match the verified list; 15 do not. The verified file
wins, because every one of its rows was checked against a line on disk.

| in the feature pages now | rename to | why |
|---|---|---|
| screen.intake-list.view | screen.intake-list.view-picker | IntakeListScreen.tsx:180 |
| screen.intake-list.page-next | screen.intake-list.next-page | IntakeListScreen.tsx:317 |
| screen.intake-list.row-complete | screen.intake-list.row-mark-completed | IntakeListScreen.tsx:372 |
| screen.request-page.status | screen.request-page.status-button | RequestPage.tsx:740 |
| screen.request-page.tab-summary | screen.request-page.tab-overview | RequestPage.tsx:75 |
| screen.request-page.tab-docs | screen.request-page.tab-documents | RequestPage.tsx:76 |
| screen.request-page.check-all | screen.request-page.check-again | RequestPage.tsx:542 |
| screen.request-page.dots-reroute | screen.request-page.more-reroute | RequestPage.tsx:871 |
| screen.request-page.dots-check | screen.request-page.more-check | RequestPage.tsx:872 |
| screen.request-page.dots-requester-view | screen.request-page.more-requester-view | RequestPage.tsx:873 |
| screen.request-page.version | screen.request-page.version-switcher | RequestPage.tsx:799 |
| screen.request-page.say | screen.request-page.say-send (and screen.request-page.say-box for Enter) | one id became two controls: RequestPage.tsx:602 and :588 |
| screen.request-page.say-kind | screen.request-page.say-reply, screen.request-page.say-comment, screen.request-page.say-note | one id became three controls: RequestPage.tsx:86, :92, :98 |
| screen.requester-portal.open | screen.request-page.more-requester-view | the portal has no "open" of its own; the control that opens it is on the request page |
| screen.request-artifact.answer | **drop** | no such control. The one-tap answer suggestions are chat turns, not controls of an Intake screen (`screen-controls.md` §4, "Chat-side controls that submit a request"). The journey step cites screen.request-artifact.submit and the `feat.intake-submit.scope.ai-path-writes-nothing-real` row instead |

### Waves

| wave | agents running together | why they cannot clash |
|---|---|---|
| 1 | **screens-writer**, **request-writer**, **activity-writer** | three disjoint sets of files. All three read the same source for control ids (`prd-work/notes/screen-controls.md`), so none waits on another; the action pages name ids the screens page defines in the same wave |
| 2 | **front-pages** (alone) | it edits the 6 feature pages and `features.md`, both already written. It runs after wave 1 so the 15 renames above land on ids that now exist, and so the target actions and controls of §4b can be added to the Not written table and the journey tables in one pass |
| 3 | **reviewer**, then **integrator** | the reviewer reads every page and `prd-work/findings.md`; the integrator then runs `build.py prd` and `check.py prd --inventory prd-work/inventory.json`. A coverage failure there traces back to this plan |

## 9. What this plan asks `features.md` to change

The Not written table on `prd/part-0-front/features.md` holds 28 rows, and this plan agrees with 25
of them. Three rows and one shape need a change; **front-pages** makes them in wave 2.

1. **obj-lb-request-activity.lb-review-complete** — the row's reason is "a Contracts action; it writes
   an activity row, but the review it closes is outside this run". The reason is sound, but its thing
   **does** have a part-4 folder, so an action that writes a part-4 record has no page anywhere in the
   book. This is the one **must-ask** row of this plan. Options: (a) keep it not-written and add to the
   reason "the activity row it writes is described on obj-lb-request-activity/00-about.md, which lists
   `review` among the kinds that reach it"; (b) write the page under
   part-4-requests/obj-lb-request-activity/, owned by activity-writer, making the folder 2 action
   pages. **Default: (a)** — the work it records is part-7, and (b) would put a Contracts rule inside
   an Intake folder.
2. **obj-lb-request-document** and **obj-lb-document-version** — the reason says only "documents are
   proposed out this run". That is incomplete: `LB | intake.create_request` writes **both** tables
   (inventory `writes`: OBJ_lb_document_version, OBJ_lb_request, OBJ_lb_request_activity,
   OBJ_lb_request_document). Add to each reason: "create_request writes a first version into it; the
   fields it writes are listed on obj-lb-request.lb-intake-create-request, and the thing's own page
   waits for file storage." Without this the fields create-request writes have no home, and K26's
   `part-done` other case (required because create-request writes more than one thing) has nothing to
   point at.
3. **The 8 part-folder rows** (`part-1-chat` … `part-9-settings`) — the table's first column is
   `inventory id`, and `build.py` copies the table into `generated/coverage.md` for the INV checks.
   A part folder name is not an inventory id, so these 8 rows claim coverage for ids the inventory
   never had. Move them out of the table into a sentence above it ("This run writes part-4-requests
   only; the other eight menu areas are unwritten"), leaving the table at 28 inventory rows.
4. **The three open questions on features.md are the gate for this whole plan.** `q.intake-depth`,
   `q.intake-documents-in-or-out` and `q.intake-prototype-is-the-target` all still say
   `answer: none`, while the project owner answered all three in chat on 2026-10-28 (step:
   recommended). Wave 2 must set each `answer` and name a decision page whose `decided_by` is the
   owner, not an agent, or D1 fails on `--done` and R20 lists every target rule in §4b as
   unconfirmed.

## 10. Ids this plan needed and did not find

| what was needed | where it should have been | what the plan does instead |
|---|---|---|
| a control id for Follow, Delete, Cancelled, picking an assignee, Needs My Approval, the Due filter, Add a stakeholder, and the tracker's past and future steps | the frontend. All eight are **absent** from the code; `screen-controls.md` §3 proves each absence with a grep or a line | 10 target control rows in §4b, `ours: no-code-yet`, each hosted inside a control that exists |
| a stored place for a deal-team stakeholder | OBJ_lb_request, or its own thing | nothing holds one. `q.intake-stakeholder-store` on obj-lb-request.add-stakeholder |
| `points_to` for split_ids[], thread_ref.thread_id and thread_ref.message_id | inventory `json_id_paths` — all three say `unknown` | three link rows with `to: unknown`, naming `q.intake-split-ids-target` and `q.intake-thread-ref-target` |
| kind ids for 8 pick lists on OBJ_lb_request: pipeline (5 values, :129), stage (9, :157, titled "Status"), request status (4, :206), from/department (7, :250), paper (2, :395), waiting_on (2, :423), handled_by (3, :443), signing_order (2, :512) | inventory `kinds` — it has 31 rows and none of these. The reader read 5 pick lists and missed 8 | status and stage become states on the thing page; the other six become closed value lists in the fields table. A new findings row, `f.reader-missed-pick-lists` |
| an action id for `LB \| intake.resolve_actor` | inventory `actions` — it writes nothing, so it has no action row | one named condition, `obj-lb-request.c.may-touch`, on the thing page |
| the control and the automation call on the "Submit with AI" path | the chat store. There is none: chatStore.ts:109-114 writes a browser-only store | §4c: create-request lists one `started_from`, and the AI path is a scope row, not a start |
| a timer actor | inventory `automations` triggers — 16 callable, 1 on-any-change, 0 timers | no timer actor. The PM's one-minute acknowledgement is `actor.clavia`, as a target |

## 11. Counts

| side | count |
|---|---|
| inventory things | 17 |
| things placed in a folder | 2 |
| things that became fields | 0 |
| things not written, with a reason | 15 |
| **things: 2 + 0 + 15** | **17** ✓ |
| inventory actions | 18 |
| actions with a page, under the folder of the thing they write | 5 |
| actions not written, with a reason | 13 |
| **actions: 5 + 13** | **18** ✓ |
| target actions added (not in the inventory, `ours: no-code-yet`) | 4 |
| action pages in part-4 in total | 9 — under 20, so part-4 is **not** split by the size rule |
| inventory kinds | 31 |
| kinds with a page in part-4 | 27, in 4 pages |
| kinds not written | 4 (obj-lb-contract-type, part-7) |
| inventory `json_id_paths` | 3 — all on obj-lb-request, all becoming link rows with `to: unknown` |
| screen control ids | 84 verified + 10 target = 94, all defined on prd/screens/part-4-requests.md by one owner |
| folders with two owners | **0** |
| files with two owners | **0** |
