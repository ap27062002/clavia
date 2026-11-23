---
slice: slice.legal-request-lift-out-joined-ask
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-945
made_at: 2026-11-23T15:14:56Z
status: draft
slice_kind: feature
book_change: chg.2026-11-19.intake-channels-actions
skill_version: git:746d10f06 files:882d9a07
---

# Today: Lift a wrongly joined ask out into a request of its own

## 1. The ask
> LB-945: on a joined Activity line not lifted out yet, "Lift out into its own request" for the assignee or a legal admin; the line becomes a request of its own through the one create run, and both threads say it was joined and then split.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-request.lift-out-joined-ask | missing-action | legal-request.lift-out-joined-ask | An Activity line on the request page draws its channel logo, its words and its links, and has no Lift out control. No automation turns a line into a request of its own. |

Seeds given to find_touched.py: legal-request.lift-out-joined-ask, screen.request-page.lift-out-joined-ask.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.l.request | part-4-requests/legal-activity/00-about.md | reads | the line lifted out and the split lines are legal-activity rows of a request | t.05, t.09 |
| legal-activity.legal-intake-add-note | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-activity.legal-intake-add-note~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-activity.legal-intake-change-deal-team | part-4-requests/legal-activity/legal-intake-change-deal-team.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-change-deal-team.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-activity.legal-intake-update-field~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-activity.take-channel-reply | part-4-requests/legal-activity/take-channel-reply.md | not touched | not this action; built by slice.legal-activity-take-channel-reply | n/a: built by slice.legal-activity-take-channel-reply |
| legal-activity.take-channel-reply~legal-activity.l.request | part-4-requests/legal-activity/take-channel-reply.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-activity.take-channel-reply~legal-document.l.request | part-4-requests/legal-activity/take-channel-reply.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-comment.l.request | part-4-requests/legal-comment/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-comment.sync-comment~legal-comment.l.request | part-4-requests/legal-comment/sync-comment.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.add | part-4-requests/legal-document/add.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.add~legal-activity.l.request | part-4-requests/legal-document/add.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.add~legal-document.l.request | part-4-requests/legal-document/add.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.download | part-4-requests/legal-document/download.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.download~legal-document.l.request | part-4-requests/legal-document/download.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.edit-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.edit-in-place~legal-activity.l.request | part-4-requests/legal-document/edit-in-place.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-document.open-in-editor | part-4-requests/legal-document/open-in-editor.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.open-in-editor~legal-document.l.request | part-4-requests/legal-document/open-in-editor.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.reclaim-as-version | part-4-requests/legal-document/reclaim-as-version.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.reclaim-as-version~legal-document.l.request | part-4-requests/legal-document/reclaim-as-version.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.reconnect-editor | part-4-requests/legal-document/reconnect-editor.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.reconnect-editor~legal-document.l.request | part-4-requests/legal-document/reconnect-editor.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.save-version | part-4-requests/legal-document/save-version.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-document.save-version~legal-activity.l.request | part-4-requests/legal-document/save-version.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-document.save-version~legal-document.l.request | part-4-requests/legal-document/save-version.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-email.create~legal-email.l.request | part-4-requests/legal-email/create.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-email.l.request | part-4-requests/legal-email/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-email.log-reply | part-4-requests/legal-email/log-reply.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-email.log-reply~legal-email.l.request | part-4-requests/legal-email/log-reply.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-email.mark-sent | part-4-requests/legal-email/mark-sent.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-email.mark-sent~legal-email.l.request | part-4-requests/legal-email/mark-sent.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-intake-settings.legal-intake-create-request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | the one create run makes the new request; built by slice.legal-intake-settings-legal-intake-create-request | t.13 |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | the create run writes the new request's opening lines | t.13 |
| legal-repository-document.l.request | part-6-vault/legal-repository-document/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request | part-4-requests/legal-request/00-about.md | reads | the thing a lifted-out line becomes | t.05 |
| legal-request.delete | part-4-requests/legal-request/delete.md | reads | a deleted new request leaves the lifted line naming it (h.01) | n/a: hidden link h.01 |
| legal-request.delete~legal-activity.l.request | part-4-requests/legal-request/delete.md | reads | what a delete does to the lifted line and split lines | n/a: hidden link h.01 |
| legal-request.delete~legal-comment.l.request | part-4-requests/legal-request/delete.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-request.delete~legal-document.l.request | part-4-requests/legal-request/delete.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-request.delete~legal-email.l.request | part-4-requests/legal-request/delete.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-request.delete~legal-repository-document.l.request | part-4-requests/legal-request/delete.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| legal-request.history.activity | part-4-requests/legal-request/00-about.md | reads | the split lines are history rows on both requests | t.09 |
| legal-request.join-channel-ask | part-4-requests/legal-request/join-channel-ask.md | reads | writes the joined line this action undoes; built by slice.legal-request-join-channel-ask | n/a: built by slice.legal-request-join-channel-ask |
| legal-request.join-channel-ask~legal-activity.l.request | part-4-requests/legal-request/join-channel-ask.md | reads | the joined line this action reads | n/a: built by slice.legal-request-join-channel-ask |
| legal-request.keep.for-ever | part-4-requests/legal-request/00-about.md | reads | the split line names the new request until the request is deleted | t.09 |
| legal-request.l.assignee | part-4-requests/legal-request/00-about.md | reads | who may lift out reads the assignee | t.02 |
| legal-request.l.contact-crm | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.contract | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.deal-crm | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.deal-owner | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.deal-team-member | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.draft-case | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.followers | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.l.submitter | part-4-requests/legal-request/00-about.md | reads | the new request's submitter is the asker of the line | t.13 |
| legal-request.l.templates | part-4-requests/legal-request/00-about.md | not touched | a link of legal-request that lift-out neither reads nor writes | n/a: link lift-out does not reach |
| legal-request.lift-out-joined-ask | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.03, t.05, t.13 |
| legal-request.lift-out-joined-ask.k.call-fails | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.10 |
| legal-request.lift-out-joined-ask.k.changed-while-open | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.06, t.07 |
| legal-request.lift-out-joined-ask.k.confirm-first | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.04 |
| legal-request.lift-out-joined-ask.k.copy | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.k.deleted-link | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.k.empty-input | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.05 |
| legal-request.lift-out-joined-ask.k.input-while-busy | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.06 |
| legal-request.lift-out-joined-ask.k.outside | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.k.outside-must-not-hold | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.k.outside-value | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.k.part-done | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.06, t.13 |
| legal-request.lift-out-joined-ask.k.read-cap | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.05 |
| legal-request.lift-out-joined-ask.k.same-time | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.07, t.11 |
| legal-request.lift-out-joined-ask.k.server-check | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.k.time | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.07 |
| legal-request.lift-out-joined-ask.k.who-may | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.02 |
| legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.05, t.12, t.13 |
| legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.07, t.09, t.11 |
| legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.r.what-the-new-request-gets | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.13 |
| legal-request.lift-out-joined-ask.r.who-may-lift-out | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.02, t.13 |
| legal-request.lift-out-joined-ask.t.lift-out | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.01, t.08 |
| legal-request.lift-out-joined-ask~legal-activity.l.request | part-4-requests/legal-request/lift-out-joined-ask.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.05, t.13 |
| legal-request.s.cancelled | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.done | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.draft | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.drafting | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.negotiation | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.new | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.signature | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.waiting | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.waiting-on-counterparty | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.waiting-on-legal | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.s.waiting-on-requester | part-4-requests/legal-request/00-about.md | not touched | the first request keeps its status (section 5 of the action page); the new request starts as the create run says | n/a: state lift-out does not reach |
| legal-request.submit-slack-form | part-4-requests/legal-request/submit-slack-form.md | not touched | another action on a link to legal-request; lift-out does not run it or change its rule | n/a: action lift-out does not reach |
| legal-request.submit-slack-form~legal-document.l.request | part-4-requests/legal-request/submit-slack-form.md | not touched | a ripple of another action; lift-out keeps legal-activity.l.request only | n/a: ripple lift-out does not reach |
| screen.request-page.lift-out-joined-ask | screens/part-4-requests.md | changes | the slice builds this row; missing-action:legal-request.lift-out-joined-ask | t.01, t.02, t.03 |
| legal-activity.f.msg | part-4-requests/legal-activity/00-about.md | reads | added by reader: the screen reads the lifted mark from msg.liftedTo and msg.liftedNumber of the joined line | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | yes | msg is an object with additionalProperties true, so joinedFrom and liftedTo fit with no schema change; ev has no split value of its own |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | yes | the request object; holds the six JSON paths in touched.json; lift-out writes none of them from the page |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_1.json | 1 | 1 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json | 8 | 8 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_12.json | 12 | 12 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_6.json | 6 | 6 | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:App.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/data/intake.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | JoinedLine draws Lift out, Lifting out…, Lifted out as RQ-n; ActivityList holds the confirm, doLiftOut and the canWorkRequest gate |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/review/noteAudience.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/automationTypes.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/bindings.ts | n/a | n/a | yes | ENTITY names refreshed after the lift (legalActivity, legalRequest) |
| fe:data/contracts.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/copilotCase.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/intakeActions.ts | n/a | n/a | yes | useLiftOutJoinedAsk calls Lift Out Joined Ask with requestId and lineId; LIFT_OUT_JOINED_ASK is null, so liftOutReady is false |
| fe:data/intakeRecords.ts | n/a | n/a | yes | reads msg.joinedFrom, msg.liftedTo and msg.liftedNumber of an activity row into joined |
| fe:data/liveDoc.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/liveSync.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/playbookComments.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/proposeEdit.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/reviewActions.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:data/signing.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:documentHost/types.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:documentHost/web/read.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:documentHost/web/written.ts | n/a | n/a | yes | names the tables only; grep for lift, joinedFrom and liftedTo finds nothing, so it plays no part in lift-out |
| fe:clavia/intake/joinedAsk.ts | n/a | n/a | yes | added by reader: the confirm words, the failure words and liftOutOutcome (the toast) |
| fe:data/members.ts | n/a | n/a | yes | added by reader: canWorkRequest, the assignee or a legal admin |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On a joined Activity line that is not lifted out and not being lifted, the page draws a button "Lift out into its own request", the words the book's screen text gives. | legal-request.lift-out-joined-ask.t.lift-out | fe:clavia/intake/RequestPage.tsx "Lift out into its own request" | yes |
| t.02 | The button is given only to the lawyer the request is assigned to or a legal admin: canWorkRequest is true for the signed-in assignee, else only for a legal admin. The screen gate only; the server check is t.13. | legal-request.lift-out-joined-ask.r.who-may-lift-out | fe:clavia/intake/RequestPage.tsx "canWorkRequest(signedIn, r.assignee_user_id) ? (e: Said) => setLiftAsk(e)" · fe:data/members.ts "if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true" · fe:data/members.ts "return isLegalAdmin(me)" | yes |
| t.03 | Today nobody sees Lift out: no app data source calls the lift-out automation, so the binding is null, liftOutReady is false and the button is never given; a call would throw "Lift out is not available yet." The action is not built, as the book says (ours: no-code-yet). | legal-request.lift-out-joined-ask | fe:data/intakeActions.ts "export const LIFT_OUT_JOINED_ASK: CallableBinding" · fe:data/intakeActions.ts "export const liftOutReady = LIFT_OUT_JOINED_ASK !== null" · fe:data/intakeActions.ts "if (!binding) throw new Error('Lift out is not available yet.')" | yes |
| t.04 | Pressing Lift out does not lift at once: it opens a confirm "Lift this ask out into its own request?" that says it makes its own request and tells the asker in their thread; only its Lift out button calls the lift. | legal-request.lift-out-joined-ask.k.confirm-first | fe:clavia/intake/joinedAsk.ts "title: 'Lift this ask out into its own request?'," · fe:clavia/intake/joinedAsk.ts "tells the asker in their thread" · fe:clavia/intake/RequestPage.tsx "onConfirm={() => void doLiftOut(liftAsk)}" | no |
| t.05 | The confirmed lift sends only the request id and the joined line's id to the server automation (Legal Intake, Lift Out Joined Ask); the page writes no row itself, it waits and reads the answer. | legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request | fe:clavia/intake/RequestPage.tsx "liftOut({ requestId: r.id, lineId: e.id })" · fe:data/intakeActions.ts "async (input: { requestId: string; lineId: string }): Promise<LiftOutJoinedAskResult>" | yes |
| t.06 | While a lift of the line runs (its msg.liftedTo is 'pending', or this page's call runs) the line says "Lifting out…" and offers no button; while any lift runs on the page every Lift out button is disabled and a second confirm does nothing. | legal-request.lift-out-joined-ask.k.input-while-busy | fe:clavia/intake/RequestPage.tsx "here === undefined && j.lifted_to === 'pending'" · fe:clavia/intake/RequestPage.tsx "disabled={!!ctx.lifting} onClick={() => ctx.liftOut?.(e)}" · fe:clavia/intake/RequestPage.tsx "if (lifting) return" | yes |
| t.07 | A line already lifted out offers Lift out no more, on any page that loads it. | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | fe:clavia/intake/RequestPage.tsx "const lifted = !pending && (!!j.lifted_to" | yes |
| t.08 | A lifted line says "Lifted out as" with the new request's number as a link to it, or "Lifted out into its own request" when no number came back. The book's screen text has only the button's words. | legal-request.lift-out-joined-ask.t.lift-out | fe:clavia/intake/RequestPage.tsx "Lifted out as{' '}" · fe:clavia/intake/RequestPage.tsx "onClick={() => ctx.go(number)}" | not-in-book |
| t.09 | Joined: the page knows a line is lifted out (and where it went) only from keys on the joined line's own msg (liftedTo, liftedNumber, 'pending' while running), not from the split line the book says remembers it; the action's writes_fields name no msg. | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | fe:data/intakeRecords.ts "lifted_to: row.msg.liftedTo" · fe:data/intakeRecords.ts "lifted_number: row.msg.liftedNumber" · fe:data/intakeRecords.ts "joined: row.msg?.joinedFrom" | no |
| t.10 | When the call ends, a toast says how: "Lifted out as RQ-n" on success, the automation's own reason on a refusal, else "This ask could not be lifted out." Neither toast is in the book. | legal-request.lift-out-joined-ask.k.call-fails | fe:clavia/intake/joinedAsk.ts "if (res?.ok) return { done: true, text: res.number ?" · fe:clavia/intake/joinedAsk.ts "export const LIFT_OUT_FAILED = 'This ask could not be lifted out.'" · fe:clavia/intake/RequestPage.tsx "toast.error(failureMessage(err, LIFT_OUT_FAILED))" | not-in-book |
| t.11 | A second lift of a line already lifted out is read as done, not as a failure: the toast says "Already lifted out as RQ-n". The book's example says "Already moved to RQ-2145". | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | fe:clavia/intake/joinedAsk.ts "text: `Already lifted out as ${res.number}`" | no |
| t.12 | After the call, success or not, the page reloads the request's activity and the request list, so the new state is read back from the server. | legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request | fe:clavia/intake/RequestPage.tsx "refresh(ENTITY.legalActivity, ENTITY.legalRequest)" | yes |
| t.13 | Absence: no automation in this repo's backend exports lifts a line out. The page's one call names the binding of Legal Intake, Lift Out Joined Ask (6b0177b24116f0432c094bd6), and a grep of backend/entities for lift, joinedFrom and liftedTo finds nothing. So the server check of who may, the new request made through the create run as actor.channel, the split lines on both requests, the reply in the second thread and the refusal of a second lift cannot be read here; as the book says, they are not built in this repo (ours: no-code-yet). | legal-request.lift-out-joined-ask.r.who-may-lift-out | fe:data/intakeActions.ts "const binding = LIFT_OUT_JOINED_ASK" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the 6 JSON paths in touched.json on legal-request (contact.crmId, deal.ownerUserId, deal.crmId, dealTeam[].userId, submitter.userId, templateIds[]): the page writes none of them, and the new request's are set by the create run; then grep of app/src for liftedTo and lifted_to: legal-activity msg.liftedTo holds the new request's id inside JSON | 1 |
| used-by | grep of backend/entities and app/src for a used-by edge or a count of lifted lines: none | 0 |
| history | the split lines are history rows the server would write (t.13, not readable); the page reads the lifted mark from the joined line, not from history (t.09, d.03); keep rule legal-request.keep.for-ever read | 0 |
| timer | 'pending' in msg.liftedTo: grep of backend/entities and app/src for a timer or job that clears it: none | 1 |
| shared-code | canWorkRequest gates lift-out and also status, due date and signing on the same page | 1 |
| copy | the line's words copied to the new request (k.copy) happen in the server automation, not in this repo (t.13); the page copies nothing | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-activity | legal-request | `legal_activity.msg.liftedTo` (and `msg.liftedNumber`) | a deleted new request leaves the lifted line saying "Lifted out as RQ-n" with a link to a request that is gone; the 6 legal-request JSON paths (contact.crmId, deal.ownerUserId, deal.crmId, dealTeam[].userId, submitter.userId, templateIds[]) are not written by lift-out | legal-request.lift-out-joined-ask.k.deleted-link | fe:data/intakeRecords.ts "lifted_to: row.msg.liftedTo" |
| h.02 | timer | legal-activity | legal-request | `legal_activity.msg.liftedTo = 'pending'` | a lift that stops half way after marking 'pending' leaves the line saying "Lifting out…" with no button for ever: nothing in the repo clears it | legal-request.lift-out-joined-ask.k.part-done | fe:clavia/intake/RequestPage.tsx "here === undefined && j.lifted_to === 'pending'" |
| h.03 | shared-code | legal-request | legal-request | `canWorkRequest` in data/members.ts | a change to who may move a request's status or due date also changes who sees Lift out | legal-request.lift-out-joined-ask.r.who-may-lift-out | fe:data/members.ts "export function canWorkRequest(me: AccessViewer, assigneeUserId: string" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-request.lift-out-joined-ask.k.confirm-first | n/a: it deletes nothing, so no confirm first | a confirm "Lift this ask out into its own request?" comes before the lift | wrong-fact |
| d.02 | t.08 | legal-request.lift-out-joined-ask.t.lift-out | only the button's words "Lift out into its own request" | the line also says "Lifting out…" while it runs and "Lifted out as RQ-n" with a link once done | missing-in-book |
| d.03 | t.09 | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | the split line on the first request, which names the new request, remembers it; writes_fields name no msg | the screen reads msg.liftedTo, msg.liftedNumber and 'pending' on the joined line itself | wrong-fact |
| d.04 | t.10 | legal-request.lift-out-joined-ask.k.call-fails | the create run leaves nothing behind; no words for the person | a toast "Lifted out as RQ-n", the automation's reason, or "This ask could not be lifted out." | missing-in-book |
| d.05 | t.11 | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | a second call says "Already moved to RQ-2145" (example x.two-presses) | the toast says "Already lifted out as RQ-n" | wrong-fact |

## 7. Already true?
Answer: part
- The page side is written: the button with the book's words for the assignee or a legal admin (t.01, t.02), the busy state (t.06), once-only (t.07) and the read back (t.12).
- It is not true for anybody today: no data source is bound, so the button never shows (t.03), and the server automation is not in this repo, so nothing that makes the new request, writes the split lines, replies in the thread or checks who may on the server can be read (t.13).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The lift-out automation, Legal Intake, Lift Out Joined Ask (6b0177b24116f0432c094bd6), is not in backend/ exports: it lives in unify-apps/uacode PR #64622, live on QA only. Its server check, create-as-actor.channel, split lines, thread reply and once-only refusal cannot be read until it is exported to backend/entities and linked to the solution. | no | t.13, t.05 |
| o.02 | No app data source calls the automation (LIFT_OUT_JOINED_ASK is null), so the built button is hidden for everyone; one must be made and bound before any proof can run. | no | t.03 |
| o.03 | The confirm before a lift is not in the book (k.confirm-first says n/a): keep it and change the book, or drop it from the code. | no | t.04 |
| o.04 | The words "Lifting out…", "Lifted out as RQ-n", the done and failure toasts and "Already lifted out as RQ-n" (book example "Already moved to RQ-2145") are not book screen text: which words the book takes. | no | t.08, t.10, t.11 |
| o.05 | A lift that stops half way after 'pending' is written leaves the line "Lifting out…" for ever (h.02); whether the automation clears it cannot be read. | no | t.06 |
