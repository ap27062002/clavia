---
id: tasks.legal-activity-messages-column
kind: tasks
slice: slice.legal-activity-messages-column
change: chg.2026-11-10.legal-activity-messages-column
planned_by: lb-326
status: draft
---

# Tasks: slice.legal-activity-messages-column

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-requester-view | features.md row whose part holds the touched action |
| depth | medium | features.md |
| rows to cover | 21 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 17 | section 4 |
| rows to build | 4 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 5 | medium depth |
| range | 2 to 8 | weigh.py, the size sum in SKILL.md |
| first range | 2 to 20 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src | page | the reply grouping moves into `groupAnswers`, with tests; the requester view uses it | fe:clavia/intake/requesterFeed.ts "export function groupAnswers<L extends { id: string; reply_to?: string }>(" | fe |
| automation: Legal Intake \| List Activity (gated) | automation | the v5 the app relies on is not saved in backend/ (f.list-activity-gated-v5-not-exported): its export and feature doc are owed | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json "never comments, internal notes, emails or Clavia lines" | 6ae7293a2d67f044dba61625 |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-activity.legal-intake-add-note~legal-activity.l.request  (cases.md)
     legal-activity.legal-intake-add-note~legal-activity.l.who  (cases.md)
     legal-activity.legal-intake-add-note~legal-activity.l.document  (cases.md)
     legal-activity.legal-intake-add-note.k.reply-to-a-gone-line  (cases.md)
     legal-activity.legal-intake-add-note~legal-activity.history.thread  (cases.md)
     legal-activity.legal-intake-add-note~legal-request.history.activity  (cases.md)
     legal-activity.legal-intake-add-note.k.who-sees-a-reply  (cases.md)
     legal-activity.legal-intake-add-note.k.junior-senior-split  (cases.md)
     legal-activity.legal-intake-add-note.k.reply-to-not-in-book  (cases.md)
     legal-activity.legal-intake-add-note.k.legal-preview  (cases.md)
     legal-activity.legal-intake-add-note.k.clavia-for-the-reader  (cases.md)
     legal-activity.legal-intake-add-note.k.answer-chains  (cases.md)
     legal-activity.legal-intake-add-note.k.refused-reply-keeps-words  (cases.md)
     legal-activity.legal-intake-add-note.k.lines-before-lb-318  (cases.md)
     legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags  (chg.md changed)
     legal-activity.r.a-tagged-reply-moves-nothing  (chg.md changed)
     legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names  (chg.md changed)
     legal-request.r.roles-widen-who-may-read  (dec.2026-11-01.teams-and-roles-decide-visibility)
     legal-request.r.a-junior-reports-to-one-named-senior  (dec.2026-11-01.teams-and-roles-decide-visibility)
     legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags  (dec.2026-11-01.teams-and-roles-decide-visibility)
     legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them  (dec.2026-11-01.teams-and-roles-decide-visibility)
     PROOFS. Each one goes in exactly one test task.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:answers-grouped-in-one-tested-helper | every answer is drawn under the first line of its chain, an answer whose line is off screen keeps its own place, and the grouping lives in one tested helper (searched: reply_to and answers in app/src/clavia/intake; none did it outside RequesterPortal) | frontend | code-app: app/src | legal-activity.legal-intake-add-note.k.answer-chains, legal-activity.legal-intake-add-note.k.reply-to-a-gone-line, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | requesterFeed.test.ts "groupAnswers" | none | page | ua:code-app-agent | the list reads 50 lines a page and at most 100 a call (ACTIVITY_READ_MAX 100); an answer on another page keeps its own place | none |
| task:reaches-viewer-cases | the vitest cases say who a line reaches: a line that names the reader, their own answer, Clavia's answer written for them, and a line written before LB-318 read by its stored mentions | test | test: reachesViewer and mayAnswerLine cases | legal-activity.legal-intake-add-note.k.clavia-for-the-reader, legal-activity.legal-intake-add-note.k.lines-before-lb-318, legal-activity.legal-intake-add-note.k.legal-preview | intakeRecords.test.ts "the requester view messages a person is shown" | none | test | ua:automation-agent | none: pure functions over rows already read | none |
| task:browser-check-named-reader | in a browser on the test tenant, a lawyer's internal note that names Non-Legal user A shows under A's Messages with a Reply, A's reply is drawn under it and stays internal, and Non-Legal user B on the deal team sees neither | test | test: a named reader sees and answers a note | legal-activity.r.a-tagged-reply-moves-nothing, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, legal-activity.legal-intake-add-note.k.who-sees-a-reply, legal-activity.legal-intake-add-note.k.refused-reply-keeps-words, legal-activity.legal-intake-add-note~legal-activity.l.request, legal-activity.legal-intake-add-note~legal-activity.l.who, legal-activity.legal-intake-add-note~legal-activity.l.document, legal-activity.legal-intake-add-note~legal-activity.history.thread, legal-activity.legal-intake-add-note~legal-request.history.activity, legal-activity.legal-intake-add-note.k.junior-senior-split, legal-activity.legal-intake-add-note.k.reply-to-not-in-book, legal-request.r.roles-widen-who-may-read, legal-request.r.a-junior-reports-to-one-named-senior, legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags, legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them, legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | PR #454 tester's steps 1 to 6 | task:answers-grouped-in-one-tested-helper, task:save-list-activity-v5-export | test | ua:test-author-agent | none: one request, a handful of lines | none |
| task:save-list-activity-v5-export | the List Activity (gated) version the app relies on is saved in backend/entities with its feature doc, so the book's source is on disk | backend | automation: Legal Intake \| List Activity (gated) | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | today.md t.03 re-read against the saved export | none | automation | ua:automation-agent | none: no read limit changes | none |

**Proofs owed (S4).** `<book>/proofs.md` has no agreed row for feat.intake-requester-view's rules, so plan-tasks
P03 and P20 stay blocking: each task names the vitest case or browser check that proves it today, and the
proofs step (`write-proofs` for feat.intake-requester-view, with its fresh review) must write and agree the book
rows before S6. Of the four tasks, task:answers-grouped-in-one-tested-helper and task:reaches-viewer-cases ship
in PR #454; task:browser-check-named-reader is owed to QA with two Non-Legal test users; task:save-list-activity-v5-export
is owed to the backend.

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-activity.legal-intake-add-note.k.who-sees-a-reply | the code already keeps a reply as internal as its note and shows it outside legal only to its writer; the PM's answer to q.legal-activity-who-sees-a-reply-to-a-named-line may change it | fe:data/intakeRecords.ts "return wrote && !!a.reply_to" | a reply from a named reader to an internal note that names two people | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note.k.legal-preview | the code already gives legal previewing the view the submitter's lines and no Reply | fe:clavia/intake/RequesterPortal.tsx "const viewerId = isLegal ? r?.submitter_user_id : meId" | a lawyer opening the requester view | task:reaches-viewer-cases |
| legal-activity.legal-intake-add-note.k.clavia-for-the-reader | the code already counts Clavia's answer for the reader as theirs | fe:data/intakeRecords.ts "who_for_user_id: row.who?.onBehalfOf?.userId," | intakeRecords.test.ts with an onBehalfOf answer | task:reaches-viewer-cases |
| legal-activity.legal-intake-add-note.k.refused-reply-keeps-words | the code already keeps the words and says why on a refused or failed reply | fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })" | a reply to a line that does not name the sender | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note.k.lines-before-lb-318 | the code already reads old lines by their stored mentions; the PM's answer to q.legal-activity-notes-before-lb-318-reach-the-named may change it | fe:data/intakeRecords.ts "return (a.mentions ?? []).some((m) => !!m.user_id && String(m.user_id) === String(userId))" | a note written before LB-318 that names the reader by user id | task:reaches-viewer-cases |
| legal-activity.r.a-tagged-reply-moves-nothing | the code already lands the reply on its line and moves nothing else | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "boolean open = replyTo ? toLine.internal == false : reply" | a Reply sent while the request waits on the requester | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note~legal-activity.l.request | the code already writes a reply on the same request as its line | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" | a Reply sent from the requester view | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note~legal-activity.l.who | the code already copies the author onto every line | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" | a Reply sent from the requester view | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note~legal-activity.l.document | the Reply sends no document | fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })" | a Reply sent from the requester view | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note~legal-activity.history.thread | a reply is one thread line, written as any other | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" | a Reply sent from the requester view | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note~legal-request.history.activity | the request's activity gets the reply's line as any post | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "Map a = [requestId: str(p.id), who: actorFor(str(p.id))" | a Reply sent from the requester view | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note.k.junior-senior-split | kept as today: the split is the decided target and stays unbuilt, since no store holds it | see legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | two Non-Legal users named in one note | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note.k.reply-to-not-in-book | nothing changes: the miss is written down as f.legal-activity-reply-to-is-not-in-the-book for write-prd | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "if (replyTo) a.replyTo = replyTo" | a Reply sent from the requester view | task:browser-check-named-reader |
| legal-request.r.roles-widen-who-may-read | out of this slice: a row of the decision this slice cites, not one it touches | see legal-request.r.roles-widen-who-may-read | none: not touched | task:browser-check-named-reader |
| legal-request.r.a-junior-reports-to-one-named-senior | out of this slice: a row of the decision this slice cites, not one it touches | see legal-request.r.a-junior-reports-to-one-named-senior | none: not touched | task:browser-check-named-reader |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | out of this slice: comments, not activity lines | see legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | none: not touched | task:browser-check-named-reader |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | out of this slice: legal's note box, unchanged | see legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | none: not touched | task:browser-check-named-reader |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 100 | fe:data/intakeRecords.ts:2410 | unknown | task:answers-grouped-in-one-tested-helper |
| 200 | fe:data/intakeRecords.ts:2638 | unknown | left out: a read this slice neither changes nor depends on |
| 200 | fe:data/intakeRecords.ts:2647 | unknown | left out: a read this slice neither changes nor depends on |
| 100 | fe:data/intakeRecords.ts:2716 | unknown | left out: a read this slice neither changes nor depends on |
| 200 | fe:data/bindings.ts:113 | unknown | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:814 | legal_request | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:914 | legal_template | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:784 | legal_document | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:839 | legal_activity | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:894 | legal_comment | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json:1002 | legal_document | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json:1096 | legal_comment | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json:2635 | legal_activity | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json:445 | legal_comment | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json:939 | legal_document | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json:1169 | legal_document | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:482 | legal_document | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:579 | e_artifact_detail | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:567 | OBJ_lb_counterparty | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:620 | OBJ_lb_contract | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1061 | OBJ_lb_contract | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1344 | legal_document | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1393 | OBJ_lb_request_document | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1445 | OBJ_lb_document_version | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1041 | OBJ_lb_request_document | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1388 | OBJ_lb_playbook_clause | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1447 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1759 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:769 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1012 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1106 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1171 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1219 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json:695 | OBJ_lb_contract_review_clause | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1334 | legal_activity | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1383 | legal_document | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1747 | legal_document | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2304 | legal_activity | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2557 | legal_activity | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2882 | legal_activity | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2931 | legal_document | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3547 | legal_activity | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3596 | legal_document | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json:604 | legal_document | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json:831 | OBJ_lb_routing_rule | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1060 | legal_request | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1131 | legal_activity | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1174 | legal_document | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:829 | legal_activity | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:651 | OBJ_lb_contract | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:854 | legal_document | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1047 | legal_activity | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1090 | legal_comment | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1180 | legal_comment | left out: a read this slice neither changes nor depends on |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1223 | legal_document | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1307 | legal_document | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1356 | legal_comment | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json:1150 | legal_document | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1032 | e_asset | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1243 | e_asset | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1895 | legal_comment | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:2182 | unknown | left out: a read this slice neither changes nor depends on |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:2878 | legal_comment | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json:562 | unknown | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:501 | legal_document | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:813 | legal_email | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1464 | legal_email | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1535 | legal_email | left out: a read this slice neither changes nor depends on |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:708 | legal_document | left out: a read this slice neither changes nor depends on |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:763 | legal_activity | left out: a read this slice neither changes nor depends on |
| 100 | be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json:452 | legal_activity | left out: a read this slice neither changes nor depends on |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
