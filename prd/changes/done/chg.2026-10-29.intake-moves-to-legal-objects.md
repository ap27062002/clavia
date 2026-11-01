---
id: chg.2026-10-29.intake-moves-to-legal-objects
kind: change
title: Intake now reads and writes the legal_* objects, and the OBJ_lb_request pages become the historical record
status: done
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
| legal-request | added | part-4-requests/legal-request/00-about.md | the request record Intake reads and writes today: `be:entities/ENTITY_TYPE/legal_request_3.json:3 "legal_request"` |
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
| legal-document | added | part-4-requests/legal-document/00-about.md | `be:entities/ENTITY_TYPE/legal_document_5.json:3 "legal_document"` |
| legal-document.f.* (13 rows) | added | part-4-requests/legal-document/00-about.md | one row per top-level property, including the `versions[]` array |
| legal-document.l.request | added | part-4-requests/legal-document/00-about.md | `requestId -> legal-request` |
| legal-document.l.last-edited-by | added | part-4-requests/legal-document/00-about.md | `lastEdited.userId`, `points_to: unknown` — INV3 |
| legal-document.l.signing-envelope | added | part-4-requests/legal-document/00-about.md | `signing.envelopeId`, `points_to: unknown` — INV3 |
| legal-document.history.*, legal-document.keep.* | added | part-4-requests/legal-document/00-about.md | K09 |
| legal-comment | added | part-4-requests/legal-comment/00-about.md | `be:entities/ENTITY_TYPE/legal_comment_3.json:3 "legal_comment"` |
| legal-comment.f.* (16 rows) | added | part-4-requests/legal-comment/00-about.md | one row per top-level property. `author.*`, `mentions[].name`, `text`, `replies[]` are personal |
| legal-comment.l.request, .l.document | added | part-4-requests/legal-comment/00-about.md | `requestId`, `documentId` |
| legal-comment.l.author | added | part-4-requests/legal-comment/00-about.md | `author.userId`, `points_to: unknown` — INV3 |
| legal-comment.l.mentions | added | part-4-requests/legal-comment/00-about.md | `mentions[].userId`, `points_to: unknown` — INV3 |
| legal-comment.l.reply-author | added | part-4-requests/legal-comment/00-about.md | `replies[].author.userId`, `points_to: unknown` — INV3 |
| legal-comment.l.assignee | added | part-4-requests/legal-comment/00-about.md | `assignee` holds a user id |
| legal-comment.history.*, legal-comment.keep.* | added | part-4-requests/legal-comment/00-about.md | K09 |
| legal-intake-settings | added | part-9-settings/legal-intake-settings/00-about.md | the one row that holds Intake's own defaults: `be:entities/ENTITY_TYPE/legal_intake_settings_2.json:3 "legal_intake_settings"` |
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
| legal-activity.legal-intake-change-deal-team | not written | part-0-front/features.md | **APPLIED 2026-10-30 as a not-written row, not a page, and the claim in this cell was wrong.** `Legal Intake \| Change Deal Team`, `6add009bf14ba609d4f885d9`, writes `legal_activity` and `legal_request` and nothing calls it, which §3.5 corrects below. The page was written and then taken out again under K13; it is held word for word in `prd-work/notes/uncalled-legal-automations.md` |
| legal-comment.legal-intake-change-comment | not written | part-0-front/features.md | **APPLIED 2026-10-30 as a not-written row, not a page.** `Legal Intake \| Change Comment`, `6add009cf14ba609d4f88640`, writes `legal_activity` and `legal_comment`, and no callable the frontend imports names it, so no operation on a comment thread can be reached. Held with the one above in `prd-work/notes/uncalled-legal-automations.md` |
| legal-request.legal-intake-update-draft | added | part-4-requests/legal-request/legal-intake-update-draft.md | **APPLIED 2026-10-30.** `Legal Intake \| Update Draft`, `6adcfd7f230de622dde3affc`; writes `legal_request`, `service_hub_case`. No code calls it and the agent does: its only starter is actor.clavia, which is why that row of part-0-front/actors.md gained it. The assistant screen's claim about the canvas was checked at both ends before any rule was written from it (`fe:clavia/assistant/AssistantScreen.tsx:61`) |
| legal-intake-settings.update | not written | part-0-front/features.md | **APPLIED 2026-10-30 as a not-written row; no page was written.** `Legal Intake \| Settings`, `6adde3a9fabd1f57db8a6177`, writes `legal_intake_settings` only, and nothing calls it — the two screens that show these values hold no control that writes (`fe:clavia/settings/ChannelsPage.tsx:5 "READ-ONLY for now"`). The verb row for it on the thing page became `n/a` with that reason |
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
| kind.legal-activity-ev | added | part-4-requests/kinds-legal-activity-ev.md | **APPLIED 2026-10-29, and this row was wrong.** `ev` is a declared `single-select` with eleven `oneOf` values, not a free string. The eleven written: submit, clavia, assign, version, status, email, team, event, reply, note, field — each with a line that writes it. This row proposed `files` and `requester`, which nothing writes, and omitted `email`, which two automations write. See §3.8 |
| screen.* on the Intake screens | added | screens/part-4-requests.md | **APPLIED 2026-10-29.** 95 controls, not 96 — see §3.6. The citations were already true (115 of 115 resolve); 9 action cells were re-pointed, 6 deliberately kept and 4 left naming a retired automation. See §3.6 |
| obj-lb-request | changed | part-4-requests/obj-lb-request/00-about.md | **APPLIED 2026-10-29.** Page `status: removed`. 88 rows, not 94 — the page grew while the plan sat. Of them 1 rule went `today` to `removed`; 3 stay `decided` as PM targets that outlive the object; the other 84 rows are fields, states, links, conditions, history, keep, conflict and example rows, none of which has a status to set (see §3.2, consequence 3). Heading 1 now says the object is still on disk at version 2 and that only the frontend's reads moved |
| obj-lb-request-activity | changed | part-4-requests/obj-lb-request-activity/00-about.md | **APPLIED 2026-10-29.** Page `status: removed`. 46 rows, not 47. 2 rules went `today` to `removed`, joining the 2 already removed; `r.read-caps-at-200` stays `today` because the new read caps at the same 200; 4 stay `decided`. Heading 1 says the table is still on disk at version 1 |
| obj-lb-request.lb-intake-create-request | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | **APPLIED 2026-10-29.** Page `status: removed`. 38 rows, not 41. 7 rules went `today` to `removed`; `r.conversation-stores-nothing` stays `today` (it is about the chat screens, which still behave that way); 3 stay `decided`. The automation is still at version 3, unchanged, and `workflowVersion` at `:25` confirms 3 is what runs |
| obj-lb-request.lb-intake-change-status | changed | part-4-requests/obj-lb-request/lb-intake-change-status.md | **APPLIED 2026-10-29.** Page `status: removed`. 48 rows, not 53. All 9 `today` rules went `removed`; 9 stay `decided` — this page carries more PM rulings than any other, which is why it is kept rather than thinned |
| obj-lb-request.lb-intake-route-request | changed | part-4-requests/obj-lb-request/lb-intake-route-request.md | **APPLIED 2026-10-29.** Page `status: removed`. 36 rows, not 39. All 5 `today` rules went `removed`; 6 stay `decided`. Heading 1 names this page as one of the three INV1 rows: both its hand controls are gone from the frontend, so no code can give it a start again |
| obj-lb-request.lb-intake-check-details | changed | part-4-requests/obj-lb-request/lb-intake-check-details.md | **APPLIED 2026-10-29.** Page `status: removed`. 23 rows, not 24. All 5 `today` rules went `removed`; 2 stay `decided`. Heading 1 says the unresolved-actor hole was stranded, not fixed — the run still never asks who is calling it, and nothing can call it |
| obj-lb-request-activity.lb-intake-post-activity | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | **APPLIED 2026-10-29.** Page `status: removed`. 58 rows, not 54 — this page grew most. 7 rules went `today` to `removed`, joining the 3 already removed; 4 stay `today` because they are screen rules the rewritten screens still obey (the composer's Enter key, the requester view's send button, what a requester may post, and the requester view reading every row); 6 stay `decided` |
| kind.obj-lb-request-type | changed | part-4-requests/kinds-request-type.md | **APPLIED 2026-10-29.** Page `status: removed` and all 7 kind rows' status cells `removed` — 7, not 8; the 8th was the page's own id. Superseded by `kind.legal-request-type`, which has the same seven kinds of work written down differently, so the two lists must be compared value by value |
| kind.obj-lb-request-source | changed | part-4-requests/kinds-request-source.md | **APPLIED 2026-10-29.** Page `status: removed` and all 8 kind rows `removed` — 8, not 9. Superseded by `kind.legal-request-source`, which is longer: `legal_request_1.json` declares ten values, adding `form` and `chat` |
| kind.obj-lb-request-due-source | changed | part-4-requests/kinds-request-due-source.md | **APPLIED 2026-10-29.** Page `status: removed` and all 3 kind rows `removed`. Confirmed on disk: `legal_request.dueSource` is a plain string whose four answers live only in its description (`legal_request_1.json:863`), so nothing in the store stops a fifth value. The new page is a conflict row and a question, not a kinds page, and none of these three value names carries across |
| kind.obj-lb-request-activity-kind | changed | part-4-requests/kinds-request-activity-kind.md | **APPLIED 2026-10-29.** Page `status: removed` and all 9 kind rows `removed` — 9, not 12; the list has nine values and the page always said so. The three rows that read `planned` (version, email, clavia) went `removed` with the rest, and heading 1 now says the PM ruling that all three stay has moved to `kind.legal-activity-ev` rather than lapsed |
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
| obj-lb-request-activity.r.key-is-built-three-ways | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24: `WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_1.json` is gone; `LB | review.start` is now at `_1.json` |
| obj-lb-request-activity.f.first-pass | changed | part-4-requests/obj-lb-request-activity/00-about.md | K24: `WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json` is gone; `LB | review.complete` is now at `_2.json` |
| kind.obj-lb-request-activity-kind (line 32 citation) | changed | part-4-requests/kinds-request-activity-kind.md | K24: same `6ae1a2b0ee6a624e0e15f782_2.json` → `_2.json` |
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
added: [legal-request, legal-activity, legal-document, legal-comment, legal-intake-settings, legal-template, legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-add-note, legal-activity.legal-intake-change-deal-team, legal-request.legal-intake-update-draft, legal-request.delete, legal-activity.r.the-thread-must-page-to-its-end, service-hub-message, dec.2026-10-29.people-are-lists-on-the-request]
changed: [obj-lb-request, obj-lb-request-activity, obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-change-status, obj-lb-request.lb-intake-route-request, obj-lb-request.lb-intake-check-details, obj-lb-request-activity.lb-intake-post-activity, obj-lb-request.follow, obj-lb-request.delete, obj-lb-request.assign, obj-lb-request.add-stakeholder, obj-lb-request.l.thread-message, obj-lb-request.f.followed, obj-lb-request.delete.t.menu-item, obj-lb-request.delete.t.no-warning, obj-lb-request.delete.t.row-item, obj-lb-request.follow.t.row-item, obj-lb-request.add-stakeholder.t.tab, obj-lb-request.delete.r.takes-the-documents-and-the-contract, obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.f.first-pass, obj-lb-request-activity.f.contract, obj-lb-request-activity.r.ordered-by-seq, obj-lb-request-activity.r.read-caps-at-200, obj-lb-request.follow.r.one-mark-for-everybody-today, obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards, obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured, obj-lb-request.lb-intake-route-request.r.status-is-left-alone, obj-lb-request.conflict.counterparty-foreign-key, kind.obj-lb-request-type, kind.obj-lb-request-source, kind.obj-lb-request-due-source, kind.obj-lb-request-activity-kind, book.features, book.screens-part-4-requests, book.glossary, book.actors, book.goals-duties-cost, feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view, feat.intake-documents]
removed: []
```

### 3.1 The counts

| what | count |
|---|---|
| added rows, named by id or by a field block with its count | 248 (6 things, 132 field rows, 8 state rows, 9 kinds pages with 47 kind rows, 25 link rows, 12 history and keep rows, 7 action pages, 11 not-written rows) |
| added rows that follow from those pages and are counted when written | the rules, examples, ripple rows, part-way rows, the 6 other-case rows per action page (42) and the screen-text rows |
| changed rows | 265 (55 K24 citations, 151 R02 quotes, 5 K68 screen-text rows, 7 R17 rows, 2 R15 rows, 1 R26 row, 1 INV3 link row, 1 superseded field row, 4 front-matter flags on the target pages, 11 page statuses, 9 decision `changes` lists, 13 not-written rows, 5 feature pages) |
| rows that go `status: removed` | ~~385~~ **measured 2026-10-29: 364** (337 on the 7 superseded pages, 27 kind rows on the 4 kinds pages). Of the 364, **63 could carry a status and now do**: 36 rules moved `today` to `removed` and 27 kind rows' status cells read `removed`. The other 301 have no status to set — see §3.2, consequence 3 |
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

**Three consequences a later agent must not get wrong.** The third was found while applying this.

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
3. **"All 94 rows go `status: removed`" cannot be done, because most rows have no status.**
   **APPLIED 2026-10-29.** The book's schema gives a status to exactly three kinds of row: a rule
   block (`parse.py` `RULE_STATUSES`, which includes `removed`), a kind row (`built | unsupported |
   gated | removed | planned`), and a ripple or part-way row — and a ripple or part-way row **may
   not** be `removed`: K08 restricts it to `today | decided | unknown | conflict` and blocks anything
   else. A field row, state row, link row, condition row, history row, keep row, conflict row,
   example row, case row and screen-text row have no status column at all. So of the 364 superseded
   rows only 63 could be re-statused. The retirement of the remaining 301 is carried by the page's
   own front matter and by what heading 1 says, which is why §3.2's instruction to write that
   paragraph is not decoration: on most rows it is the only thing recording the change.

   Two further judgements the rule-by-rule pass needed, both recorded here so nobody has to redo
   them. A rule was moved `today` to `removed` when any of its code quotes is one of the six retired
   `LB | intake.*` workflow files or an `OBJ_lb_request*` entity file — 36 of the 42. The other 6 are
   `today` rules whose only code is live frontend that still behaves that way, and marking them
   `removed` would have made the book say something false: the 200-row thread cap (the new read stops
   at the same number), the composer's Enter key, the requester view's send button, what a requester
   may post, that the requester view reads every row and hides them in the browser, and that the
   conversation stores nothing. And the 32 `decided` rules were left `decided`, not removed: §3.7
   says each must first be rewritten under the new `legal_*` action before the old one is retired,
   and until that lands these rows are the book's only statement of what a person decided. Retiring
   them now would delete PM intent on the way past.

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

  **APPLIED 2026-10-29, and the three were confirmed after the statuses landed.** Run against the
  new inventory, `INV1` is now **15**, and the plan's 3 is still right about this note: the other 12
  are `part-1-chat` actions (`canvas.*` and `chat-thread.*`) whose owner's problem is a different
  one — the unifyapps reader puts no frontend action in `inventory.actions` at all, which is
  `todo.10`. The 3 that belong to this note are unchanged in both number and wording:

  ```
  obj-lb-request-activity.lb-intake-post-activity started_from [screen.request-page.say-send, screen.request-page.say-box, screen.requester-portal.send-answer] is not in its inventory row
  obj-lb-request.lb-intake-change-status started_from [screen.intake-list.status-option, screen.intake-list.row-mark-completed, screen.intake-list.row-reopen, screen.request-page.more-mark-completed, screen.request-page.status-option-cancelled] is not in its inventory row
  obj-lb-request.lb-intake-create-request started_from [screen.request-form.submit] is not in its inventory row
  ```

  Setting all three pages to `status: removed` changed the count by nothing, exactly as route 1
  predicts. `not_started_from` was not tried, for the reason in route 3. `ours: no-code-yet` was not
  added, because the code for all three exists — it is the callers that do not, and saying otherwise
  would hide a wrong `started_from` behind a false claim, which `SKILL.md` forbids in terms. The
  skills-todo line is already open as `todo.6` in `prd-work/notes/skills-todo.md`, naming `INV1` and
  the planted fault it needs; no second line was added. Routing is the clearest case of the three and
  heading 1 of `lb-intake-route-request.md` says so on the page.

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

**APPLIED 2026-10-29, and re-read against the merged tree on 2026-10-30.** K68 reads 0, and it was
cleared the second way, not the first. All five rows name their decision in their own text. Only one
of the five went into a `changes:` list at the time, which is why the lists below needed work: K68
passing does not mean a decision's reach is recorded.

What each list was missing, for the owner of the decision pages — **these were never edits this
note's superseded-pages pass could make**, because a decision page is one file with one owner:

| decision | what it still needs |
|---|---|
| `dec.2026-10-28.delete-is-a-hard-delete` | **done on 2026-10-30.** The three screen-text rows `obj-lb-request.delete.t.row-item`, `.t.menu-item` and `.t.no-warning` are in `changes:`, with the `legal-request.delete` rules and ripple rows beside them. Its stale `reason` is corrected: the allocator is `legal_intake_settings.nextNumber`, a stored counter, not a scan of the highest number still stored. And its `may_change_if` paragraph is rewritten, because what it described has been overtaken twice — the flag-and-Undo the code once had, and then `ae288f3`, which replaced that with a delete of its own |
| `dec.2026-10-28.follower-is-a-person-row` | `obj-lb-request.follow.t.row-item` and `obj-lb-request.follow.t.empty-view`. Both name this decision in their text already, so K68 is satisfied; what is not recorded is that the decision reaches them. The page carries a replaced-on banner, and the successor is now written: dec.2026-10-29.people-are-lists-on-the-request |
| `dec.2026-10-28.stakeholder-is-a-person-row` | `obj-lb-request.add-stakeholder.t.tab` and `obj-lb-request.add-stakeholder.t.add`. Same shape as follow: both name the decision, neither is in the list. Same successor |

**The sharpest row came out differently from how §3.4 predicted, and differently again since.** When
this note was applied, `obj-lb-request.delete.t.no-warning` could not be the three-way disagreement
§3.4 expected, because there was **no delete control on the screen at all** — no wording to disagree
with. That changed on 2026-10-30: `ae288f3` put Delete on the request menu and on a list row, both
opening a dialog that names the thread and the replies the requester can read, which is what the row
asks for. So the row is now measured against real words rather than against an absence, and the
disagreement §3.4 looked for has closed rather than been settled either way.

### 3.5 The four `ours: no-code-yet` pages: all four reach code now

*Corrected twice. The first draft said the new layer gave all four code; that was right about one
page, wrong about one, and already out of date for two. The correction written when the note was
applied kept Delete without code, and `ae288f3` has since overtaken that too.*

- **Assign** has code: the assignee menus call `Legal Intake | Update Field` with the `assignee`
  field (`fe:clavia/intake/common.tsx:631 "export function useAssign()"`). It stores a user id and a
  name, or a name alone, or clears both. Its rules are on legal-activity.legal-intake-update-field.
- **Follow** and **Add a stakeholder** had already been carried on `main` before this note was
  applied (LB-90 and LB-92): neither page said `ours: no-code-yet` any more. Follow writes the
  request's `followers` list through `Legal Intake | Update Field`; the Deal Team tab calls
  `Legal Intake | Change Deal Team`. The PM answered on 2026-10-29 that the lists are right
  (`pm:answers.md:28 "the code is right and the two decisions change"`), and
  dec.2026-10-29.people-are-lists-on-the-request now records that shape.
- **Delete** has code now too, and it is the delete the decision asked for. When this note was
  applied the only delete in the code was `Legal Intake | Update Field`'s `removed` case, a soft
  delete with an Undo that no Intake screen even sent, and the PM answered that the hard delete
  stands and the flag is the gap (`pm:answers.md:27 "the decision stands and the code is wrong"`).
  `ae288f3` closed that gap on 2026-10-30: `Legal Intake | Delete Request` takes the request, its
  thread, its documents with all their versions and its comments away for good, and the request menu
  and a list row both reach it through a confirming dialog. So legal-request.delete is no longer
  `ours: no-code-yet`. The flag has not gone from the automation and is set by nothing in the app;
  it stays a `today` rule on the field page,
  legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps.

### 3.6 The screens page is the biggest single piece of work

**APPLIED 2026-10-29. Three claims in this section were wrong; all three are corrected here rather
than above, so a reader meets the correction where they meet the claim.**

The new inventory has 26 screen controls. ~~Not one of them is an Intake control~~ — **two are**:
`screen.request-page.download` and `screen.request-page.open-in-word`, which the screens page itself
already said. 6 are browser-only and 2 of those 6 are Intake, so the shortcut was never quite zero.

`screens/part-4-requests.md` did not define 96 control ids: the 96 was an arithmetic error in this
plan and never a missing control. The count has since moved twice. The 2026-10-29 pass read 95 (81
code rows + 5 superseded + 9 targets); after the merge of 2026-10-30 the page defines **97** across
5 screens (intake-list 33, request-page 46, request-form 12, requester-portal 4, request-artifact 2)
— a breakdown that sums to 97 — grouped as **88 the code has today, 4 superseded and 5 targets**. The
two new ids are a Follow button on the request page (`LB-90`) and a Remove on each Deal Team row
(`LB-92`), and the regrouping is `ae288f3`, the Cancelled status option, and two controls read as gone
that are not. The page's own prose carries those numbers; take them from the page, not from here.

**And the "20 named fields" of `Legal Intake | Update Field` overstates what a person can reach.**
The automation does declare 20 (`6adca4097922217b4163b717_4.json:269`), but the wrapper the screens
call declares **11** (`fe:data/intakeActions.ts:245`), and an Intake control reached exactly **2** at
the time — `status` and `assignee`, with `followers` and `removed` the writes behind two target rows
and the other seven reaching no screen at all. It is **3** since `LB-90`: `followers` has the Follow
button. `removed` went the other way and is reachable from nothing, because Delete is a run of its
own now. So one 20-field action did not widen what a person can do: **it
narrowed five actions into one and left most of its fields unreachable.** That is on the screens
page now, and it is the opposite of what this plan implied.

The files behind them changed by 1294 insertions and 826 deletions
(`IntakeListScreen.tsx` +352, `RequestForm.tsx` +166, `RequestPage.tsx` ±1091,
`RequesterPortal.tsx` +191, `common.tsx` +300, `App.tsx` +20). 83 of the 151 R02 quotes and 6 of the
55 K24 citations are on this one page.

So: **re-read every control against the files on disk, one by one.** `prd-work/notes/screen-controls.md`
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

**APPLIED 2026-10-29 — and this is the half that is deliberately not finished.** The five rules §2
calls out as having a false *sentence*, not just a stale citation, are done, and each was written as
history rather than quietly corrected to match the new code:

- `obj-lb-request.follow.r.one-mark-for-everybody-today` — rewritten. Following **is** per person
  now, so the rule's old sentence was false; it says so, says the list is held on the request rather
  than in the row per person the PM chose, and sends that clash to
  `q.obj-lb-request-person-rows-are-arrays` instead of re-deciding it.
- `obj-lb-request-activity.r.ordered-by-seq` — `status: removed`, kept whole, and the ordering fact
  moved out to a new rule rather than being edited in place. The old rule now records what the
  three-key order promised and that no Intake screen reads a timeline that way any more.
- `obj-lb-request-activity.r.read-caps-at-200` — re-read, and the answer was the opposite of what §2
  expected: the cap did **not** change. The new read stops at the same 200 and still sorts oldest
  first, so the rule stays `today`, and what settles it is a PM ruling that the whole thread must be
  reachable — a read cap is a bug candidate, so it was not promoted to a product rule.
- `obj-lb-request-activity.lb-intake-post-activity.r.only-three-kinds` — `status: removed`, with both
  errors written out: two kinds and not three, and no refusal at all, because the new run treats
  anything that is not a reply as a note. The page also records which way that fails safe.
- `obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one` and
  `.r.refuses-who-may-not-act` — `status: removed`, each with a successor rule beside it.

**What is not done, and must not be done by the superseded-pages owner.** The 32 rules still reading
`decided` on these seven pages were left `decided`. Retiring them before their successors exist would
take a person's decision out of the book with nothing standing in its place, and the successor has to
be written under a `legal_*` action by that action's owner, because K22 blocks a rule outside its own
action's file. So the sequence is: write the successor, then retire the old rule, then rewrite the
decision's `changes:`. Doing it in any other order loses intent. Until then a reader meets a `decided`
rule on a page marked `status: removed`, and each page's heading 1 says in its own words why.

### 3.8 Two hazards no check can see

1. **The exported automation files were behind the running code, and `LB-103` re-exported them.**
   Two readings of this were written and both are now out of date, so what is here is the state of
   the tree. This plan first said every Legal file on disk was older than the one running, reading
   `"version": 0` with `"deployedVersion": 1` as a file saved behind its deployment. That was then
   withdrawn on the ground that `deployedVersion` is a deployment counter and the live version is
   `entity.deploymentState.workflowVersion`. Neither sentence describes the files now: `LB-103`
   re-exported the Legal automations, **the export carries its version in its own file name**, the
   `version` key matches that suffix, and `deployedVersion` and `deploymentState` are not in the
   exports at all. `Legal Intake | Update Field` is `6adca4097922217b4163b717_4.json`,
   `Legal Intake | Get Request` `..._2`, `Legal Intake | Signing` `..._2`, the gated Create Request
   `..._6`; the ones nothing has changed since are still `_0`.

   **What a writer should do: read the highest-suffixed file for an automation and cite that file
   name.** The practical damage of the re-export is to citations written before it — a `..._0.json`
   source for an automation that has moved points at a file that is no longer on disk, and K24 will
   not catch it because the alias resolves and only the path is wrong. Every `be:` source written
   against the Legal set before 2026-10-30 needs re-reading for the file name, not only the line.

   **The skill defect underneath this is real and stays recorded.** `R34` compares `version` against
   `deployedVersion` and never reads `workflowVersion`, which taught three readers in a row that
   those two are comparable: two writing agents reached opposite wrong readings on 2026-10-28
   (withdrawn as `f.create-request-saved-ahead-of-deployed`), and this plan then restated the error
   in the other direction. That is `todo.3`, and it is why the error kept coming back. It is also the
   shape recorded as `f.a-wrong-fact-makes-the-checks-demand-more-wrong-facts`: the first version of
   this hazard asked for seven version-gap `conflict` rows, and a `conflict` obliges a question, so
   the checks would have demanded seven PM questions about a gap that did not exist. **No new action
   page carries a version-gap conflict row, and none should.**

2. **The `legal_request` single-selects are invisible to the reader** — true, and the reason the nine
   kinds pages were needed. The reader produced kind rows for `type`, `source` and `kind` pick lists
   only, and none for `status` (8), `pipe` (5), `handling` (3), `waitingOn` (3) or `paper` (2).

   ~~`ev` is a free string with 11 values the automations write.~~ **WITHDRAWN 2026-10-29 — false,
   and it is the second false hazard in this section.** `legal_activity.ev` is a declared
   `single-select` with eleven `oneOf` values (`legal_activity_1.json:92`, values at `:95`–`:135`),
   and the frontend enumerates the same eleven in `ACTIVITY_KIND_OF`
   (`fe:data/intakeRecords.ts:796`). There was a list to read all along.

   **Worse, the twelve names this plan proposed as "11 rows" were wrong three ways** — which is what
   the "do not add a value no automation writes" instruction existed to catch, and it caught the plan
   itself:
   - `files` — nothing writes it. It is a Groovy variable *inside* the sentence stored under
     `ev: 'submit'`, not a value.
   - `requester` — nothing writes it. `Legal Intake | Update Field` writes `field`, `status`,
     `assign`, `event`.
   - `email` — omitted here, and two automations write it (`Legal Intake | Signing`,
     `Legal Document | Approval`).

   The written page holds the eleven declared values, each with a cited line that writes it.

   **The lesson for anyone reading this note later: it is a plan, not a source.** Both §3.8 hazards
   were false, the screens count was out by one, the activity-kind count was out by three, and the
   `ev` list was wrong in three places. Verify every claim in it against a file before writing a row
   from it.

### 3.9 What the 2026-10-30 pass applied, and the three claims of this plan it had to correct

**APPLIED 2026-10-30.** The five remaining blockers of this note are cleared. `K03`, `K12`, `K13`,
`K22`, `K42` and `K65` all read 0.

- **Two written pages were taken out of the book.**
  `part-4-requests/legal-activity/legal-intake-change-deal-team.md` and
  `part-4-requests/legal-comment/legal-intake-change-comment.md` are gone, and
  `part-9-settings/legal-intake-settings/update.md` was never written. All three automations are
  deployed and nothing calls any of them, which was checked three ways: the four `LEGAL_*` callables
  the frontend declares and imports; every edge of the platform's wiring graph, where each of the
  three is only ever a `from`; and each one's trigger, which is a callable and nothing else. Each
  has a not-written row on `part-0-front/features.md` whose reason is the absence of a caller and
  says so in those words, kept apart from the seven `legal-document` rows, which are out by a
  decision about scope. Both finished pages are held word for word in
  `prd-work/notes/uncalled-legal-automations.md`, so a caller landing costs three edits and not a
  rewrite.
- **`legal-request.legal-intake-update-draft` was written**, `verb: domain`, and `actor.clavia`'s
  `starts actions` cell gained it. The agent is its only starter — that is the honest answer, and an
  actor is one of the four starts `K13` takes. No screen control was invented for it. The comment on
  the assistant screen was checked against the automation before any rule was written from it; the
  push end holds exactly as the comment says, including the canvas type, and the discard end is a
  claim about a library that is not in this tree, which the page says on its face.
- **One PM answer that was carried nowhere live is carried now.**
  `pm:answers.md:41` had its only successor on a `status: removed` page. It is a rule about reading
  a thread, so it now lives on `part-4-requests/legal-activity/00-about.md` as
  `legal-activity.r.the-thread-must-page-to-its-end`, under a new id, quoting the same row and naming
  the same decision. The cap did not move: the new read stops at the same two hundred and still
  climbs from the oldest, so the answer is written as a ruling with the gap under it and not as
  something this re-point delivered.

**Three things this plan said that did not survive contact with the files, in the spirit of its own
closing warning:**

1. §3.5's correction stopped one automation short, and has since been overtaken at the other end.
   It named Change Deal Team, Change Comment and Get Request as having no caller, and
   `Legal Intake | Settings` belonged on that list too — the screens page said the deal-team write was
   "the one automation of the Legal Intake set that the frontend never reaches", which was wrong by at
   least three. That sentence is rewritten. **Change Deal Team has since left the list**: `LB-92`
   gave it the Add-a-stakeholder control and a Remove on each Deal Team row
   (`fe:data/callables.ts:296 "export const LEGAL_CHANGE_DEAL_TEAM = {"`), so it has an action page
   rather than a not-written row. Re-read against the merged tree on 2026-10-30, two are still
   caller-less and both keep their row on `part-0-front/features.md`: `Legal Intake | Change Comment`
   (`6add009cf14ba609d4f88640`) and `Legal Intake | Settings` (`6adde3a9fabd1f57db8a6177`), neither id
   appearing anywhere in `app/src`.
2. §3.7 rightly refused to re-decide a closed door, but its reason for a new rule id was given as
   `K22`, and `K22` only bites on a rule whose id names an action. A rule on a thing page moves
   because its id carries the old thing's name, not because of that check. The instruction was right
   and the citation was not.
3. The Create Request reading needed one more qualification. The checklist read and the two columns
   that hold its answer sit in the draft branch alone, so a request from the form, from a channel or
   entered by hand is never measured against its type at all — and the draft branch stores two
   constants over the measurement it just made. The settings thing page said the run works it out
   every time; it is corrected there, with `f.a-request-is-only-measured-when-it-was-a-draft` as the
   row the developers work from.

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

### 3.10 What the first applying pass recorded, kept as written

**Part 1 (LB-102, 2026-10-29).** The six thing pages: legal-request, legal-activity,
legal-document and legal-comment in `part-4-requests`, legal-template in `part-3-templates` and
legal-intake-settings in `part-9-settings`. The nine kinds pages. The four superseded kinds pages
marked `status: removed`. The Not written rows for the platform things and the seven document
actions, and `obj-lb-contract.lb-review-complete` in place of its stale row.

**Part 2 (LB-102, after LB-103 re-exported the Legal automation files).**

- Five action pages, written from the automation files as they stand:
  legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field,
  legal-activity.legal-intake-add-note, legal-activity.legal-intake-change-deal-team and
  legal-request.legal-intake-update-draft. Plus legal-request.delete, a target marked
  `ours: no-code-yet`, which carries the three decided delete rules.
- **Two of the seven planned pages became Not written rows instead:** legal-comment.legal-intake-change-comment
  and legal-intake-settings.update. Nothing in the app calls either automation (no screen control, no
  callable in `app/src/data/callables.ts`), and the skill does not write an action nobody starts.
  They are out of `added:` above for that reason.
- The 27 decided rules on the retired pages (the 25 this note counted, plus the two decided after it
  was written: the thread order and who may post) are written again under new ids on the new pages,
  each quoting the same `pm:` row. The old copies are `status: removed`. Every decision that changes
  one now names the new ids in `changes:`, and dec.2026-10-29.people-are-lists-on-the-request records
  the answer to q.obj-lb-request-person-rows-are-arrays.
- Eleven retired pages are `status: removed`, each saying under heading 1 what replaces it: the
  two thing pages, the five automation pages, and also Follow, Assign, Add a stakeholder and Delete,
  whose behaviour now lives on the new pages.
- The screens page's action cells point at the new action ids. `obj-lb-request.l.thread-message`
  now points at service-hub-message, a planned page in `part-1-chat`, because the inventory resolves it
  there and K03 accepts a link only to a thing with a page.
- `LB | contract.open_from_request` writes `legal_request.contractId`; legal-request.l.contract and
  its Not written row say so.

**Corrections to this note, found while applying it.**

- §3.5 is corrected above.
- `legal_activity.ev` is not a free string: the store declares eleven values, and `files` and
  `requester` are not among them. `email` was missing.
- `e-ai-agent-conversation-state` is read by `Legal Intake | Update Draft` and
  `Legal Document | Save Version`, not by `Legal Intake | Before Turn`.
- `mainDocumentId`, `playbookId` and `linkedTo` were given targets the code does not show; each is
  `to: unknown` with q.legal-request-loose-ids.
- The new layer has no In progress status. The screens show Drafting, Negotiation and Out for
  signature as In progress, and send In progress as Drafting; the carried status rules say so.
- `Legal Intake | Update Draft` writes `draftFiles` and `noDeal`, which the store does not declare, and
  `deal.ownerName` where the store declares `deal.ownerUserId`.
- The counts in §3.1 were older than `main`; on `main` K24 was already 0 before part 1.
