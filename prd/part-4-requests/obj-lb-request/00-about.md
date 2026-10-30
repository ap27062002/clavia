---
id: obj-lb-request
kind: thing
title: Request
part: part-4-requests
features: [feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view]
stored_as: OBJ_lb_request
parent: none
held_by: []
runs: yes
status: removed
old_ids: [obj-lb-request.r.history-keeps-a-name-until-erasure, obj-lb-request.x.names-erased-at-the-end, obj-lb-request.keep.until-the-period-ends, obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.x.free-text-masked-names-stay]
---

# Request

## 1. What it is
**Read this first: nothing on this page has been deleted.** The object is still in the repo, at
the same version every row below quotes (`be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:6 "version"`,
which reads 2), and so are all five automations that write it. One thing changed, and only one: the
Intake screens stopped reading this object. They read `legal_request` through an adapter now
(`fe:data/intakeRecords.ts:5 "LB-72: requests, their activity and their documents are read from the agent team"`)
and write through the `Legal Intake | …` set
(`fe:data/intakeActions.ts:3 "LB-72: Intake writes go to the agent team"`). Deleting the old
automations is a separate ticket that has not run
(`fe:data/automationTypes.ts:35 "the Legal Intake set and LB-74 deletes them"`).

So `status: removed` here means **this is not the record Intake keeps now** — not "these files are
gone". Somebody who greps the repo will find `OBJ_lb_request_2.json` exactly where this page says it
is. That is expected and is not the book being out of date. What Intake keeps now is on the
`legal-request` pages, under chg.2026-10-29.intake-moves-to-legal-objects.

Rules below that still read `status: decided` are not descriptions of this layer: they are what a
person decided the product owes, and a refactor does not unmake that. Each outlives the object and is
owed a new id under the `legal_*` action that now holds its subject; until those are written these
rows are the book's only statement of them.

What this row held, while Intake kept it: one ask from the business to legal, with a number people
said out loud, a stage, an owner, a due date and a status. Every Intake screen read this row until
2026-10-29, and the five intake automations were the only things that ever wrote it. Its documents,
its activity thread and its approvals were separate records pointing back at it. What a request is
now, rather than what it was stored in here, is the `legal-request` page.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-request.f.request-key | request number | `request_key` | text | yes | no | n/a: it is this record's own key, not a pointer | the handle people say out loud, shaped RQ-nnnn; the create automation decides it | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:76 "request_key" |
| obj-lb-request.f.title | request | `title` | text | yes | no | n/a: not an id | what the ask is called on the list and in the header | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:87 "nameField" |
| obj-lb-request.f.type | type | `type` | choice | yes | no | n/a: not an id | which kind of work it is; the closed list is on [kinds-request-type.md](../kinds-request-type.md) | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:91 "type" |
| obj-lb-request.f.pipeline | pipeline | `pipeline` | choice | yes | no | n/a: not an id | which stage ladder the work walks; one of draft, review, advice, notice, sign | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:126 "pipeline" |
| obj-lb-request.f.stage | stage | `stage` | choice | yes | no | n/a: not an id | how far the work has got along its ladder; the object titles this field Status, which [word.stage](../../part-0-front/glossary.md) keeps apart from the status field below | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:154 "stage" |
| obj-lb-request.f.stage-index | stage index | `stage_index` | number | yes | no | n/a: not an id | where the stage sits in its own ladder, counted from zero | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:197 "stage_index" |
| obj-lb-request.f.status | request status | `status` | choice | yes | no | n/a: not an id | where the ask stands for legal; one of new, progress, waiting, done | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:203 "status" |
| obj-lb-request.f.counterparty | counterparty | `counterparty` | id | no | no | obj-lb-request.l.counterparty | the other side of the deal, as a counterparty key | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:226 "counterparty" |
| obj-lb-request.f.deal | deal | `deal` | id | no | no | obj-lb-request.l.deal | the sales deal the ask belongs to, as a deal key | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:234 "deal" |
| obj-lb-request.f.address | registered office | `address` | text | no | yes | n/a: not an id | an address typed over the one the counterparty record carries | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:242 "address" |
| obj-lb-request.f.team | from | `team` | choice | no | no | n/a: not an id | which part of the business asked; one of sales, procurement, partnerships, marketing, finance, product, people | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:247 "team" |
| obj-lb-request.f.submitter | submitted by | `submitter` | id | yes | yes | obj-lb-request.l.submitter | the member row of the person who asked | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:282 "submitter" |
| obj-lb-request.f.assignee | assigned to | `assignee` | id | no | yes | obj-lb-request.l.assignee | the member row of the lawyer it sits with; empty means nobody has it | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:290 "assignee" |
| obj-lb-request.f.due | due date | `due` | date | yes | no | n/a: not an id | when legal must be finished, kept as epoch milliseconds | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:299 "due" |
| obj-lb-request.f.created-at | created on | `created_at` | date | yes | no | n/a: not an id | when the row was made | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:306 "created_at" |
| obj-lb-request.f.updated-at | updated | `updated_at` | date | no | no | n/a: not an id | when an automation last wrote to the row | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:313 "updated_at" |
| obj-lb-request.f.urgent | urgent | `urgent` | bool | no | no | n/a: not an id | true shows the priority as Urgent and shortens the first due date to one working day | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:320 "urgent" |
| obj-lb-request.f.detail | what was asked | `detail` | text | no | yes | n/a: not an id | the words the person who asked wrote, kept as free text for ever and never masked, under dec.2026-10-29.nothing-is-masked-access-is-the-protection | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:325 "detail" |
| obj-lb-request.f.source | source | `source` | choice | no | no | n/a: not an id | which channel the ask arrived on; the closed list is on [kinds-request-source.md](../kinds-request-source.md) | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:331 "source" |
| obj-lb-request.f.source-where | channel or mailbox | `source_where` | text | no | no | n/a: not an id | the one channel, mailbox or deal inside that source | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:370 "source_where" |
| obj-lb-request.f.template-key | template | `template_key` | text | no | no | n/a: a template key, and Templates has no thing page in this book yet | the template the first draft comes from | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:375 "template_key" |
| obj-lb-request.f.template-keys | templates | `template_keys` | list | no | no | n/a: template keys, and Templates has no thing page in this book yet | every template ticked on the form | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:380 "template_keys" |
| obj-lb-request.f.starts-from | starts from | `starts_from` | text | no | no | n/a: not an id | which earlier document this one starts from, in words | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:388 "starts_from" |
| obj-lb-request.f.paper | paper | `paper` | choice | no | no | n/a: not an id | whose template the document is on; one of ours, theirs | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:392 "paper" |
| obj-lb-request.f.purpose | purpose | `purpose` | text | no | no | n/a: not an id | what the document is for, in one line | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:407 "purpose" |
| obj-lb-request.f.governing-law | governing law | `governing_law` | text | no | no | n/a: not an id | a law typed over the one the counterparty record carries | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:411 "governing_law" |
| obj-lb-request.f.followed | following | `followed` | bool | no | no | n/a: not an id | true means somebody wants updates about it; nothing on any screen writes it today, and dec.2026-10-28.follower-is-a-person-row supersedes it: a follower becomes a row of its own, one per person per request, so no rule in this book writes this field again | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:416 "followed" |
| obj-lb-request.f.waiting-on | waiting on | `waiting_on` | choice | no | no | n/a: not an id | which side the work is sitting with while the status is waiting; one of requester, legal | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:420 "waiting_on" |
| obj-lb-request.f.resolved-by-clavia | resolved by Clavia | `resolved_by_clavia` | bool | no | no | n/a: not an id | true when Clavia finished the ask with no lawyer looking | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:436 "resolved_by_clavia" |
| obj-lb-request.f.handling | handled by | `handling` | choice | no | no | n/a: not an id | how much Clavia does alone; one of clavia, first, lawyer | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:440 "handling" |
| obj-lb-request.f.rule | routing rule | `rule` | id | no | no | obj-lb-request.l.rule | the routing rule that decided the owner, the handling and the due date | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:459 "rule" |
| obj-lb-request.f.triaged | triaged | `triaged` | bool | no | no | n/a: not an id | true once the routing rules have been run over it, whether or not one fitted | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:467 "triaged" |
| obj-lb-request.f.split-ids | split from one email with | `split_ids` | json | no | no | obj-lb-request.l.split-from | declared for the request numbers of other asks split out of the same message. Nothing writes it and nothing will: obj-lb-request.r.one-message-is-one-request settles that a message is never split, so the column has no use | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:471 "split_ids" |
| obj-lb-request.f.ai-summary-intro | AI summary | `ai_summary_intro` | text | no | yes | n/a: not an id | Clavia's paragraph about who needs what and why, which names the people it is about | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:479 "ai_summary_intro" |
| obj-lb-request.f.ai-summary-points | AI summary points | `ai_summary_points` | list | no | yes | n/a: not an id | the bullets under that paragraph, which also name the people it is about | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:484 "ai_summary_points" |
| obj-lb-request.f.approvals-requested-at | approvals requested at | `approvals_requested_at` | date | no | no | n/a: not an id | when approval was last asked for | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:499 "approvals_requested_at" |
| obj-lb-request.f.approvals-requested-on | approvals requested on version | `approvals_requested_on` | number | no | no | n/a: not an id | which document version approval was asked for | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:505 "approvals_requested_on" |
| obj-lb-request.f.sign-order | signing order | `sign_order` | choice | no | no | n/a: not an id | whether the signers sign in turn or in any order; one of in_order, any_order | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:509 "sign_order" |
| obj-lb-request.f.signature-sent-at | sent for signature at | `signature_sent_at` | date | no | no | n/a: not an id | when the document went out to be signed | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:524 "signature_sent_at" |
| obj-lb-request.f.signature-cc | signature copy to | `signature_cc` | list | no | yes | n/a: not an id | the people copied on the signature request | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:530 "signature_cc" |
| obj-lb-request.f.source-json | source JSON | `source_json` | text | no | yes | n/a: not an id | the whole seeded state of one request, copied in as it stood, people and messages included | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:537 "source_json" |
| obj-lb-request.f.missing-details | missing details | `missing_details` | list | no | no | n/a: not an id | the workspace's own labels for what the checklist still wants, kept word for word | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:543 "missing_details" |
| obj-lb-request.f.overdue-notified-at | overdue notified | `overdue_notified_at` | date | no | no | n/a: not an id | when somebody was last told it is late | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:550 "overdue_notified_at" |
| obj-lb-request.f.completed-at | completed | `completed_at` | date | no | no | n/a: not an id | when the status last became done | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:556 "completed_at" |
| obj-lb-request.f.thread-ref | thread reference | `thread_ref` | json | no | no | obj-lb-request.l.thread · obj-lb-request.l.thread-message | where to answer the person who asked: the channel, the thread, the one message, a link and the address it came from | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:562 "thread_ref" |
| obj-lb-request.f.due-asked-for | date asked for | `due_asked_for`, a column the object does not declare yet | date | no | no | n/a: not an id | the date the person who asked actually named, resolved to a working day at submission and kept whatever the matched rule's floor then sets, so the record shows both what was asked for and what was set. A target: nothing stores it today, which is why the stored date's real origin could not be read off due_source | pm:answers.md:35 "keep the date the requester actually asked for, always, in a field of its own beside the stored one" |
| obj-lb-request.f.due-source | due source | `due_source` | choice | no | no | n/a: not an id | which of three things set the due date, except that it records the requester whenever the person asked for one even if the matched rule's floor overrode their date; the closed list is on [kinds-request-due-source.md](../kinds-request-due-source.md), and q.obj-lb-request-due-source-hides-the-real-origin asks how the stored date's real origin should be recorded | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:584 "due_source" |

## 3. States
Two stored fields hold states. `status` says where the ask stands for legal; `stage` says how far the work has got along its pipeline. A request is always in one of each. The status is guarded by a table of allowed moves. The stage is guarded only by its own ladder, which is why no stage row below is final.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| obj-lb-request.s.new | New | nobody in legal has started on it | `status = new` | obj-lb-request.lb-intake-create-request | obj-lb-request.lb-intake-change-status | no | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:900 "status: 'new'" |
| obj-lb-request.s.in-progress | In progress | somebody in legal is working on it | `status = progress` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'new': ['progress']" |
| obj-lb-request.s.waiting | Waiting | legal is held up on somebody else | `status = waiting` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'progress': ['waiting', 'done']" |
| obj-lb-request.s.done | Done | legal has finished with it | `status = done` | obj-lb-request.lb-intake-change-status | n/a: the allowed moves give Done no onward move at all, and q.obj-lb-request-reopen-a-done-request settled that this is right and that the Reopen item comes off the row menu | yes | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'done': []]" |
| obj-lb-request.s.cancelled | Cancelled | the ask was dropped without being finished. A target: q.obj-lb-request-cancelled-stored settled that the value is to be added and reachable from New, In progress and Waiting but not from Done, and the object declares no such value yet | `status = cancelled`, a value the object does not declare yet | obj-lb-request.lb-intake-change-status | n/a: a cancelled request is not reopened, as with Done | yes | pm:answers.md:14 "allow it from New, In progress and Waiting but not from Done" |
| obj-lb-request.s.stage-intake | Intake | the ask has arrived and nothing has been drafted | `stage = intake` | obj-lb-request.lb-intake-create-request | obj-lb-request.lb-intake-change-status | no | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:900 "stage: 'intake'" |
| obj-lb-request.s.stage-drafting | Drafting | a first document is being written | `stage = drafting` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:164 "drafting" |
| obj-lb-request.s.stage-review | Review | the other side's document is being read | `stage = review` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:168 "review" |
| obj-lb-request.s.stage-research | Research | an advice ask is being looked into | `stage = research` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:172 "research" |
| obj-lb-request.s.stage-negotiation | Negotiation | the two sides are trading changes | `stage = negotiation` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:176 "negotiation" |
| obj-lb-request.s.stage-signing | Signing | the document is out to be signed | `stage = signing` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:180 "signing" |
| obj-lb-request.s.stage-notice-sent | Notice Sent | a termination notice has gone out; the last rung of the notice ladder, which does not stop a request being sent back down it, as obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards says, and which obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time makes final | `stage = notice_sent` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no today, yes once the stage guard is built | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:184 "notice_sent" |
| obj-lb-request.s.stage-answered | Answered | an advice ask has been answered; the last rung of the advice ladder, which does not stop a request being sent back down it, as obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards says, and which obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time makes final | `stage = answered` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no today, yes once the stage guard is built | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:188 "answered" |
| obj-lb-request.s.stage-signed | Signed | the document is signed by every side; the last rung of the draft, review and sign ladders, which does not stop a request being sent back down one, as obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards says, and which obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time makes final | `stage = signed` | obj-lb-request.lb-intake-change-status | obj-lb-request.lb-intake-change-status | no today, yes once the stage guard is built | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:192 "signed" |

## 4. Part-way states
A request holds the person who asked part way through: while the status is Waiting, `waiting_on` says which side the work is sitting with, and the requester view turns that into words they read.

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| obj-lb-request.s.waiting-for-requester | Waiting on the requester | `waiting_on = requester` | obj-lb-request.lb-intake-change-status, when it is told waiting_on requester | obj-lb-request.lb-intake-change-status, when the status leaves Waiting | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:427 "requester" |
| obj-lb-request.s.waiting-for-legal | Waiting on legal | `waiting_on = legal` | obj-lb-request.lb-intake-change-status, when it is told waiting_on legal | obj-lb-request.lb-intake-change-status, when the status leaves Waiting | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:431 "legal" |

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a request. The two waits above are the request's own, and the one action that writes them, obj-lb-request.lb-intake-change-status, names them in its part-way table.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-request.l.counterparty | n/a: the other side of the deal, stored in `OBJ_lb_counterparty`, whose thing page is not written this run | `counterparty` | one | nothing | id only | n/a: counterparties have no delete action in the inventory, and nothing in Intake removes one | n/a: counterparties have no archive | n/a: counterparties are never merged | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:230 "foreignKey" |
| obj-lb-request.l.deal | n/a: the sales deal, stored in `OBJ_lb_deal`, whose thing page is not written this run | `deal` | one | nothing | id only | n/a: deals arrive from Salesforce, and nothing in this app deletes one | n/a: deals have no archive | n/a: deals are never merged | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:234 "deal" |
| obj-lb-request.l.submitter | n/a: a member of the team, stored in `OBJ_lb_member`, whose thing page is not written this run | `submitter` | one | nothing | id only | n/a: members are Settings records, and nothing in Intake deletes one | n/a: members have no archive | n/a: members are never merged | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:282 "submitter" |
| obj-lb-request.l.assignee | n/a: a member of the team, stored in `OBJ_lb_member`, whose thing page is not written this run | `assignee` | one | nothing | id only | n/a: members are Settings records, and nothing in Intake deletes one | n/a: members have no archive | n/a: members are never merged | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:290 "assignee" |
| obj-lb-request.l.rule | n/a: one routing rule, stored in `OBJ_lb_routing_rule`, whose thing page is not written this run | `rule` | one | nothing | id only | n/a: routing rules are Settings records, and the Routing rules page is not written this run | n/a: routing rules are switched off rather than archived | n/a: routing rules are never merged | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:459 "rule" |
| obj-lb-request.l.split-from | n/a: nothing is on the other end. The column was declared for request numbers of asks split out of one message, and q.intake-split-ids-target settled that a message is never split, so there is nothing for it to name | `split_ids[]` | many | nothing | id only | n/a: the column names no request, so no request's delete reaches it | n/a: the column names no request | n/a: the column names no request | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:471 "split_ids" |
| obj-lb-request.l.thread | n/a: an outside handle, kept to reply back into the same thread, and not a record of this app | `thread_ref.thread_id` | one | nothing | id only | n/a: nothing in this app deletes a thread in Slack or a mailbox | n/a: an outside thread has no archive in this app | n/a: an outside thread is never merged by this app | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:570 "thread_id" |
| obj-lb-request.l.thread-message | n/a: an outside handle, kept to reply to the one message, and not a record of this app | `thread_ref.message_id` | one | nothing | id only | n/a: nothing in this app deletes a message in Slack or a mailbox | n/a: an outside message has no archive in this app | n/a: an outside message is never merged by this app | n/a: requests are never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:573 "message_id" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add a stakeholder to a request](../../answers/obj-lb-request-add-stakeholder.md), [Give a request to a lawyer](../../answers/obj-lb-request-assign.md), [Delete a request](../../answers/obj-lb-request-delete.md), [Follow a request](../../answers/obj-lb-request-follow.md), [Move a request's status or stage](../../answers/obj-lb-request-lb-intake-change-status.md), [Check what a request is still missing](../../answers/obj-lb-request-lb-intake-check-details.md), [Submit a request](../../answers/obj-lb-request-lb-intake-create-request.md), [Run the routing rules over a request](../../answers/obj-lb-request-lb-intake-route-request.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| obj-lb-request-activity.l.request | [obj-lb-request-activity](../obj-lb-request-activity/00-about.md) | id only | cascade obj-lb-request.delete.r.takes-the-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no inventory action merges one |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-request-activity.lb-intake-post-activity (Post a reply, a comment or an internal note on a request) | obj-lb-request-activity.l.request | keep | the request keeps every row already on its timeline and gains one more; the run then moves the request's own updated moment forward, and changes nothing else about it | obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row | [open](../../answers/obj-lb-request-activity-lb-intake-post-activity.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Status kind on Request activity kinds (`kind.obj-lb-request-activity-kind.status`) | obj-lb-request.lb-intake-change-status | [open](../../answers/obj-lb-request-lb-intake-change-status.md) |
| Clavia (agent) (`actor.clavia`) | obj-lb-request.lb-intake-change-status | [open](../../answers/obj-lb-request-lb-intake-change-status.md) |
| the Requester gave a date, whether or not the date stored is theirs kind on Where a due date came from (`kind.obj-lb-request-due-source.requester`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Advice kind on Request types (`kind.obj-lb-request-type.advice`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Contract review kind on Request types (`kind.obj-lb-request-type.contract-review`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Drafting kind on Request types (`kind.obj-lb-request-type.drafting`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the NDA kind on Request types (`kind.obj-lb-request-type.nda`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Privacy kind on Request types (`kind.obj-lb-request-type.privacy`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Signature kind on Request types (`kind.obj-lb-request-type.signature`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Termination kind on Request types (`kind.obj-lb-request-type.termination`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| Clavia (agent) (`actor.clavia`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the action Submit a request (`obj-lb-request.lb-intake-create-request`) | obj-lb-request.lb-intake-check-details | [open](../../answers/obj-lb-request-lb-intake-check-details.md) |
| the Event kind on Request activity kinds (`kind.obj-lb-request-activity-kind.event`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Default, nobody asked kind on Where a due date came from (`kind.obj-lb-request-due-source.default`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Requester gave a date, whether or not the date stored is theirs kind on Where a due date came from (`kind.obj-lb-request-due-source.requester`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Gmail kind on Where an ask arrived from (`kind.obj-lb-request-source.gmail`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Jira kind on Where an ask arrived from (`kind.obj-lb-request-source.jira`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Manual kind on Where an ask arrived from (`kind.obj-lb-request-source.manual`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Outlook kind on Where an ask arrived from (`kind.obj-lb-request-source.outlook`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Salesforce kind on Where an ask arrived from (`kind.obj-lb-request-source.salesforce`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the ServiceNow kind on Where an ask arrived from (`kind.obj-lb-request-source.servicenow`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Slack kind on Where an ask arrived from (`kind.obj-lb-request-source.slack`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Teams kind on Where an ask arrived from (`kind.obj-lb-request-source.teams`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Advice kind on Request types (`kind.obj-lb-request-type.advice`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Contract review kind on Request types (`kind.obj-lb-request-type.contract-review`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Drafting kind on Request types (`kind.obj-lb-request-type.drafting`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the NDA kind on Request types (`kind.obj-lb-request-type.nda`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Privacy kind on Request types (`kind.obj-lb-request-type.privacy`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Signature kind on Request types (`kind.obj-lb-request-type.signature`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Termination kind on Request types (`kind.obj-lb-request-type.termination`) | obj-lb-request.lb-intake-create-request | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| the Assignment kind on Request activity kinds (`kind.obj-lb-request-activity-kind.assign`) | obj-lb-request.lb-intake-route-request | [open](../../answers/obj-lb-request-lb-intake-route-request.md) |
| the Set by a routing rule kind on Where a due date came from (`kind.obj-lb-request-due-source.rule`) | obj-lb-request.lb-intake-route-request | [open](../../answers/obj-lb-request-lb-intake-route-request.md) |
| Clavia (agent) (`actor.clavia`) | obj-lb-request.lb-intake-route-request | [open](../../answers/obj-lb-request-lb-intake-route-request.md) |
| the action Submit a request (`obj-lb-request.lb-intake-create-request`) | obj-lb-request.lb-intake-route-request | [open](../../answers/obj-lb-request-lb-intake-route-request.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-request.c.may-touch | the caller may touch this request | the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB \| intake.*` runs called, and the app no longer calls any of them. `Legal Intake \| Add Note` has since been given the same test in its own words, under LB-84: it reads the request and the team, and refuses without writing when the signed-in person has no member row, or is a requester who did not submit the request. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers | be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_0.json:396 "may not act on it" · fe:data/intakeActions.ts:38 "Nothing here passes an actor" · fe:data/intakeRecords.ts:1055 "if (role === 'admin' \|\| role === 'lawyer') return true" |
| obj-lb-request.c.status-move-allowed | the status move is allowed | New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'done': []" |
| obj-lb-request.c.stage-in-ladder | the stage belongs to this pipeline | the asked-for stage is one of the rungs the request's own pipeline declares, and the pipeline itself is one of the five the ladder table holds; the test is membership only, and asks nothing about which rung the request is on now | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "does not belong to the" |

## 9. Always-true rules

#### obj-lb-request.r.who-may · Creating, moving, routing and posting each resolve who is acting
**The system shall** resolve the acting member from the signed-in platform user before it creates a request, moves its status, routes it or posts on its thread, and refuse without writing when that person has no member row or when obj-lb-request.c.may-touch says they may not touch that request. Checking what is missing is outside this rule; see obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor. What the sources below show is the retired layer doing this, and the app calls none of those runs now: as obj-lb-request.c.may-touch sets out, the layer that replaced them tests authority in two places and nowhere else — LB-84 on the run that posts, and LB-85 on the one read that asks, the requester view (obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking). Creating, moving and routing still resolve nobody. So read this as what the app must do, with the missing test a gap for the developers, and not as a description of code that runs — and in particular do not read LB-85 as having guarded reading: one screen asks, and every lawyer-facing read goes straight to the object.

```rule
id: obj-lb-request.r.who-may
ears: ubiquitous
uses: [obj-lb-request.c.may-touch, obj-lb-request.f.submitter]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.x.no-member-row, obj-lb-request.lb-intake-change-status.x.link-guesser-refused]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:571 "n_mazne.outputs.may_act"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:615 "n_tzhbg.outputs.may_act"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:591 "n_nhjyw.outputs.may_act"
  - be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_0.json:396 "You have no member record in this workspace"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:665 "Refuse without writing anything"
```

```example
id: obj-lb-request.x.no-member-row
rules: [obj-lb-request.r.who-may]
case: who-may
states: []
given:
  - Priya is signed in to the platform and has no row on the legal team
  - request RQ-1052 is New
when: Priya marks RQ-1052 as completed from the list row menu
then:
  - the run refuses and writes nothing
  - RQ-1052 is still New, and its activity thread gains no entry
  - the screen shows the automation's own words, which tell her an administrator must add her to the team
proof: none
```

#### obj-lb-request.r.history-keeps-every-word-for-ever · A history row keeps every word it copied, for ever
**The system shall** keep every personal value the request record itself stores for as long as the request exists, which is for ever — the words the person who asked typed, the address typed over the counterparty's own, the AI summary and its bullets, the seeded source state, and the member keys for the submitter and the assignee — masking none of them at any point and erasing none of them. What the rows of its activity thread keep is obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever. Who may reach the request is the only thing that limits who reads either.

```rule
id: obj-lb-request.r.history-keeps-every-word-for-ever
ears: ubiquitous
uses: [obj-lb-request.f.submitter, obj-lb-request.f.detail]
cases: []
states: []
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [obj-lb-request.x.every-word-stays]
proofs: []
sources:
  - pm:answers.md:36 "nothing is masked at all: masking is the wrong tool and it is dropped"
  - pm:answers.md:34 "nothing takes a name out: it stays"
  - pm:answers.md:26 "a request and its activity thread are kept for ever and nothing sweeps them away"
```

```example
id: obj-lb-request.x.every-word-stays
rules: [obj-lb-request.r.history-keeps-every-word-for-ever]
case: time
states: []
given:
  - RQ-1052 holds the words Ana typed about why she needed the NDA, an address she typed over Northwind's own, an AI summary naming her, and the seeded source state it was imported with
when: RQ-1052 is marked done, and years pass
then:
  - every one of those values is still stored, unchanged and unmasked
  - nothing sweeps the request away at any later date, and no operation blanks any field on it
  - the only thing that would remove any of it is a legal admin deleting the request outright
  - whether a reader sees any of it turns on whether they may reach the request, which is the one protection left
proof: none
```

#### obj-lb-request.r.ids-are-checked-at-the-write · A stored id must point at a row that exists, and any of the five may be empty
**The system shall** refuse a write that stores a counterparty, deal, submitter, assignee or routing-rule key when no row stands behind that key, and **shall** accept any of those five left empty, because a request with no template on the other side's paper, a company kept as plain text because the register lookup matched nothing, a request with no deal and a request nobody owns yet are all ordinary requests that must save.

```rule
id: obj-lb-request.r.ids-are-checked-at-the-write
ears: ubiquitous
uses: [obj-lb-request.l.counterparty, obj-lb-request.l.deal, obj-lb-request.l.submitter, obj-lb-request.l.assignee, obj-lb-request.l.rule]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.x.a-made-up-counterparty-key-is-refused]
proofs: []
sources:
  - pm:answers.md:22 "any of the five may be left empty, but a key that is stored must point at a row that exists or the write is refused"
```

```example
id: obj-lb-request.x.a-made-up-counterparty-key-is-refused
rules: [obj-lb-request.r.ids-are-checked-at-the-write]
case: who-may
states: []
given:
  - no counterparty row exists for the name Tom typed on the form
when: a caller submits the request with a counterparty key composed from what Tom typed
then:
  - the write is refused and no request is stored
  - the same submission with no counterparty key at all is stored, and Tom's typed name is kept in the detail where a person reads it
  - a request with no deal, no template and nobody owning it yet is stored too: an empty column is never the fault, only a key with nothing behind it
proof: none
```

#### obj-lb-request.r.one-message-is-one-request · One message is one request, however many things it asks for
**The system shall** make one request out of one incoming message, whatever number of things that message asks for, and **shall** never split a message into several requests; so the `split_ids` column, declared to hold the numbers of asks split out of one message, is written by nothing and will be written by nothing.

```rule
id: obj-lb-request.r.one-message-is-one-request
ears: ubiquitous
uses: [obj-lb-request.f.split-ids, obj-lb-request.l.split-from]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.x.three-asks-one-request]
proofs: []
sources:
  - pm:answers.md:53 "three asks in one message go into ONE request, not three"
  - pm:answers.md:53 "splitting is not a thing the product does"
```

```example
id: obj-lb-request.x.three-asks-one-request
rules: [obj-lb-request.r.one-message-is-one-request]
case: outside
states: []
given:
  - one email to the legal mailbox asks for an NDA, a contract review and some advice
when: the ask is turned into a request
then:
  - one request is stored, not three, and it carries the whole message in what was asked
  - its split_ids column is empty, as it is on every request, because nothing writes it
  - nobody has to reconcile three request numbers that each name the other two
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | obj-lb-request.lb-intake-create-request | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:308 "LB \| intake.create_request" |
| update | obj-lb-request.lb-intake-change-status | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:276 "LB \| intake.change_status" |
| delete | obj-lb-request.delete | pm:request-2026-10-28.md:91 "Copy Link, and Delete Request" |
| archive | n/a: a request is finished or dropped, never archived; the object declares no archived state and no screen offers one | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:203 "status" |
| restore | n/a: nothing archives a request, so nothing restores one | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:203 "status" |
| move | n/a: a request belongs to a workspace and moves nowhere | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:76 "request_key" |
| copy | n/a: a request is never copied; a second ask is a second request with its own number | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:1266 "RQ-" |
| merge | n/a: requests are never merged, and nothing ever makes two of them out of one message to be merged back; see obj-lb-request.r.one-message-is-one-request | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:471 "split_ids" |
| route | obj-lb-request.lb-intake-route-request | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:243 "LB \| intake.route_request" |
| check what is missing | obj-lb-request.lb-intake-check-details | be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_1.json:147 "LB \| intake.check_details" |
| follow | obj-lb-request.follow | pm:request-2026-10-28.md:38 "Follow (get updates on it)" |
| assign | obj-lb-request.assign | pm:request-2026-10-28.md:90 "An assignee picker that searches" |
| add a stakeholder | obj-lb-request.add-stakeholder | pm:request-2026-10-28.md:96 "The people involved, plus" |

## 11. History rule
Every live intake write puts one row on the request's activity thread, which is its own record and its own page. Three of the four live actions write one; obj-lb-request.lb-intake-check-details writes none.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-request.history.submitted | obj-lb-request.lb-intake-create-request | one activity row of kind.obj-lb-request-activity-kind.event, with the words "submitted this request" | obj-lb-request.f.request-key · obj-lb-request.f.submitter | yes, for ever: the row keeps the submitter key it copied, so the thread still names who asked after the member row has gone, and dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps it there with nothing to mask it and nothing to erase it | for ever | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:1848 "submitted this request" |
| obj-lb-request.history.status-moves | obj-lb-request.lb-intake-change-status | one activity row of kind.obj-lb-request-activity-kind.status, with the move in words, the note the caller typed, and the acting member's own full name | obj-lb-request.f.request-key · obj-lb-request-activity.f.message-body · obj-lb-request-activity.f.who-label | yes, for ever: the row keeps the name it copied and the note typed with it, so the thread reads the same afterwards; under dec.2026-10-29.nothing-is-masked-access-is-the-protection neither is masked at any point | for ever | be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1454 "n_bnjq2.outputs.result.note" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1456 "n_2pkm0.outputs.result.who_label" |
| obj-lb-request.history.routed | obj-lb-request.lb-intake-route-request | one activity row of kind.obj-lb-request-activity-kind.assign, with the rule that fitted and, when the rule named an owner, that owner's full name in the rule text | obj-lb-request.f.request-key · obj-lb-request-activity.f.rule-text | yes, for ever: the row keeps the rule text it copied, with the owner's name composed into the middle of it, where no field marks it; dec.2026-10-29.nothing-is-masked-access-is-the-protection settles that it stays there for ever and that nothing masks it, and settles nothing about composing it in the first place | for ever | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "assigned to ' + nameOf(assignee)" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-request.keep.for-ever | A request and its activity thread are kept for ever, and nothing sweeps either away on a timer. Nothing on either is masked, at completion or at any other time, and nothing is erased: no operation takes a person's name or a typed word out of a row that holds it, and none is to be built for now, so a request to be forgotten cannot be met today. The one erasure that does exist is obj-lb-request.delete, which takes the request, its thread, its documents and their versions at once: with nothing expiring, a legal admin's hand is the whole of it. Because none of it is hidden, the only protection left on any of it is who may reach the request, and dec.2026-10-29.nothing-is-masked-access-is-the-protection sets out that whole position together with the fact that those access checks are not built yet. | duty.intake-keep-request | pm:answers.md:26 "a request and its activity thread are kept for ever and nothing sweeps them away" · pm:answers.md:36 "nothing is masked at all: masking is the wrong tool and it is dropped" · pm:answers.md:34 "nothing takes a name out: it stays" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| obj-lb-request.conflict.history-personal | the create automation copies the submitter key onto the activity row it writes, and the status and routing automations copy a person's full name into the words on theirs, so the thread carries personal values the request itself holds | the book's own rule is that history never copies a personal field, and nothing said these three rows were the exception until dec.2026-10-28.history-keeps-a-name-until-erasure made them one. The erasure went first, and then dec.2026-10-29.nothing-is-masked-access-is-the-protection took the masking too: every name and every word stays, the row lasts for ever, and access is the only thing that limits who reads it | q.obj-lb-request-history-personal | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:1847 "n_sauu2.outputs.result.submitter" |
| obj-lb-request.conflict.counterparty-foreign-key | the object declares the counterparty, deal, submitter, assignee and rule columns as foreign keys | the form that filled them sends no counterparty key at all any more: it now sends the counterparty as the name the person typed, because the request it writes keeps that name as text and not as a lookup, so nothing on a screen exercises the declared foreign key. q.obj-lb-request-counterparty-enforced settled the intent: a key that is stored must point at a row that exists, and all five may be left empty, which obj-lb-request.r.ids-are-checked-at-the-write carries. The `enforced by` cells below still read nothing, because that is what the store does today | q.obj-lb-request-counterparty-enforced | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:230 "foreignKey" · fe:clavia/intake/RequestForm.tsx:149 "the legal request keeps it as text, not as a lookup" · fe:clavia/intake/RequestForm.tsx:175 "counterpartyName: cp.trim()" |

## 14. Open questions

```question
id: q.obj-lb-request-input-while-a-call-runs
blocks: [obj-lb-request.assign.k.input-while-busy, obj-lb-request.follow.k.input-while-busy, obj-lb-request.lb-intake-change-status.k.input-while-busy, obj-lb-request.lb-intake-check-details.k.input-while-busy, obj-lb-request.lb-intake-create-request.k.input-while-busy, obj-lb-request.lb-intake-route-request.k.input-while-busy]
ask: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1888 "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:295 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:814 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:152 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running?
options: [each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice (recommended); the whole record goes dead while any write on it runs, and the screen shows one busy state rather than each control showing its own; new input is held and sent when the call ends, so nothing a person did is lost and nothing is sent twice; nothing changes: a second press starts a second call, and the automations are left to make a repeat harmless]
recommended: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice
default_if_no_answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the Intake screens
status: answered
answer: "each control keeps its own busy state, and every handler tests a flag set before the call starts, so a second press while the call runs is dropped. Decided as a two-way door in dec.2026-10-29.one-call-at-a-time-per-control"
```

```question
id: q.obj-lb-request-another-writer-changes-it-while-open
blocks: [obj-lb-request.assign.k.changed-while-open, obj-lb-request.follow.k.changed-while-open, obj-lb-request.lb-intake-change-status.k.changed-while-open, obj-lb-request.lb-intake-check-details.k.changed-while-open, obj-lb-request.lb-intake-route-request.k.changed-while-open]
ask: A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:207 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:264 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (before LB-127 the hook read `if (statusOf(r) === status) return false`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it?
options: [the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes (recommended); every write that replaces a list is turned into an add or a remove at the server, so a stale copy cannot lose another person's change, and the screen is otherwise left to go stale; the screen follows the record and redraws whenever anybody writes to it, leaving unsaved text alone; nothing changes: a screen goes stale until its own person writes, and a follower lost that way is accepted]
recommended: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes
default_if_no_answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the Intake screens
status: answered
answer: "the write carries what the screen saw and the server refuses it when the stored value moved meanwhile, and the screen then reads the record again. Decided as a two-way door in dec.2026-10-29.a-stale-write-is-refused"
```

```question
id: q.obj-lb-request-reopen-a-done-request
blocks: [obj-lb-request.s.done, obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable, obj-lb-request.lb-intake-change-status.t.reopen]
ask: Done is the end of the allowed moves, so nothing can take a request out of it, while the list row offers Reopen on every request that is not open and the automation holds a branch that clears the finish time on leaving Done. Should a Done request be reopenable?
options: [yes: allow Done to move to In progress, which makes Reopen work and reaches the branch that clears the finish time; no: Done is the end, and Reopen is taken off the row menu; no: Done is the end, and a request that has to be picked up again is a new request linked to the old one]
recommended: yes: allow Done to move to In progress, which makes Reopen work and reaches the branch that clears the finish time
default_if_no_answer: no: Done is the end, and Reopen is taken off the row menu
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: no: Done is the end, and Reopen is taken off the row menu (pm:answers.md:12 "Done is the end, and Reopen is taken off the row menu")
```

```question
id: q.obj-lb-request-embedded-people-kept-for-ever
blocks: [obj-lb-request.keep.for-ever, obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.f.submitter, duty.intake-keep-request]
ask: dec.2026-10-29.kept-for-ever-and-only-free-text-masked was decided when a request pointed at a member and the name on a history row was the only copy of a person anywhere. The code that landed afterwards embeds the person instead. A request now carries the submitter as a map of platform user id, name, email address and team, written at creation; every activity row carries who acted as a map of id and name; and the routing sentence still has the owner's name composed into its words. So the decision's consequence is larger than the facts it was weighed against: it is no longer one name on a history row but a name and an email on every request row and a name on every thread entry, kept for ever, with masking reaching the free text only and no operation removing any of it. Erasing a member row reaches none of the copies, because none of them is a reference. Does the keeping decision stand on these facts?
options: [the keeping decision stands as it is and the wider exposure is accepted knowingly, recorded in plain words on the rows a reader meets rather than softened; the decision is reopened, so a name and an email copied onto a row are masked at completion like free text, which keeps the thread readable by role but not by person; the decision stands for the name and is narrowed for the address, so an email address is masked at completion while a name is kept, on the ground that a name identifies staff acting in their job and an address reaches them personally]
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: answered
answer: the keeping decision stands as it is, and the wider exposure is accepted knowingly (dec.2026-10-29.kept-for-ever-and-only-free-text-masked, pm:answers.md:29 "The wider exposure is accepted and is to be recorded where a reader will meet it, not softened"). So this answer settles that a name and an email on every request row and a name on every thread entry are kept for ever, that only the free text is masked at completion, and that no operation removes any of them. It does not settle how any of it could ever be removed, and it does not make the exposure handled: q.obj-lb-request-member-name-erasure is what is left, and it is harder than it was, because its recommended option reaches neither an email copied onto a request row nor a name on every thread entry.
```

```question
id: q.obj-lb-request-member-name-erasure
blocks: [obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.keep.for-ever, obj-lb-request.history.status-moves, obj-lb-request.history.routed]
ask: A member's name is kept for ever and nothing erases it. The name a status row holds sits in a field of its own, and the name composed into the routing sentence sits inside free words where no field marks it, so a former employee's name is in every request they ever touched and no operation in the book or the code takes it out. Staff have erasure rights of their own, and the only erasure that exists is a legal admin deleting the whole request. How does a member's name leave the record when that member must be erased? This got harder on 2026-10-29, and the recommended option below no longer answers it. People are now copied into the rows rather than pointed at: the request carries the submitter as a map of platform user id, name, email address and team, and every activity row carries who acted as a map of id and name. Building a name at read time from the member record reaches none of that — there is no reference left to build from, the copies are the record, and an email address on every request row is a second kind of personal value the option was never framed against. q.obj-lb-request-embedded-people-kept-for-ever settled that all of it is kept and that the exposure is accepted; it left this question open, and an option that erases anything at all now has to reach a map on a request row, a map on every thread entry and a name inside a sentence.
options: [an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence; stop storing the name and build it at read time from the member record, so erasing the member erases the name everywhere at once; nothing is built: a member who must be erased is met by deleting every request they touched, which takes those requests away from everybody else too]
recommended: stop storing the name and build it at read time from the member record, so erasing the member erases the name everywhere at once
default_if_no_answer: an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence
door: two-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: answered
answer: none of the three: nothing takes a name out and it stays, with no erasure path and none to be built for now, which makes explicit that a request to be forgotten cannot be met today (pm:answers.md:34 "nothing takes a name out: it stays")
```

```question
id: q.obj-lb-request-what-else-is-masked-at-completion
blocks: [obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.keep.for-ever, obj-lb-request.f.source-json, obj-lb-request.f.ai-summary-intro, obj-lb-request.f.address]
ask: The masking is the free text only, named as the words a requester typed and the bodies of messages. The request carries four more personal values the answer does not reach: the address typed over the counterparty's own, the AI summary and its bullets, which name the people the request is about in Clavia's words rather than the requester's, the people copied on a signature request, and the seeded source state, which holds a whole request's people and activity verbatim. Which of those does the masking reach?
options: [all of them: anything personal on the request is masked once it is done, and the named two were examples rather than the list; the typed address and the seeded source state as well, because both hold words a person typed, and not the AI summary, which is the record of what Clavia decided; only the two named, and the other four stay for ever like a member's name]
recommended: all of them: anything personal on the request is masked once it is done, and the named two were examples rather than the list
default_if_no_answer: only the two named, and the other four stay for ever like a member's name
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the three: nothing is masked at all, masking is dropped as the wrong tool, and the access rules are made real instead (dec.2026-10-29.nothing-is-masked-access-is-the-protection, pm:answers.md:36 "masking is the wrong tool and it is dropped")
```

```question
id: q.obj-lb-request-history-personal
blocks: [obj-lb-request.conflict.history-personal, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.rule-text, obj-lb-request-activity.history.timeline, obj-lb-request-activity.conflict.history-personal]
ask: This is the one place the book asks whether a person's name may be stored, and it covers the whole of a request's history: the three history rows on this page and the activity thread's own row, which is the same stored row read from the other side. Three stored places hold a person today. The submitter key is copied onto the row the create automation writes. The acting member's full name is copied into a field of its own on every status row. And the owner's full name is composed into the routing sentence on an assign row, where it is not a field at all but words inside a sentence the automation builds. May a history row keep a person's name, and on what grounds? How long any of it is kept is asked separately, on the goals page.
options: [keep every name as it is stored today, and name the ground for it in the keep rule; store no name anywhere: keep the member key on the row, compose the routing sentence with the owner's key in place of their name, and build both names at read time from the member record; keep the name in its own field, where it can be found and erased, but take it out of the composed routing sentence, so no name is buried in free words; keep every name until the keeping period ends, then erase the names and the composed sentence while leaving the rest of each row readable]
recommended: store no name anywhere: keep the member key on the row, compose the routing sentence with the owner's key in place of their name, and build both names at read time from the member record
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: keep every name until the keeping period ends, then erase the names and the composed sentence while leaving the rest of each row readable (dec.2026-10-28.history-keeps-a-name-until-erasure, pm:answers.md:7 "keep every name until the keeping period ends")
```

```question
id: q.obj-lb-request-counterparty-enforced
blocks: [obj-lb-request.conflict.counterparty-foreign-key, obj-lb-request.l.counterparty]
ask: Should the five id columns on a request be enforced, so a key with no row behind it is refused at the write, or should they stay as they are and the screens keep guarding them?
options: [enforce them at the write, and refuse a key with no row; leave them unenforced and keep the guard on every screen that writes one; leave them unenforced and add a nightly sweep that reports a key with no row]
recommended: enforce them at the write, and refuse a key with no row
default_if_no_answer: leave them unenforced and keep the guard on every screen that writes one
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: any of the five may be left empty, but a key that is stored must point at a row that exists or the write is refused (pm:answers.md:22 "a key that is stored must point at a row that exists or the write is refused")
```

```question
id: q.intake-split-ids-target
blocks: [obj-lb-request.l.split-from]
ask: What do the values in split_ids point at? The field says they are request numbers of asks made from the same message, and nothing in the code reads or writes it, so the target is not shown anywhere.
options: [other requests, by their request number, so the row is a link to this same thing; a separate record for the one incoming message, with the requests hanging off it; nothing stored: a list of numbers kept for a person to read]
recommended: other requests, by their request number, so the row is a link to this same thing
default_if_no_answer: other requests, by their request number, so the row is a link to this same thing
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the three: three asks in one message go into one request, not three, so no message is ever split and the field has nothing to name (pm:answers.md:53 "three asks in one message go into ONE request, not three")
```

```question
id: q.intake-thread-ref-target
blocks: [obj-lb-request.l.thread, obj-lb-request.l.thread-message]
ask: Are the thread and message ids inside thread_ref handles of an outside system only, or does this app keep a record of the incoming thread they could point at?
options: [outside handles only, so the pair is data and not a link into this app; a stored record of the incoming message, held by the Channels part of Settings; both, with the outside handle kept beside a stored record]
recommended: outside handles only, so the pair is data and not a link into this app
default_if_no_answer: outside handles only, so the pair is data and not a link into this app
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: outside handles only: keep the thread and message ids for the one purpose of replying back into the same email thread and the same Slack channel, so the pair is data and not a link into this app (pm:answers.md:54 "the pair is data and not a link into this app")
```

```question
id: q.obj-lb-request-cancelled-stored
blocks: [obj-lb-request.s.cancelled, obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target]
ask: The walkthrough showed Cancelled in the status dropdown. The request object declares four statuses and the word cancel appears nowhere in it, so Cancelled needs a new stored value and a new allowed move. Should it be added, and from which statuses may a request be cancelled?
options: [add it, and allow it from New, In progress and Waiting but not from Done; add it, and allow it from any status including Done; do not add it, and let a dropped ask be marked Done with a note saying why]
recommended: add it, and allow it from New, In progress and Waiting but not from Done
default_if_no_answer: do not add it, and let a dropped ask be marked Done with a note saying why
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: add it, and allow it from New, In progress and Waiting but not from Done (pm:answers.md:14 "allow it from New, In progress and Waiting but not from Done")
```
