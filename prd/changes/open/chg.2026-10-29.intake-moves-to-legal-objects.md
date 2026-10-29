---
id: chg.2026-10-29.intake-moves-to-legal-objects
kind: change
title: Intake now reads and writes the legal_* objects, and the OBJ_lb_request pages become the historical record
status: open
---

# Intake now reads and writes the legal_* objects, and the OBJ_lb_request pages become the historical record

## 1. Why

The Requests part of this book (`part-4-requests`) was written on 2026-10-28 and 2026-10-29 against
`OBJ_lb_request`, `OBJ_lb_request_activity` and the six `LB | intake.*` automations. While it was
being written, LB-72 landed on `main` and re-pointed the Intake module at a new data layer: the
frontend now reads `legal_request`, `legal_activity`, `legal_document`, `legal_comment`,
`legal_intake_settings` and `legal_template`, and writes through the agent team's
`Legal Intake | …` and `Legal Document | …` automations
(`fe:data/intakeActions.ts:3 "LB-72: Intake writes go to the agent team's \"Legal Intake | …\""`).
`main` has since been merged into this branch, so the new code is in the tree and the book's
`fe:` quotes point at files that have changed by 1430 insertions and 617 deletions.

The PM decided on 2026-10-29: **document both, and mark one superseded.** The `OBJ_lb_*` pages stay
as the historical record with `status: removed`; the `legal_*` layer becomes what the book says
Intake does now. This note is the plan for that.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request | added | part-4-requests/legal-request/00-about.md | the request record Intake reads and writes today: `be:entities/ENTITY_TYPE/legal_request_1.json:5 "legal_request"` |
| legal-request.f.* (58 rows) | added | part-4-requests/legal-request/00-about.md | one field row per top-level property of `legal_request_1.json`, with type, personal mark and meaning |
| legal-request.s.draft | added | part-4-requests/legal-request/00-about.md | `be:entities/ENTITY_TYPE/legal_request_1.json "const\": \"draft\""` — a state the old record had no value for |
| legal-request.s.new | added | part-4-requests/legal-request/00-about.md | the opening state |
| legal-request.s.drafting | added | part-4-requests/legal-request/00-about.md | new value; the old record's four were new, progress, waiting, done |
| legal-request.s.negotiation | added | part-4-requests/legal-request/00-about.md | new value |
| legal-request.s.waiting | added | part-4-requests/legal-request/00-about.md | kept value |
| legal-request.s.signature | added | part-4-requests/legal-request/00-about.md | new value |
| legal-request.s.done | added | part-4-requests/legal-request/00-about.md | kept value |
| legal-request.s.cancelled | added | part-4-requests/legal-request/00-about.md | **the store now has it.** `q.obj-lb-request-cancelled-stored` was answered on the old record, where Cancelled did not exist; it exists here |
| legal-request.l.submitter | added | part-4-requests/legal-request/00-about.md | inventory `json_id_paths` `submitter.userId`, `points_to: unknown` — INV3 wants the row and a question |
| legal-request.l.deal-team-member | added | part-4-requests/legal-request/00-about.md | `dealTeam[].userId`, `points_to: unknown` |
| legal-request.l.deal-owner | added | part-4-requests/legal-request/00-about.md | `deal.ownerUserId`, `points_to: unknown` |
| legal-request.l.deal-crm | added | part-4-requests/legal-request/00-about.md | `deal.crmId`, `points_to: unknown` |
| legal-request.l.contact-crm | added | part-4-requests/legal-request/00-about.md | `contact.crmId`, `points_to: unknown` |
| legal-request.l.templates | added | part-4-requests/legal-request/00-about.md | `templateIds[] -> legal-template`, the one resolved target of the six |
| legal-request.l.assignee | added | part-4-requests/legal-request/00-about.md | `assignee` holds a user id; not in `json_id_paths` (a plain string field), read from `Legal Intake | Update Field` `case 'assignee'` |
| legal-request.l.main-document | added | part-4-requests/legal-request/00-about.md | `mainDocumentId -> legal-document` |
| legal-request.l.contract | added | part-4-requests/legal-request/00-about.md | `contractId -> obj-lb-contract`; the one bridge left to the old layer |
| legal-request.l.draft-case | added | part-4-requests/legal-request/00-about.md | `draftCaseId -> service-hub-case`, written by `Legal Intake | Update Draft` |
| legal-request.l.playbook | added | part-4-requests/legal-request/00-about.md | `playbookId -> obj-lb-playbook` |
| legal-request.history.* | added | part-4-requests/legal-request/00-about.md | K09 wants a history rule; every write goes to `legal_activity`, so the row names that thing |
| legal-request.keep.* | added | part-4-requests/legal-request/00-about.md | K09 wants a keep-and-erase rule. It must say what `dec.2026-10-29.kept-for-ever-and-only-free-text-masked` decided |
| legal-activity | added | part-4-requests/legal-activity/00-about.md | the activity thread: `be:entities/ENTITY_TYPE/legal_activity_1.json:5 "legal_activity"` |
| legal-activity.f.* (14 rows) | added | part-4-requests/legal-activity/00-about.md | one row per top-level property. `who.name`, `who.email`, `msg.body` and `what` are personal |
| legal-activity.l.request | added | part-4-requests/legal-activity/00-about.md | `requestId -> legal-request` |
| legal-activity.l.who | added | part-4-requests/legal-activity/00-about.md | `who.userId`, `points_to: unknown` — INV3 |
| legal-activity.l.document | added | part-4-requests/legal-activity/00-about.md | `ref.docId`, `points_to: unknown` — INV3 |
| legal-activity.l.contract | added | part-4-requests/legal-activity/00-about.md | `contractId -> obj-lb-contract` |
| legal-activity.history.*, legal-activity.keep.* | added | part-4-requests/legal-activity/00-about.md | K09 |
| legal-document | added | part-4-requests/legal-document/00-about.md | `be:entities/ENTITY_TYPE/legal_document_4.json:5 "legal_document"` |
| legal-document.f.* (13 rows) | added | part-4-requests/legal-document/00-about.md | one row per top-level property, including the `versions[]` array |
| legal-document.l.request | added | part-4-requests/legal-document/00-about.md | `requestId -> legal-request` |
| legal-document.l.last-edited-by | added | part-4-requests/legal-document/00-about.md | `lastEdited.userId`, `points_to: unknown` — INV3 |
| legal-document.l.signing-envelope | added | part-4-requests/legal-document/00-about.md | `signing.envelopeId`, `points_to: unknown` — INV3 |
| legal-document.history.*, legal-document.keep.* | added | part-4-requests/legal-document/00-about.md | K09 |
| legal-comment | added | part-4-requests/legal-comment/00-about.md | `be:entities/ENTITY_TYPE/legal_comment_0.json:5 "legal_comment"` |
| legal-comment.f.* (16 rows) | added | part-4-requests/legal-comment/00-about.md | one row per top-level property. `author.*`, `mentions[].name`, `text`, `replies[]` are personal |
| legal-comment.l.request, .l.document | added | part-4-requests/legal-comment/00-about.md | `requestId`, `documentId` |
| legal-comment.l.author | added | part-4-requests/legal-comment/00-about.md | `author.userId`, `points_to: unknown` — INV3 |
| legal-comment.l.mentions | added | part-4-requests/legal-comment/00-about.md | `mentions[].userId`, `points_to: unknown` — INV3 |
| legal-comment.l.reply-author | added | part-4-requests/legal-comment/00-about.md | `replies[].author.userId`, `points_to: unknown` — INV3 |
| legal-comment.l.assignee | added | part-4-requests/legal-comment/00-about.md | `assignee` holds a user id |
| legal-comment.history.*, legal-comment.keep.* | added | part-4-requests/legal-comment/00-about.md | K09 |
| legal-intake-settings | added | part-9-settings/legal-intake-settings/00-about.md | the one row that holds Intake's own defaults: `be:entities/ENTITY_TYPE/legal_intake_settings_0.json:5 "legal_intake_settings"` |
| legal-intake-settings.f.* (22 rows) | added | part-9-settings/legal-intake-settings/00-about.md | `nextNumber`, `defaultDueIn`, `cutoff`, `workingDays`, `holidays`, `detailsByType[]`, `design`, `channels`, `signing` and the rest |
| legal-intake-settings.history.*, .keep.* | added | part-9-settings/legal-intake-settings/00-about.md | K09 |
| legal-template | added | part-3-templates/legal-template/00-about.md | `be:entities/ENTITY_TYPE/legal_template_0.json:5 "legal_template"` |
| legal-template.f.* (9 rows) | added | part-3-templates/legal-template/00-about.md | `key`, `title`, `kind`, `requestType`, `version`, `live`, `description`, `blocks[]`, `fieldList[]` |
| legal-template.history.*, .keep.* | added | part-3-templates/legal-template/00-about.md | K09 |
| service-hub-case | added | part-0-front/features.md | not-written row: `defined: false` in the inventory (read only from automation code, no ENTITY_TYPE file); `Legal Intake | Update Draft` writes it |
| service-hub-message | added | part-0-front/features.md | not-written row: `defined: false`; it is the target `obj-lb-request.l.thread-message` now resolves to |
| e-ai-agent-conversation-state | added | part-0-front/features.md | not-written row: `defined: false`, read from `Legal Intake | Before Turn` |
| legal-intake-settings.legal-intake-create-request | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | `Legal Intake | Create Request`, automation `6adca356a9322f77ca4a336b`; writes `legal_activity`, `legal_intake_settings`, `legal_request`. It owns the number allocator, which is why its thing is the settings row |
| legal-activity.legal-intake-update-field | added | part-4-requests/legal-activity/legal-intake-update-field.md | `Legal Intake | Update Field`, `6adca4097922217b4163b717`; writes `legal_activity`, `legal_request`. One action that changes any one of 20 named fields, each with its own activity line |
| legal-activity.legal-intake-add-note | added | part-4-requests/legal-activity/legal-intake-add-note.md | `Legal Intake | Add Note`, `6add009a4c0e205463f23018`; writes `legal_activity`, `legal_request`. Two kinds only: `ev: reply ? 'reply' : 'note'`, with `internal: !reply` |
| legal-activity.legal-intake-change-deal-team | added | part-4-requests/legal-activity/legal-intake-change-deal-team.md | `Legal Intake | Change Deal Team`, `6add009bf14ba609d4f885d9`; writes `legal_activity`, `legal_request`. **This is what add-stakeholder now has code for** (see §3.5) |
| legal-comment.legal-intake-change-comment | added | part-4-requests/legal-comment/legal-intake-change-comment.md | `Legal Intake | Change Comment`, `6add009cf14ba609d4f88640`; writes `legal_activity`, `legal_comment` |
| legal-request.legal-intake-update-draft | added | part-4-requests/legal-request/legal-intake-update-draft.md | `Legal Intake | Update Draft`, `6adcfd7f230de622dde3affc`; writes `legal_request`, `service_hub_case`. The assistant's draft push (`fe:clavia/assistant/AssistantScreen.tsx:61`) |
| legal-intake-settings.update | added | part-9-settings/legal-intake-settings/update.md | `Legal Intake | Settings`, `6adde3a9fabd1f57db8a6177`; writes `legal_intake_settings` only. The frontend is read-only for now (`fe:clavia/settings/ChannelsPage.tsx:5 "READ-ONLY for now"`) |
| legal-document.add | added | part-0-front/features.md | not-written row: documents are out, `dec.2026-10-28.intake-documents-out`. The table is still written — `Legal Intake | Create Request` adds a document per attachment |
| legal-document.change | added | part-0-front/features.md | not-written row: documents are out |
| legal-document.compare | added | part-0-front/features.md | not-written row: documents are out |
| legal-document.approval | added | part-0-front/features.md | not-written row: documents are out |
| legal-document.save-version | added | part-0-front/features.md | not-written row: documents are out |
| legal-document.legal-intake-after-turn | added | part-0-front/features.md | not-written row: documents are out |
| legal-document.legal-intake-signing | added | part-0-front/features.md | not-written row: documents are out; it also writes `legal_request`, so the request page names the fields it sets |
| obj-lb-contract.lb-review-complete | added | part-0-front/features.md | not-written row. The action was renamed: the old inventory had `obj-lb-request-activity.lb-review-complete`, the new one has this id, and it now writes `OBJ_lb_contract` and `legal_activity`. The old row's reason text carries over |
| kind.legal-request-type | added | part-4-requests/kinds-legal-request-type.md | 7 rows from the inventory: nda, contract-review, drafting, advice, termination, privacy, signature |
| kind.legal-request-source | added | part-4-requests/kinds-legal-request-source.md | 10 rows from the inventory: slack, teams, outlook, gmail, jira, servicenow, salesforce, form, manual, chat |
| kind.legal-document-kind | added | part-4-requests/kinds-legal-document-kind.md | 2 rows from the inventory: document, comparison |
| kind.legal-template-kind | added | part-3-templates/kinds-legal-template-kind.md | 4 rows from the inventory: agreement, addendum, order-form, letter |
| kind.legal-request-pipe | added | part-4-requests/kinds-legal-request-pipe.md | 5 rows: draft, review, advice, notice, sign. **Not in the inventory** — the reader read `type`, `source` and `kind` pick lists only, not `pipe`. Read from `legal_request_1.json` `"pipe"` `oneOf` |
| kind.legal-request-handling | added | part-4-requests/kinds-legal-request-handling.md | 3 rows: ai, ai_then_lawyer, lawyer. Not in the inventory; same reader gap |
| kind.legal-request-waiting-on | added | part-4-requests/kinds-legal-request-waiting-on.md | 3 rows: requester, counterparty, legal. Not in the inventory; same reader gap |
| kind.legal-request-paper | added | part-4-requests/kinds-legal-request-paper.md | 2 rows: ours, theirs. Not in the inventory; same reader gap |
| kind.legal-activity-ev | added | part-4-requests/kinds-legal-activity-ev.md | 11 rows, every one quoted from a line I opened: submit, clavia, files (Create Request); field, status, assign, event, requester (Update Field); team (Change Deal Team); note, reply (Add Note); version (the Document set). `legal_activity.ev` is a free string, so the reader produced no list — do not add a value no automation writes |
| screen.* on the Intake screens | added | screens/part-4-requests.md | **the new inventory gives no Intake control at all.** All 26 `screen_controls` in it are browser-only (6) or Playbooks/Review (20). The 96 control ids on this page must each be re-verified against the rewritten files and re-pointed at the new action ids. See §3.6 |
| obj-lb-request | changed | part-4-requests/obj-lb-request/00-about.md | `status: removed`. The object still exists (`be:entities/ENTITY_TYPE/OBJ_lb_request_2.json`); the Intake frontend no longer reads it. All 94 rows on the page go `status: removed` with it |
| obj-lb-request-activity | changed | part-4-requests/obj-lb-request-activity/00-about.md | `status: removed`. 47 rows |
| obj-lb-request.lb-intake-create-request | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | `status: removed`. The automation still exists at version 3 and is unchanged; nothing in the frontend calls it. 41 rows |
| obj-lb-request.lb-intake-change-status | changed | part-4-requests/obj-lb-request/lb-intake-change-status.md | `status: removed`. 53 rows |
| obj-lb-request.lb-intake-route-request | changed | part-4-requests/obj-lb-request/lb-intake-route-request.md | `status: removed`. 39 rows |
| obj-lb-request.lb-intake-check-details | changed | part-4-requests/obj-lb-request/lb-intake-check-details.md | `status: removed`. 24 rows |
| obj-lb-request-activity.lb-intake-post-activity | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | `status: removed`. 54 rows |
| kind.obj-lb-request-type | changed | part-4-requests/kinds-request-type.md | `status: removed`; superseded by `kind.legal-request-type`. 8 rows |
| kind.obj-lb-request-source | changed | part-4-requests/kinds-request-source.md | `status: removed`; superseded by `kind.legal-request-source`. 9 rows |
| kind.obj-lb-request-due-source | changed | part-4-requests/kinds-request-due-source.md | `status: removed`. `legal_request.dueSource` is a plain string with its values in a description, not a pick list: the new page is a conflict row and a question, not a kinds page |
| kind.obj-lb-request-activity-kind | changed | part-4-requests/kinds-request-activity-kind.md | `status: removed`; superseded by `kind.legal-activity-ev`. 12 rows |
| obj-lb-request.l.thread-message | changed | part-4-requests/obj-lb-request/00-about.md | `to:` becomes `service-hub-message`. The row says `unknown` with a question; the new reader resolved it (`thread_ref.message_id -> service-hub-message`). INV3 blocks until it is changed, and the question it names can be answered from the inventory |
| obj-lb-request.f.followed | changed | part-4-requests/obj-lb-request/00-about.md | the meaning names what replaced it: `legal_request.followers`, a list of user keys, which `Legal Intake | Update Field` `case 'followers'` writes |
| obj-lb-request.follow | changed | part-4-requests/obj-lb-request/follow.md | drop `ours: no-code-yet`: Follow has code now. See §3.5 |
| obj-lb-request.delete | changed | part-4-requests/obj-lb-request/delete.md | drop `ours: no-code-yet`: Delete has code now, and it is a **soft** delete. See §3.5 — this is a conflict with a one-way door the PM already closed, not a rewrite |
| obj-lb-request.assign | changed | part-4-requests/obj-lb-request/assign.md | drop `ours: no-code-yet`: Assign has code now. See §3.5 |
| obj-lb-request.add-stakeholder | changed | part-4-requests/obj-lb-request/add-stakeholder.md | drop `ours: no-code-yet`: `Legal Intake | Change Deal Team` is its code. See §3.5 |
| obj-lb-request.delete.t.menu-item | changed | part-4-requests/obj-lb-request/delete.md | K68: it names `obj-lb-request.delete.r.takes-the-thread`, which `dec.2026-10-28.delete-is-a-hard-delete` changes, and is neither in that decision's `changes` nor names it |
| obj-lb-request.delete.t.no-warning | changed | part-4-requests/obj-lb-request/delete.md | K68, same rule |
| obj-lb-request.delete.t.row-item | changed | part-4-requests/obj-lb-request/delete.md | K68, same rule |
| obj-lb-request.follow.t.row-item | changed | part-4-requests/obj-lb-request/follow.md | K68: it names `obj-lb-request.follow.r.marks-it-followed`, which `dec.2026-10-28.follower-is-a-person-row` changes |
| obj-lb-request.add-stakeholder.t.tab | changed | part-4-requests/obj-lb-request/add-stakeholder.md | K68: it names `obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today`, which `dec.2026-10-28.stakeholder-is-a-person-row` changes |
| obj-lb-request.delete.r.takes-the-documents-and-the-contract | changed | part-4-requests/obj-lb-request/delete.md | K24: `be:entities/ENTITY_TYPE/OBJ_lb_contract_1.json` is gone; the file on disk is `OBJ_lb_contract_3.json` |
| obj-lb-request-activity.r.key-is-built-three-ways | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24: `WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_0.json` is gone; `LB | review.start` is now at `_1.json` |
| obj-lb-request-activity.f.first-pass | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24: `WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_1.json` is gone; `LB | review.complete` is now at `_2.json` |
| kind.obj-lb-request-activity-kind (line 32 citation) | changed | part-4-requests/kinds-request-activity-kind.md | K24: same `6ae1a2b0ee6a624e0e15f782_1.json` → `_2.json` |
| part-0-front/glossary.md (8 citations) | changed | part-0-front/glossary.md | K24: `word.request`, `word.request-key`, `word.status`, `word.submitter`, `word.assignee`, `word.routing-rule`, `word.due-source`, `word.missing-details` all quote lines that no longer exist in the rewritten Intake files. Each needs a `legal_*` word beside it, or a new quote |
| part-0-front/actors.md (4 citations) | changed | part-0-front/actors.md | K24: `actor.requester`, `actor.lawyer`, `actor.legal-admin` quote `fe:data/intakeActions.ts` lines that are gone; `actor.link-guesser` quotes `fe:data/intakeRecords.ts`. The who-may wording in the new file is different and must be re-read, not re-numbered |
| screens/part-4-requests.md (6 citations) | changed | screens/part-4-requests.md | K24: `screen.intake-list.assignee-reroute`, `screen.request-form.submit`, `screen.request-page.more-reroute`, `screen.request-page.more-check`, `screen.request-page.check-again`, `screen.request-page.say-comment` |
| screens/part-4-requests.md (2 prose citations) | changed | screens/part-4-requests.md | K24 at lines 169 and 176: the uploading note and the download handler quote |
| part-4-requests/feature-intake-triage.md (5 citations) | changed | part-4-requests/feature-intake-triage.md | K24: `scope.route`, `scope.no-rule-fits`, `scope.reroute`, `scope.check-details`, `scope.due-date` |
| part-4-requests/feature-intake-work.md (3 citations) | changed | part-4-requests/feature-intake-work.md | K24: `scope.status`, `scope.who-may`, `scope.prototype-controls` |
| part-4-requests/feature-intake-documents.md (3 citations) | changed | part-4-requests/feature-intake-documents.md | K24: `scope.first-draft`, `scope.upload`, `scope.new-version`. The new layer has a whole `legal_document` object and 7 automations, so the out-of-scope reason needs re-reading too |
| part-4-requests/feature-intake-submit.md (2 citations) | changed | part-4-requests/feature-intake-submit.md | K24: `scope.key-and-draft`, `scope.upload` |
| part-4-requests/feature-intake-requester-view.md (2 citations) | changed | part-4-requests/feature-intake-requester-view.md | K24: `scope.visibility`, `scope.shared-documents` |
| part-4-requests/kinds-request-source.md (1 citation) | changed | part-4-requests/kinds-request-source.md | K24: `kind.obj-lb-request-source.manual` |
| obj-lb-request.conflict.counterparty-foreign-key | changed | part-4-requests/obj-lb-request/00-about.md | K24, 2 citations. On `legal_request` the counterparty is an embedded object with no key at all, so the conflict changes shape |
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.counterparty | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | K24, 1 citation at line 422 |
| obj-lb-request-activity.f.contract | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24, 1 citation |
| obj-lb-request.follow.r.one-mark-for-everybody-today | changed | part-4-requests/obj-lb-request/follow.md | K24, and the rule is now false: `legal_request.followers` is per person |
| obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards | changed | part-4-requests/obj-lb-request/lb-intake-change-status.md | K24, 1 citation into `fe:clavia/intake/common.tsx` |
| obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor | changed | part-4-requests/obj-lb-request/lb-intake-check-details.md | K24, 1 citation into `fe:data/intakeActions.ts` |
| obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | K24, 1 citation into `fe:clavia/intake/RequestForm.tsx`. Its `pm:` quote survives untouched |
| obj-lb-request-activity.r.ordered-by-seq | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24. `legal_activity` has `at`, not `seq`: the ordering fact itself moves |
| obj-lb-request-activity.r.read-caps-at-200 | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24. Re-read the cap in the new reader; a read cap is a bug candidate, not a product rule |
| obj-lb-request-activity.lb-intake-post-activity (5 rules) | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | K24: `r.only-three-kinds`, `r.refuses-who-may-not-act`, `r.requester-view-reads-every-row`, `r.seq-is-max-plus-one`, `r.requester-posts-a-reply`. `r.only-three-kinds` is now wrong twice over: Add Note has two kinds, not three |
| book.screens-part-4-requests | changed | screens/part-4-requests.md | 83 of the 151 R02 quotes are on this page — 39 into `RequestPage.tsx`, 23 into `IntakeListScreen.tsx`, 12 into `RequestForm.tsx`, 3 each into `common.tsx`, `RequesterPortal.tsx` and `App.tsx`. Every line number must be re-read against the file; do not trust `prd-work/notes/screen-controls.md` |
| feat.intake-list | changed | part-4-requests/feature-intake-list.md | 12 R02 quotes (11 into `IntakeListScreen.tsx`, 1 into `common.tsx`) |
| obj-lb-request-activity.lb-intake-post-activity (R02) | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | 11 R02 quotes: 8 into `RequesterPortal.tsx`, 3 into `RequestPage.tsx` |
| part-0-front/glossary.md (R02) | changed | part-0-front/glossary.md | 9 R02 quotes: 3 `intakeRecords.ts`, 3 `RequestPage.tsx`, 1 each `RequestForm.tsx`, `IntakeListScreen.tsx`, `App.tsx` |
| obj-lb-request-activity (R02) | changed | part-4-requests/obj-lb-request-activity/00-about.md | 6 R02 quotes: 5 `intakeRecords.ts`, 1 `RequesterPortal.tsx` |
| feat.intake-requester-view | changed | part-4-requests/feature-intake-requester-view.md | 5 R02 quotes |
| obj-lb-request.add-stakeholder (R02) | changed | part-4-requests/obj-lb-request/add-stakeholder.md | 4 R02 quotes, all into `RequestPage.tsx` |
| feat.intake-work | changed | part-4-requests/feature-intake-work.md | 4 R02 quotes, all into `RequestPage.tsx` |
| feat.intake-submit | changed | part-4-requests/feature-intake-submit.md | 3 R02 quotes |
| part-0-front/goals-duties-cost.md | changed | part-0-front/goals-duties-cost.md | 3 R02 quotes |
| kind.obj-lb-request-activity-kind (R02) | changed | part-4-requests/kinds-request-activity-kind.md | 2 R02 quotes |
| feat.intake-documents | changed | part-4-requests/feature-intake-documents.md | 2 R02 quotes |
| part-0-front/actors.md (R02) | changed | part-0-front/actors.md | 2 R02 quotes |
| obj-lb-request.lb-intake-create-request (R02) | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | 1 R02 quote |
| obj-lb-request.lb-intake-check-details (R02) | changed | part-4-requests/obj-lb-request/lb-intake-check-details.md | 1 R02 quote |
| obj-lb-request.lb-intake-change-status (R02) | changed | part-4-requests/obj-lb-request/lb-intake-change-status.md | 1 R02 quote |
| obj-lb-request.follow (R02) | changed | part-4-requests/obj-lb-request/follow.md | 1 R02 quote |
| obj-lb-request.assign (R02) | changed | part-4-requests/obj-lb-request/assign.md | 1 R02 quote |
| dec.2026-10-28.delete-is-a-hard-delete | changed | decisions/dec.2026-10-28.delete-is-a-hard-delete.md | `changes:` must name the re-pointed rows, and `may_change_if` is now live: the new code soft-deletes |
| dec.2026-10-28.follower-is-a-person-row | changed | decisions/dec.2026-10-28.follower-is-a-person-row.md | `changes:` names 5 rows, 3 of which are rules on a page whose subject moved; the field row `obj-lb-request.f.followed` is superseded a second time |
| dec.2026-10-28.stakeholder-is-a-person-row | changed | decisions/dec.2026-10-28.stakeholder-is-a-person-row.md | `changes:` names 3 rows; the chosen shape and the code's shape differ (§3.5) |
| dec.2026-10-29.kept-for-ever-and-only-free-text-masked | changed | decisions/dec.2026-10-29.kept-for-ever-and-only-free-text-masked.md | `changes:` must reach the `legal_request` and `legal_activity` keep rows, not only the old ones |
| dec.2026-10-28.history-keeps-a-name-until-erasure | changed | decisions/dec.2026-10-28.history-keeps-a-name-until-erasure.md | R17 7: every row in its `changes` still names it while `dec.2026-10-29.kept-for-ever-and-only-free-text-masked` replaced it. Fix in this pass, with the new pages |
| dec.2026-10-28.prototype-is-the-target | changed | decisions/dec.2026-10-28.prototype-is-the-target.md | its §3 says Follow, Delete, the assignee picker and Add a stakeholder "have no code of any kind behind them". That is no longer true (§3.5) |
| dec.2026-10-28.intake-documents-out | changed | decisions/dec.2026-10-28.intake-documents-out.md | re-read: the new layer has a `legal_document` object with 13 fields and 7 automations, which is more than "a message with nothing behind it" |
| dec.2026-10-28.intake-depth | changed | decisions/dec.2026-10-28.intake-depth.md | re-read the depths against the new layer; the five feature pages stay |
| dec.2026-10-27.pm-is-the-reference | changed | decisions/dec.2026-10-27.pm-is-the-reference.md | `changes: []` today (R16 does not fire because it is a `reference:` decision). Its `changes` should name the re-pointed rules so K57 and K68 keep holding |
| book.features | changed | part-0-front/features.md | the not-written table: 1 stale row out (`obj-lb-request-activity.lb-review-complete`), 12 rows in (3 things, 8 document actions, 1 contract action). INV2 is 15 and INV4 is 9 against the new inventory until they land |
| obj-lb-request-activity.r.names-are-kept-then-erased | changed | part-4-requests/obj-lb-request-activity/00-about.md | R15 2: an `old_ids` value still used. The same renaming must not be repeated on the new pages |
| obj-lb-request.add-stakeholder.r.a-stakeholder-reads-but-does-not-own | changed | part-4-requests/obj-lb-request/add-stakeholder.md | R15 2, the other one |
| obj-lb-request.lb-intake-route-request.r.status-is-left-alone | changed | part-4-requests/obj-lb-request/lb-intake-route-request.md | R26 1: an old-bug word in a decided rule's id |
| (nothing) | removed | — | **no row leaves the book.** See §3.2: every superseded row stays, with `status: removed`, so the `removed:` list in the change block below is empty on purpose |

## 3. New and changed rows in full

```change
id: chg.2026-10-29.intake-moves-to-legal-objects
why: LB-72 re-pointed the Intake frontend at the legal_* objects and the Legal Intake automations; the PM decided on 2026-10-29 to document both layers and mark the OBJ_lb_* one superseded
decisions: [dec.2026-10-27.pm-is-the-reference, dec.2026-10-28.delete-is-a-hard-delete, dec.2026-10-28.follower-is-a-person-row, dec.2026-10-28.stakeholder-is-a-person-row, dec.2026-10-28.prototype-is-the-target, dec.2026-10-28.intake-documents-out, dec.2026-10-29.kept-for-ever-and-only-free-text-masked]
added: [legal-request, legal-activity, legal-document, legal-comment, legal-intake-settings, legal-template, legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-add-note, legal-activity.legal-intake-change-deal-team, legal-comment.legal-intake-change-comment, legal-request.legal-intake-update-draft, legal-intake-settings.update]
changed: [obj-lb-request, obj-lb-request-activity, obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-change-status, obj-lb-request.lb-intake-route-request, obj-lb-request.lb-intake-check-details, obj-lb-request-activity.lb-intake-post-activity, obj-lb-request.follow, obj-lb-request.delete, obj-lb-request.assign, obj-lb-request.add-stakeholder, obj-lb-request.l.thread-message, obj-lb-request.f.followed, obj-lb-request.delete.t.menu-item, obj-lb-request.delete.t.no-warning, obj-lb-request.delete.t.row-item, obj-lb-request.follow.t.row-item, obj-lb-request.add-stakeholder.t.tab, obj-lb-request.delete.r.takes-the-documents-and-the-contract, obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.f.first-pass, obj-lb-request-activity.f.contract, obj-lb-request-activity.r.ordered-by-seq, obj-lb-request-activity.r.read-caps-at-200, obj-lb-request.follow.r.one-mark-for-everybody-today, obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards, obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured, obj-lb-request.lb-intake-route-request.r.status-is-left-alone, obj-lb-request.conflict.counterparty-foreign-key, kind.obj-lb-request-type, kind.obj-lb-request-source, kind.obj-lb-request-due-source, kind.obj-lb-request-activity-kind, book.features, book.screens-part-4-requests, book.glossary, book.actors, book.goals-duties-cost, feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view, feat.intake-documents]
removed: []
```

### 3.1 The counts

| what | count |
|---|---|
| added rows, named by id or by a field block with its count | 248 (6 things, 132 field rows, 8 state rows, 9 kinds pages with 47 kind rows, 25 link rows, 12 history and keep rows, 7 action pages, 11 not-written rows) |
| added rows that follow from those pages and are counted when written | the rules, examples, ripple rows, part-way rows, the 6 other-case rows per action page (42) and the screen-text rows |
| changed rows | 265 (55 K24 citations, 151 R02 quotes, 5 K68 screen-text rows, 7 R17 rows, 2 R15 rows, 1 R26 row, 1 INV3 link row, 1 superseded field row, 4 front-matter flags on the target pages, 11 page statuses, 9 decision `changes` lists, 13 not-written rows, 5 feature pages) |
| rows that go `status: removed` | 385 (352 on the 7 superseded pages, 33 on the 4 superseded kinds pages) |
| rows that leave the book | 0 |

### 3.2 What `removed` means here, exactly

**Nothing has been deleted.** Every one of these is still in the repo and still in the new inventory:

- `be:entities/ENTITY_TYPE/OBJ_lb_request_2.json` and `OBJ_lb_request_activity_1.json`
- all six `LB | intake.*` automations, at the same saved versions the book cites:
  `change_status` 1, `check_details` 1, `create_request` 3, `post_activity` 1, `resolve_actor` 0,
  `route_request` 1. The new reader found every one of them, unchanged.

What changed is one thing only: **the Intake frontend no longer calls them.**
`app/src/data/intakeActions.ts` now calls `LEGAL_CREATE_REQUEST`, `LEGAL_UPDATE_FIELD`,
`LEGAL_ADD_NOTE` and `LEGAL_DOCUMENT_ADD`, whose `automationId` values are `6adca356a9322f77ca4a336b`,
`6adca4097922217b4163b717`, `6add009a4c0e205463f23018` and `6add049cf14ba609d4f92000` — the Legal
Intake set. The deletion of the old set is a different ticket:
`fe:data/automationTypes.ts:35 "the Legal Intake set and LB-74 deletes them"`.

So on a superseded page, `status: removed` means **"this is not what Intake does now"**, not
"these files are gone". Say that on the page, in the page's own words, under heading 1. A reader who
greps the repo will find the object and the automation and will otherwise think the book is stale.

**Two consequences a later agent must not get wrong.**

1. **`removed:` in the change block above is empty, and that is deliberate.** Check K65 reads a
   `removed` id as moved only when it has left `defs` entirely. A page kept with
   `status: removed` keeps every one of its ids in `defs`. So listing any of the 385 rows under
   `removed:` would mark this note half-applied the moment the first `added` row lands, and K65
   would block. Every superseded row is therefore a **changed** row whose change is its status.
2. **`status: removed` buys less than it looks.** K13 skips a removed action page, and K08 stops a
   live row naming a removed rule. Nothing else skips it: K09, K12, K15b, K24, K54, K55 and **INV1**
   all read a removed page exactly like a live one. In particular every `fe:` quote on a removed
   page must still resolve (K24), so the 55 broken citations have to be fixed even on the pages
   being retired.

### 3.3 Whether a removed page can reach a clean check: INV1 says no

- **INV2 passes.** It asks whether each inventory action has a page or a not-written row. A removed
  page is still a page, so the 7 superseded actions are covered. Against the new inventory INV2 is
  **15**, and every one of the 15 is a *new* `legal_*` or renamed contract action with no page and no
  not-written row — not a removed page.
- **INV1 does not pass, and no amount of `status: removed` fixes it.** INV1 has no status test at
  all. Its only skip is `ours: no-code-yet` (`no_code_yet_actions`). Today it blocks on 3 rows:

  ```
  obj-lb-request-activity.lb-intake-post-activity started_from [screen.request-page.say-send, screen.request-page.say-box, screen.requester-portal.send-answer] is not in its inventory row
  obj-lb-request.lb-intake-change-status started_from [screen.intake-list.status-option, ...] is not in its inventory row
  obj-lb-request.lb-intake-create-request started_from [screen.request-form.submit] is not in its inventory row
  ```

  These three fired before the merge too (`prd-work/check/round-6.txt` line 60), because the reader
  never matched an Intake control to an Intake automation. After the re-point they get worse, not
  better: the old controls are gone from the frontend, so nothing in the code will ever give those
  actions a start again.

  **So this plan cannot reach `check.py` exit 0 as the skill stands.** The three honest routes, in
  order:

  1. **Fix the skill.** `CONTRACT.md` says "K13 skips an action page with `status: removed`" and says
     nothing of the kind for INV1. Ask for INV1 to skip a page with `status: removed` the same way,
     with a planted fault in `test_checks.py`. One line, and it is the right line: an action the app
     no longer performs cannot be expected to have a start in today's code.
  2. **Fix the reader**, so it follows a control's handler through `data/intakeActions.ts` into
     `data/callables.ts` and out to an `automationId`. That is the gap behind "0 Intake controls in
     a 26-control inventory" as well, and it is the larger win — but it does not help these three
     rows, because the controls that started them no longer exist.
  3. `not_started_from` does **not** work here. It requires each dropped ref to be in the action's
     own inventory row, and these rows have `started_from: []`. Do not try it; INV1 will report
     "not_started_from … is not in its inventory row" on top of what it already reports.

  Until route 1 lands, record the 3 INV1 rows as a known blocking count with this note as its
  reason, and add the skills-todo line (`SKILL.md`, last step) naming `INV1`.

### 3.4 What K68 wants

K68 is the new check (`CONTRACT.md`: "every row that names a rule a decision's `changes` lists is
itself in `changes`, or names that decision"). It reads link rows, ripple rows, part-way rows, kind
rows, reach rows, state rows, condition rows, conflict rows, **screen-text rows**, history rows and
keep rows. Case rows are skipped because a case row only points at its rule.

It fires on 5 screen-text rows:

| row | names the rule | whose decision |
|---|---|---|
| `obj-lb-request.delete.t.menu-item` | `obj-lb-request.delete.r.takes-the-thread` | `dec.2026-10-28.delete-is-a-hard-delete` |
| `obj-lb-request.delete.t.no-warning` | `obj-lb-request.delete.r.takes-the-thread` | same |
| `obj-lb-request.delete.t.row-item` | `obj-lb-request.delete.r.takes-the-thread` | same |
| `obj-lb-request.follow.t.row-item` | `obj-lb-request.follow.r.marks-it-followed` | `dec.2026-10-28.follower-is-a-person-row` |
| `obj-lb-request.add-stakeholder.t.tab` | `obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today` | `dec.2026-10-28.stakeholder-is-a-person-row` |

**What the re-point owes it.** Two things, and the second is the one that matters.

1. The mechanical fix: each of the 5 rows either goes into its decision's `changes:` list, or names
   the decision in its own text. Either clears K68.
2. The reason K68 exists is that a reversed rule leaves rows saying the old thing. All 5 of these
   rows are on the four target pages, and all three of those decisions are about **where a person is
   stored** — which is exactly what the re-point changes. So do not clear K68 by adding 5 ids to 3
   lists and moving on. Re-read what each row says the screen says, against the rewritten file,
   *then* put it in the list. `obj-lb-request.delete.t.no-warning` is the sharpest: it says the
   screen gives no warning before a permanent delete, under a rule that says the delete is
   permanent, while the new code's delete is reversible with an Undo. That row's words, its rule and
   its decision now disagree three ways.

Every new row this note adds on a `legal_*` page is under K68 from the moment it is written: if it
names a rule that any of the 7 decisions changes, it goes in that decision's `changes` too.

### 3.5 The four `ours: no-code-yet` pages: the new layer gives all four code

This was the open question on these pages, and the answer is yes for all four — through one
automation and one more.

**`Legal Intake | Update Field`** (`6adca4097922217b4163b717`, thing `legal-activity`) is a single
action that changes any one of 20 named fields, and its own input description lists them:

> `"title | status | stage | assignee | urgent | due | followers | waitingOn | paper | proposedIn | governingLaw | counterpartyName | counterparty | deal | dealName | type | mainDocumentId | fields | obligations | removed (true deletes the request, false undoes it)"`

- **assign** → `case 'assignee'`. It unsets the assignee when no id is given
  (`act('unassigned this', 'assign')`), and it handles a legal-team member the tenant has no user
  for by storing `assigneeName` alone. `obj-lb-request.assign`'s three `unknown` rules can now be
  `today` with code quotes, and `r.unassign-is-the-same-control` is confirmed by the code.
- **follow** → `case 'followers'`:
  `List f = asList(value).collect { str(it) }.findAll { it }; set('followers', f); act('changed who follows this', 'field')`.
  So following **is** per person now — `obj-lb-request.follow.r.one-mark-for-everybody-today` is
  false and must be rewritten, and `obj-lb-request.f.followed` is superseded by
  `legal_request.followers`. But it is a **list on the request**, not the separate record
  `dec.2026-10-28.follower-is-a-person-row` chose. Write that as a conflict row with a question to
  the PM. Do not quietly re-decide a one-way door the PM closed on 2026-10-28.
- **delete** → `case 'removed'`, and the code says what it is in its own comment:
  `// ⋯ Delete Request and the row's Delete: a soft delete the list stops showing; false is the toast's Undo`,
  with `set('removed', rm); act(rm ? 'deleted this request' : 'restored this request', 'event')` and
  refusals `'already deleted'` / `'not deleted'`. **This is the opposite of
  `dec.2026-10-28.delete-is-a-hard-delete`**, a one-way door the PM closed expressly and with the
  retention tension written into the decision page. The re-point must raise it as a `conflict` rule
  plus a question on `q.`-shape to the PM, naming that decision and its `may_change_if`, and must
  not rewrite the three decided delete rules to match the code. Note too that the soft delete sits
  more easily with `dec.2026-10-29.kept-for-ever-and-only-free-text-masked` ("kept for ever and
  nothing sweeps them away") than the hard delete did — so the PM may well take it, but they decide,
  not us.

**`Legal Intake | Change Deal Team`** (`6add009bf14ba609d4f885d9`, thing `legal-activity`) is
add-stakeholder's code, and it is close to what the PM chose:
`Map person = [userId: uid, name: name, title: str(p.title), side: side, by: str(me.name), at: now]`
written to `properties.dealTeam`, with `op` of `add` or `remove`, a refusal
`'is already on the deal team'`, a refusal when the tenant has no such user
(`'no UnifyApps user '`), and a side of `legal` or `business`. It also unassigns the request when the
person removed was the assignee (`// removing the assignee also unassigns the request (the prototype's rule)`).
So the part a person plays **is** recorded (`title`, `side`), and who added them and when
(`by`, `at`). What differs from `dec.2026-10-28.stakeholder-is-a-person-row` is the same thing as for
follow: it is an embedded array on `legal_request`, not a record of its own. One conflict row and one
question covers both doors; say in the question that the two decisions chose one shape together, as
`dec.2026-10-28.follower-is-a-person-row` §3 says.

The practical effect on the four pages: drop `ours: no-code-yet` from all four (R23 and R10 go from 4
to 0), re-point each `started_from` at the new control ids once the screens page is rebuilt, and move
each page's rules from `unknown` to `today` where the code answers them and to `conflict` where the
code contradicts a closed door. `dec.2026-10-28.prototype-is-the-target` §3 says these four "have no
code of any kind behind them" — that sentence is now wrong and is in this note's changed list.

### 3.6 The screens page is the biggest single piece of work

The new inventory has 26 screen controls and **not one of them is an Intake control**: 6 are
browser-only (copy, download, Open in Word) and the other 20 are Playbooks and Review controls.
Meanwhile `screens/part-4-requests.md` defines 96 control ids across 5 screens (intake-list 33,
request-page 44, request-form 12, requester-portal 4, request-artifact 2), all of them
book-defined and passing K44 on that basis.

The files behind them changed by 1294 insertions and 826 deletions
(`IntakeListScreen.tsx` +352, `RequestForm.tsx` +166, `RequestPage.tsx` ±1091,
`RequesterPortal.tsx` +191, `common.tsx` +300, `App.tsx` +20). 83 of the 151 R02 quotes and 6 of the
55 K24 citations are on this one page.

So: **re-read all 96 controls against the files on disk, one by one.** `prd-work/notes/screen-controls.md`
has 84 machine-verified rows, but it was extracted from the *old* frontend: it is a record of the old
state, and not one of its line numbers may be trusted without reopening the file. Keep each control's
id (the ids were given by a `--previous` run, so no id has migrated to a different control), change
its `action` cell to the new action id, and re-quote its line.

### 3.7 The 20 PM answers and the 25 decided rules must survive the re-point

A refactor does not unmake what a person decided. Every one of these is intent confirmed by a
named person on a dated row in `prd-work/pm/answers.md`, and `check.py --done` D3 requires every one
of them to stay carried into the book.

**The 20 answer rows (19 questions plus the one that replaced another), all by Apoorva Ankit:**

| line | question | what the re-point owes it |
|---|---|---|
| 7 | `q.obj-lb-request-history-personal` | superseded on 2026-10-29 by line 26; its decision page is already marked replaced. Keep the row |
| 8 | `q.obj-lb-request-delete-is-really-a-delete` | **re-ask, do not re-answer.** The new code soft-deletes (§3.5) |
| 9 | `q.intake-stakeholder-store` | re-ask the record-or-array half only; the part-they-play half is satisfied by `dealTeam[].title` and `.side` |
| 10 | `q.obj-lb-request-follow-per-person` | re-ask the record-or-array half only; per-person is satisfied by `legal_request.followers` |
| 11 | `q.intake-due-date-winner` | survives. Re-point its rules at `legal_request.due` / `.dueSource` and at the Legal routing code |
| 12 | `q.obj-lb-request-reopen-a-done-request` | survives. Check it against the new 8-value status list, which has `cancelled` and `draft` |
| 13 | `q.obj-lb-request-routed-status` | survives. `legal_request.handling` has exactly the three values the answer speaks of: `ai`, `ai_then_lawyer`, `lawyer` |
| 14 | `q.obj-lb-request-cancelled-stored` | survives, **and the store now has it**: `legal_request.status` includes `cancelled`. The rule can move from decided-target to `today` |
| 15 | `q.obj-lb-request-waiting-side-without-waiting` | survives. `legal_request.waitingOn` has `requester`, `counterparty`, `legal` |
| 16 | `q.obj-lb-request-change-status-same-time` | survives; re-read against `Legal Intake | Update Field` `case 'status'` |
| 17 | `q.obj-lb-request-route-same-time` | survives; `legal_request.triaged` still exists |
| 18 | `q.obj-lb-request-create-half-done` | survives; re-read against `Legal Intake | Create Request`, which returns a non-empty `error` instead of `success: false` |
| 19 | `q.obj-lb-request-check-clears-the-list` | survives; `legal_request.missing` and `.ready` are the fields now |
| 20 | `q.obj-lb-request-stage-moves-one-way` | survives; `legal_request.stage` is an integer index into a ladder, and `pipe` picks the ladder |
| 21 | `q.obj-lb-request-stakeholder-may-read` | survives untouched; it is about who may read, not where a row is stored |
| 22 | `q.obj-lb-request-counterparty-enforced` | **reword.** It answers for five stored keys; on `legal_request` the counterparty and the deal are embedded objects with no key at all, and only `templateIds[]` resolves to a thing. The intent (empty is allowed, a stored key must resolve) stands; its subject moved |
| 23 | `q.obj-lb-request-route-value-threshold-unreadable` | survives untouched |
| 24 | `q.obj-lb-request-thread-line-on-leaving-waiting` | survives; `legal_activity` is where both entries go |
| 25 | `q.obj-lb-request-due-source-when-the-floor-wins` | survives; `legal_request.dueSource` describes itself as `rule | type_default | manual | agent`, a different list from the old one, so the value names change |
| 26 | `q.intake-keep-years` | survives untouched, and it is the one answer the new soft delete makes easier to honour |

**The 25 decided rules.** All 25 quote `pm:answers.md` or `pm:request-2026-10-28.md`, and a `pm:`
source does not move when code moves — so **no decided rule loses its source**. 9 of them also carry
a `be:` or `fe:` code quote, and those code quotes are the ones to re-point.

*Need only a new source — the sentence stays true of the new layer (16):*

- `obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work`
- `obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand`
- `obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it`
- `obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time`
- `obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first`
- `obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status`
- `obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries`
- `obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target` (and it can become `today`)
- `obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable` (re-read its `be:` quote: `6ae1a2dedd4a2e2af4580aec_1.json` is still on disk, so the quote resolves, but the behaviour it describes is no longer Intake's)
- `obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list`
- `obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind`
- `obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured` (its one `fe:` quote is a K24 failure)
- `obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request`
- `obj-lb-request.lb-intake-route-request.r.an-unreadable-threshold-is-reported`
- `obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept`
- `obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own`

*Need rewording because the subject moved (9):*

- `obj-lb-request.r.history-keeps-its-names-and-masks-free-text` — the thing it is about is now `legal_request`, and the fields it names are different
- `obj-lb-request-activity.r.names-stay-and-free-text-is-masked` — now about `legal_activity.who.name`, `.who.email`, `.what`, `.msg.body`
- `obj-lb-request.r.ids-are-checked-at-the-write` — the five keys became embedded objects (answer row 22 above)
- `obj-lb-request.delete.r.takes-the-thread` — the delete is soft now (§3.5); this becomes a `conflict`
- `obj-lb-request.delete.r.takes-the-documents-and-the-contract` — same, plus a K24 file that moved from `OBJ_lb_contract_1` to `_3`
- `obj-lb-request.delete.r.a-number-is-never-used-again` — the allocator moved to `legal_intake_settings.nextNumber`, a stored counter, so "counts from the highest number still stored" is no longer how it works
- `obj-lb-request.follow.r.marks-it-followed` — followers is a list on the request
- `obj-lb-request.add-stakeholder.r.records-the-person-and-their-part` — the part is `title` and `side` on `dealTeam[]`
- `obj-lb-request.lb-intake-route-request.r.status-is-left-alone` — re-read `legal_request.handling` against it; R26 also flags its id

Because K22 blocks a rule that is not in its action's file, **a decided rule cannot be moved to a
`legal_*` page keeping its id.** Each of the 25 that still holds must be written again as a new rule
id under the new action, quoting the same `pm:` row and naming the same decision, and the old rule
goes `status: removed` on the superseded page. Then every decision's `changes:` list must be
rewritten to name the new ids, or K57 and K68 will block.

### 3.8 Two hazards no check can see

1. **Every Legal automation file on disk is older than the one running.** All 20 of them declare
   `"version": 0` with `"deployedVersion": 1` (`Legal Intake | Get Request` is the one exception, at
   1 and 1). R34 only reports the opposite case — a file saved *ahead* of the deployment — so
   nothing will warn that a rule written from `6adca356a9322f77ca4a336b_0.json` may describe code the
   platform is not running. Re-export the deployed versions before writing rules from them, or write
   the gap into a conflict row on each new action page. This is also a skills-todo line.
2. **`legal_activity.ev` and the `legal_request` single-selects are invisible to the reader.** The
   reader produced kind rows for `type`, `source` and `kind` pick lists only. It produced none for
   `status` (8 values), `pipe` (5), `handling` (3), `waitingOn` (3), `paper` (2) or `ev` (a free
   string with 11 values the automations write). Those 32 values are proposed above with the lines
   they were read from; a later agent must not add a value no file or automation holds.

### 3.9 What part 1 applied, and what this note got wrong

**Applied (LB-102 part 1, 2026-10-29).** The six thing pages: legal-request, legal-activity,
legal-document and legal-comment in `part-4-requests`, legal-template in `part-3-templates` and
legal-intake-settings in `part-9-settings`, with their field, state, part-way, link, history, keep and
conflict rows and their questions. The nine kinds pages. The four superseded kinds pages marked
`status: removed`, rows and all. In the Not written table: the three platform things
(`service-hub-case`, `service-hub-message`, `e-ai-agent-conversation-state`), the seven document
actions, and `obj-lb-contract.lb-review-complete` in place of the stale row it replaces. The keep and
history rows that carry dec.2026-10-29.kept-for-ever-and-only-free-text-masked are in its `changes`.

**Left for part 2,** after LB-103 re-exports the Legal automation files: the seven action pages, the 25
decided rules written again under new ids, the seven superseded thing and action pages marked removed,
every decision's `changes` re-pointed, the screens page, and the citation fixes. Until the seven action
pages exist K65 reports this note as half-applied, because its `added` list names them beside the six
things part 1 wrote; that is the true state of the note, not a fault in a page.

**Corrections to this note, found while applying it.**

- §3.5 is right about one page of four. Assign has code now (`fe:clavia/intake/common.tsx:300 "export function useAssign()"`, through `Legal Intake | Update Field`). Follow and Add a stakeholder were already carried on `main` before this note was applied: neither page says `ours: no-code-yet` any more, and the follow page already says following is per person. Delete is the opposite of what §3.5 says: `Legal Intake | Update Field` has a `removed` case, but no Intake screen sends it, so nothing starts a delete and its page keeps `ours: no-code-yet`. The soft-delete conflict is still real, and is now legal-request.conflict.soft-delete with its question.
- `legal_activity.ev` is not a free string (rows `kind.legal-activity-ev` and §3.8 item 2). The store declares it as a pick list of eleven values: submit, clavia, assign, version, status, email, team, event, reply, note, field. `files` and `requester` are not values of it, and `email`, which `Legal Intake | Signing` and `Legal Document | Approval` write, was missing.
- `e-ai-agent-conversation-state` is not read by `Legal Intake | Before Turn`; `Legal Intake | Update Draft` and `Legal Document | Save Version` read it.
- `legal-request.l.main-document`, `.l.playbook` and the request's `linkedTo` were given targets the code does not show. Each is `to: unknown` with q.legal-request-loose-ids. Two rows the note did not list were added: legal-request.l.followers (platform user ids) and legal-activity.conflict.mentions-shape (the store declares strings, `Legal Intake | Add Note` writes maps).
- The counts in §3.1 are older than `main`: on `main` K24 was already 0 and R02 246 before part 1 began, and INV1 against the re-pointed inventory is 5, not 3 (follow and add-stakeholder lost `ours: no-code-yet`, so INV1 now reads them too). §3.8 item 1 is out of date for two files: `Legal Intake | Update Field` and `Legal Intake | Add Note` are on disk at `_1.json` now.
