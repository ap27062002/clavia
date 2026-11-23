---
slice: slice.legal-request-join-channel-ask
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb944
made_at: 2026-11-23T15:15:41Z
status: draft
slice_kind: feature
book_change: chg.2026-11-19.intake-channels-actions
skill_version: git:746d10f06 files:882d9a07
---

# Today: a second ask from the same person about the same thing joins the first request

## 1. The ask
> Join a second ask from the same person about the same thing to the first request (Atlas LB-944). The UI part is built on this branch: the label "Joined from another <channel> thread" on an Activity line whose legal_activity msg.joinedFrom is set.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-request.join-channel-ask | missing-action | legal-request.join-channel-ask | Create Request always claims a new number and makes a new request. Nothing looks for an open request from the same person about the same thing before a channel ask is raised. |

Seeds given to find_touched.py: legal-request.join-channel-ask.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.l.request | part-4-requests/legal-activity/00-about.md | reads | the joined lines point at the first request through it | t.04 |
| legal-activity.legal-intake-add-note | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.legal-intake-add-note~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-add-note.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.legal-intake-change-deal-team | part-4-requests/legal-activity/legal-intake-change-deal-team.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-change-deal-team.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.legal-intake-update-field~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.take-channel-reply | part-4-requests/legal-activity/take-channel-reply.md | reads | the asker's answer in a joined thread; built by slice.legal-activity-take-channel-reply | n/a: built by slice.legal-activity-take-channel-reply |
| legal-activity.take-channel-reply~legal-activity.l.request | part-4-requests/legal-activity/take-channel-reply.md | reads | the asker's answer in a joined thread; built by slice.legal-activity-take-channel-reply | n/a: built by slice.legal-activity-take-channel-reply |
| legal-activity.take-channel-reply~legal-document.l.request | part-4-requests/legal-activity/take-channel-reply.md | reads | the asker's answer in a joined thread; built by slice.legal-activity-take-channel-reply | n/a: built by slice.legal-activity-take-channel-reply |
| legal-comment.l.request | part-4-requests/legal-comment/00-about.md | not touched | points at legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-comment.sync-comment~legal-comment.l.request | part-4-requests/legal-comment/sync-comment.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.add | part-4-requests/legal-document/add.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.add~legal-activity.l.request | part-4-requests/legal-document/add.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.add~legal-document.l.request | part-4-requests/legal-document/add.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.download | part-4-requests/legal-document/download.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.download~legal-document.l.request | part-4-requests/legal-document/download.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.edit-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.edit-in-place~legal-activity.l.request | part-4-requests/legal-document/edit-in-place.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | points at legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.open-in-editor | part-4-requests/legal-document/open-in-editor.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.open-in-editor~legal-document.l.request | part-4-requests/legal-document/open-in-editor.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.reclaim-as-version | part-4-requests/legal-document/reclaim-as-version.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.reclaim-as-version~legal-document.l.request | part-4-requests/legal-document/reclaim-as-version.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.reconnect-editor | part-4-requests/legal-document/reconnect-editor.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.reconnect-editor~legal-document.l.request | part-4-requests/legal-document/reconnect-editor.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.save-version | part-4-requests/legal-document/save-version.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.save-version~legal-activity.l.request | part-4-requests/legal-document/save-version.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-document.save-version~legal-document.l.request | part-4-requests/legal-document/save-version.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.create~legal-email.l.request | part-4-requests/legal-email/create.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.l.request | part-4-requests/legal-email/00-about.md | not touched | points at legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.log-reply | part-4-requests/legal-email/log-reply.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.log-reply~legal-email.l.request | part-4-requests/legal-email/log-reply.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.mark-sent | part-4-requests/legal-email/mark-sent.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-email.mark-sent~legal-email.l.request | part-4-requests/legal-email/mark-sent.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-intake-settings.legal-intake-create-request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | the one create run; a joined ask never reaches it; its started_by change is built by slice.legal-request-raise-from-channel | t.01 |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | the one create run; a joined ask never reaches it; its started_by change is built by slice.legal-request-raise-from-channel | t.01 |
| legal-repository-document.l.request | part-6-vault/legal-repository-document/00-about.md | not touched | points at legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request | part-4-requests/legal-request/00-about.md | reads | the join looks only at open requests of the asker | t.02 |
| legal-request.delete | part-4-requests/legal-request/delete.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.delete~legal-activity.l.request | part-4-requests/legal-request/delete.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.delete~legal-comment.l.request | part-4-requests/legal-request/delete.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.delete~legal-document.l.request | part-4-requests/legal-request/delete.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.delete~legal-email.l.request | part-4-requests/legal-request/delete.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.delete~legal-repository-document.l.request | part-4-requests/legal-request/delete.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.history.activity | part-4-requests/legal-request/00-about.md | reads | the joined lines are thread lines of the request | t.04 |
| legal-request.join-channel-ask | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.01, t.02, t.08 |
| legal-request.join-channel-ask.k.call-fails | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.copy | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.deleted-link | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.empty-input | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.outside | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.outside-must-not-hold | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.outside-value | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.part-done | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.read-cap | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.same-time | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.time | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.k.who-may | part-4-requests/legal-request/join-channel-ask.md | reads | a case row of the action; it names the rule or reason that answers it | n/a: answered by the rule or reason it names; no code yet |
| legal-request.join-channel-ask.r.how-short-the-window-is | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.02 |
| legal-request.join-channel-ask.r.the-asker-is-told-of-the-join | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.06 |
| legal-request.join-channel-ask.r.the-same-ask-joins-the-first | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.01, t.02 |
| legal-request.join-channel-ask.r.two-asks-at-once-make-one-request | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.01 |
| legal-request.join-channel-ask.r.what-is-the-same-person-and-thing | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.02 |
| legal-request.join-channel-ask.r.what-the-joined-line-is | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.03, t.05 |
| legal-request.join-channel-ask~legal-activity.l.request | part-4-requests/legal-request/join-channel-ask.md | changes | the slice builds it; target text kept | t.04 |
| legal-request.keep.for-ever | part-4-requests/legal-request/00-about.md | not touched | keep rule of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.assignee | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.contact-crm | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.contract | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.deal-crm | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.deal-owner | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.deal-team-member | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.draft-case | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.followers | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.submitter | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.l.templates | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.lift-out-joined-ask | part-4-requests/legal-request/lift-out-joined-ask.md | reads | the undo of a wrong join; built by slice.legal-request-lift-out-joined-ask | n/a: built by slice.legal-request-lift-out-joined-ask |
| legal-request.lift-out-joined-ask~legal-activity.l.request | part-4-requests/legal-request/lift-out-joined-ask.md | reads | the undo of a wrong join; built by slice.legal-request-lift-out-joined-ask | n/a: built by slice.legal-request-lift-out-joined-ask |
| legal-request.s.cancelled | part-4-requests/legal-request/00-about.md | reads | the join looks only at open requests of the asker | t.02 |
| legal-request.s.done | part-4-requests/legal-request/00-about.md | reads | the join looks only at open requests of the asker | t.02 |
| legal-request.s.draft | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.drafting | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.negotiation | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.new | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.signature | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.waiting | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.waiting-on-counterparty | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.waiting-on-legal | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.s.waiting-on-requester | part-4-requests/legal-request/00-about.md | not touched | row of legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.submit-slack-form | part-4-requests/legal-request/submit-slack-form.md | not touched | changes a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-request.submit-slack-form~legal-document.l.request | part-4-requests/legal-request/submit-slack-form.md | not touched | ripple on a link to legal-request; the join writes none of it | n/a: reached only as a link to or row of legal-request; the join neither reads nor writes it |
| legal-activity.f.msg | part-4-requests/legal-activity/00-about.md | reads | added by reader: the screen marks a joined line from msg.joinedFrom | t.04, t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | yes | the thread line object; msg declares subject and body only and allows other keys |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | yes | Legal Intake &#124; Create Request: always claims a new RQ number; reuses a request only for a named draft; no lookup for an open request from the same asker |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_1.json | 1 | 1 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json | 8 | 8 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_12.json | 12 | 12 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_6.json | 6 | 6 | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:App.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/data/intake.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | JoinedLine: the label under a joined line, then Lift out (LB-945) |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/review/noteAudience.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/automationTypes.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/bindings.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/contracts.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/copilotCase.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/intakeActions.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/intakeRecords.ts | n/a | n/a | yes | adaptActivity: a line with msg.joinedFrom becomes a joined line, channel from msg.channel or via |
| fe:data/liveDoc.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/liveSync.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/playbookComments.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/proposeEdit.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/reviewActions.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:data/signing.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:documentHost/types.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:documentHost/web/read.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:documentHost/web/written.ts | n/a | n/a | yes | names the table only; grep for joinedFrom, joined, same ask, duplicate: no join logic here |
| fe:clavia/intake/joinedAsk.ts | n/a | n/a | yes | added by reader: joinedLabel, the words of the joined label (LB-944) |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | added by reader: channelByKey, the five channels the screen can name |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Create Request claims the next RQ number and makes a new request for every ask that names no draft; a channel ask is raised as a new request each time. | legal-request.join-channel-ask | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String number = 'RQ-' + next" | yes |
| t.02 | Nothing looks for an open request from the same asker about the same thing before raising: the only reuse is a named draft (refused once it is no longer a draft), and a grep of the file for joinedFrom, duplicate, existing and submitter.userId finds none. | legal-request.join-channel-ask | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "!= 'draft') return [ok: false, error: 'already submitted as '" | yes |
| t.03 | The request page's Activity tab shows the label "Joined from another <channel> thread" under any line the data layer marks joined. | legal-request.join-channel-ask.r.what-the-joined-line-is | fe:clavia/intake/joinedAsk.ts "Joined from another ${channelName} thread" · fe:clavia/intake/RequestPage.tsx "{e.joined && <JoinedLine e={e} ctx={ctx} />}" | not-in-book |
| t.04 | The data layer marks a thread line joined when its stored msg.joinedFrom is set, and takes its channel from msg.channel, else from the line's via. | legal-activity.f.msg | fe:data/intakeRecords.ts "joined: row.msg?.joinedFrom" · fe:data/intakeRecords.ts "channel: row.msg.channel" | yes |
| t.05 | A channel the screen cannot name (only outlook, teams, slack, salesforce and gmail have names) gives the label "Joined from another thread". | legal-request.join-channel-ask.r.what-the-joined-line-is | fe:clavia/intake/joinedAsk.ts "'Joined from another thread'" · fe:clavia/intake/common.tsx "export const channelByKey" | not-in-book |
| t.06 | No saved automation in backend/ writes msg.joinedFrom or posts "Added to RQ-n" in a second thread: Create Request only stores the thread it is given on the new request, and a grep of backend/entities for joinedFrom finds none. | legal-request.join-channel-ask.r.the-asker-is-told-of-the-join | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "if (p.thread instanceof Map" | yes |
| t.07 | The thread line object declares msg with subject and body only; joinedFrom, channel, liftedTo and liftedNumber are stored as undeclared keys; how msg is filled is settled as the developers' call (q.legal-activity-msg-writer). | legal-activity.f.msg | be:entities/ENTITY_TYPE/legal_activity_5.json "\"title\": \"Message\"," | yes |
| t.08 | The screen half of the join is in the code on this branch (the joined label), while the action page says the join is not built yet (`ours: no-code-yet`). | legal-request.join-channel-ask | fe:clavia/intake/RequestPage.tsx "Under a second ask Clavia joined to this request" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the 6 json paths of touched.json (contact.crmId, deal.ownerUserId, deal.crmId, dealTeam[].userId, submitter.userId, templateIds[]) hold no join; grep of fe and be for joinedFrom, liftedTo inside legal_activity.msg | 1 |
| used-by | grep of backend/entities and app/src for a used-by edge or reverse list naming a joined line or the first request: none | 0 |
| history | the joined lines are themselves thread lines (legal-request.history.activity); grep for any other history row the join writes: none in the exports | 0 |
| timer | grep of backend/entities for a schedule or timer that reads legal_request open status for a join window: none | 0 |
| shared-code | grep of app/src for joinedLabel and channelByKey users | 1 |
| copy | grep for a copy or duplicate of a request or line that carries msg.joinedFrom: none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-activity | the second thread's channel | `msg.joinedFrom`, `msg.channel` | the joined mark lives only in undeclared keys of msg; a writer that drops them loses the label and Lift out; the 6 legal-request json paths (contact.crmId, deal.ownerUserId, deal.crmId, dealTeam[].userId, submitter.userId, templateIds[]) are untouched by the join | legal-activity.f.msg | fe:data/intakeRecords.ts "joined: row.msg?.joinedFrom" |
| h.02 | shared-code | the joined label | the channel logo of a line | `CHANNEL` map in common.tsx | the label names a channel only through the same 5-key map the line's logo uses; jira, servicenow, form, manual and chat asks get an unnamed label | legal-request.join-channel-ask.r.what-the-joined-line-is | fe:clavia/intake/common.tsx "export const channelByKey" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-request.join-channel-ask.r.what-the-joined-line-is | the join is one event line; its example names a line "Joined from a mail"; section 7 says no screen text | the screen adds its own label "Joined from another <channel> thread" under the line marked by msg.joinedFrom | missing-in-book |
| d.02 | t.05 | legal-request.join-channel-ask.r.what-the-joined-line-is | the reply line is marked with the channel it came on | a channel outside the 5 named ones shows "Joined from another thread" | missing-in-book |
| d.03 | t.08 | legal-request.join-channel-ask | not built yet (`ours: no-code-yet`) | the screen half (the joined label) is built on this branch; the backend half is not in the exports | wrong-fact |

## 7. Already true?
Answer: no
- The join itself is not in the code this repo holds: Create Request makes a new request every time and looks for no open request first (t.01, t.02), and nothing posts "Added to RQ-n" (t.06). Only the screen half, the label on a joined line, is built (t.03, t.08).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The join automations (the lookup before raising, the reply line and event line in one call, the "Added to RQ-n" reply) live in unify-apps/uacode PR #64622, on QA only, and are not in backend/ exports. Nothing about them can be checked here; they must be exported to backend/entities, linked to the solution and read before write-back. | no | t.02, t.06 |
| o.02 | Which line carries msg.joinedFrom (the asker's reply line or the event line), and what words the event line holds next to the screen's own label, cannot be read from this repo's code. | no | t.03, t.05 |
| o.03 | Two asks from one person at the same moment: q.legal-request-channel-two-asks-at-once is still open (engineering), and no code here serialises the raising per asker. | no | t.01 |
