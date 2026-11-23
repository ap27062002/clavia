---
id: tasks.legal-request-delete
kind: tasks
slice: slice.legal-request-delete
change: chg.2026-11-24.legal-request-delete-assignee
planned_by: lb-1022-task-planner
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Tasks: slice.legal-request-delete

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-work | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 10 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 2 | section 4 |
| rows to build | 8 | rows to cover minus section 4 |
| proofs | 5 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 8 to 26 | weigh.py, the size sum in SKILL.md |
| first range | 7 to 18 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Intake \| Delete Request | automation | the caller test lets the request's assignee through beside a legal admin, with the book's refusal words (v24, deployed on QA on 2026-11-23); the repo export and the description still say the old gate | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Legal Intake \| Delete Request" | 6ae43df83687116aedfd403d |
| code-app: Legal Brain app | page | the request menu and the Intake list row draw Delete for a legal admin or the request's assignee (commit 274b9388) | fe:clavia/intake/RequestPage.tsx "const mayDelete = isLegalAdmin(signedIn) \|\|" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-request.delete~legal-activity.l.request  (cases.md)
     legal-request.delete~legal-document.l.request  (cases.md)
     legal-request.delete~legal-comment.l.request  (cases.md)
     legal-request.delete~legal-email.l.request  (cases.md)
     legal-request.delete~legal-repository-document.l.request  (cases.md)
     legal-request.delete.k.part-done-by-an-assignee  (cases.md)
     legal-request.delete.k.reassigned-before-the-call  (cases.md)
     legal-request.delete.r.only-a-legal-admin-may-delete  (chg.md changed)
     legal-request.delete.t.menu-item  (chg.md changed)
     legal-request.delete.t.row-item  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased  proves: legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased, legal-request.delete~legal-document.l.request, feat.every-version-editable.scope.history-and-delete
     proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email  proves: legal-request.delete.r.takes-the-thread, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract, legal-email.r.an-email-survives-its-request, legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request, legal-request.delete~legal-email.l.request, feat.every-version-editable.scope.history-and-delete
     proof.eight-cases-at-a-requests-delete  proves: legal-request.delete.r.only-a-legal-admin-may-delete, legal-request.delete.r.takes-the-thread, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract
     proof.deleting-a-request-takes-its-signed-copy-from-the-repository  proves: legal-request.delete.r.also-deletes-the-repository-copy
     proof.an-email-outlives-its-document-and-its-request  proves: legal-email.r.an-email-outlives-its-document, legal-email.r.an-email-survives-its-request
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:delete-request-lets-the-assignee-through | PARTLY BUILT (v24, deployed on QA 2026-11-23, ledger): Legal Intake \| Delete Request lets a signed-in caller through when they are a legal admin (Legal side role and Admin level role from legalAccess) or their user id is the request's assignee, reads the assignee when the call arrives, and refuses anyone else before any write with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted."; NOT BUILT yet, owed by this task: the v24 export saved in backend/entities (one file per item), and its description and gate node comment rewritten to name a legal admin or the assignee | backend | automation: Legal Intake \| Delete Request | legal-request.delete.r.only-a-legal-admin-may-delete, legal-request.delete.k.reassigned-before-the-call | proof.eight-cases-at-a-requests-delete | none | automation | ua:automation-agent | none: the gate reads one settings row and the one request by id; the delete nodes' page of a thousand is out of slice: slice.legal-request-delete-reads-every-row | none |
| task:request-page-shows-delete-to-the-assignee | built (commit 274b9388): in app/src/clavia/intake/RequestPage.tsx, mayDelete is a legal admin or the person the request is assigned to (assignee_user_id equal to followerId of the signed-in person), so Delete Request is drawn for those two and nobody else, with the dialog and words of legal-request.delete.t.menu-item unchanged; callers: mayDelete in app/src: RequestPage.tsx and IntakeListScreen.tsx, each its own | frontend | code-app: Legal Brain app | legal-request.delete.r.only-a-legal-admin-may-delete, legal-request.delete.t.menu-item | proof.eight-cases-at-a-requests-delete | none | page | ua:code-app-agent | none: reads the request the page already holds | none |
| task:intake-list-shows-delete-per-row | built (commit 274b9388): in app/src/clavia/intake/IntakeListScreen.tsx, mayDelete takes the row, so a legal admin sees Delete on every row and anyone else only on rows whose assignee_user_id is their own id; callers: mayDelete in app/src: the row menu of IntakeListScreen.tsx only | frontend | code-app: Legal Brain app | legal-request.delete.r.only-a-legal-admin-may-delete, legal-request.delete.t.row-item | proof.eight-cases-at-a-requests-delete | none | page | ua:code-app-agent | none: reads the rows the list already holds | none |
| task:delete-request-pages-every-delete | NOT BUILT, owed (no ticket yet): Legal Intake \| Delete Request deletes every thread line, document and comment of the request, paging each delete node and the document-comment sweep until a short page instead of one page of 1000, and the recount sees document comments too | backend | automation: Legal Intake \| Delete Request | legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request | proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | task:delete-request-lets-the-assignee-through | automation | ua:automation-agent | paging until a short page replaces the one page of 1000 in each delete node and the sweep | none |
| task:delete-request-takes-the-repository-copy | NOT BUILT, owed by Atlas LB-781 (no slice folder yet): Legal Intake \| Delete Request also deletes the Repository document fetched from the request once signed, found by its envelope and document ids, with its custom fields, import, file and certificate; v24 never reads the Repository table | backend | automation: Legal Intake \| Delete Request | legal-request.delete~legal-repository-document.l.request, legal-request.delete.r.also-deletes-the-repository-copy | proof.deleting-a-request-takes-its-signed-copy-from-the-repository | task:delete-request-pages-every-delete | automation | ua:automation-agent | none: one Repository read by the envelope and document ids of the request's documents | none |
| task:test-eight-cases-at-a-delete-screen | test: with legalAccess set, only the legal admin's row menu offers Delete and only her More actions offers Delete Request, and the dialog and message read as the proof row says | test | test: eight cases at a request's delete, on screen | legal-request.delete.r.only-a-legal-admin-may-delete, legal-request.delete.t.menu-item, legal-request.delete.t.row-item | proof.eight-cases-at-a-requests-delete | task:delete-request-lets-the-assignee-through, task:request-page-shows-delete-to-the-assignee, task:intake-list-shows-delete-per-row | test | ua:test-author-agent | none: one request per case | none |
| task:test-eight-cases-at-a-delete-api | test: each hand delete by someone not allowed is refused with the rule's words and changes nothing; with legalAccess empty or absent every hand delete is refused; the deleted request leaves no row behind | test | test: eight cases at a request's delete, by hand calls | legal-request.delete.r.only-a-legal-admin-may-delete, legal-request.delete.k.reassigned-before-the-call, legal-request.delete.k.part-done-by-an-assignee | proof.eight-cases-at-a-requests-delete | task:delete-request-lets-the-assignee-through, task:request-page-shows-delete-to-the-assignee, task:intake-list-shows-delete-per-row | test | ua:automation-agent | none: one request per case | none |
| task:test-a-request-goes-with-its-thread-screen | test: the request with a contract is refused naming it, the other one's dialog and message read as the proof row says, and it leaves the Intake list | test | test: a request without copies goes with its thread, on screen | legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request | proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | task:delete-request-lets-the-assignee-through, task:delete-request-pages-every-delete | test | ua:test-author-agent | none: two requests | none |
| task:test-a-request-goes-with-its-thread-stored | test: no request, thread line, document or comment row is left for the deleted request, and its email row is unchanged | test | test: a request without copies goes with its thread, stored | legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request, legal-request.delete~legal-email.l.request | proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | task:delete-request-lets-the-assignee-through, task:delete-request-pages-every-delete | test | ua:automation-agent | none: two requests | none |
| task:test-the-copy-that-cannot-be-erased-screen | test: the delete goes through with no Undo and no cannot-be-deleted-yet message, and the request leaves the list | test | test: a request delete goes ahead while a copy cannot be erased, on screen | legal-request.delete~legal-document.l.request | proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | task:delete-request-lets-the-assignee-through, task:delete-request-pages-every-delete | test | ua:test-author-agent | none: one request | none |
| task:test-the-copy-that-cannot-be-erased-stored | test: no request, document or thread row is left, and a second hand call deletes nothing more | test | test: a request delete goes ahead while a copy cannot be erased, stored | legal-request.delete~legal-document.l.request | proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | task:delete-request-lets-the-assignee-through, task:delete-request-pages-every-delete | test | ua:automation-agent | none: one request | none |
| task:test-the-repository-copy-goes-screen | test: the dialog warns that the signed copy in the Repository goes too, and the Repository list no longer shows it | test | test: deleting a request takes its signed copy from the Repository, on screen | legal-request.delete~legal-repository-document.l.request, legal-request.delete.r.also-deletes-the-repository-copy | proof.deleting-a-request-takes-its-signed-copy-from-the-repository | task:delete-request-takes-the-repository-copy | test | ua:test-author-agent | none: one request | none |
| task:test-the-repository-copy-goes-stored | test: no row is left for the Repository document, its custom field, its import, its file or its certificate, and the other Repository document is unchanged | test | test: deleting a request takes its signed copy from the Repository, stored | legal-request.delete~legal-repository-document.l.request, legal-request.delete.r.also-deletes-the-repository-copy | proof.deleting-a-request-takes-its-signed-copy-from-the-repository | task:delete-request-takes-the-repository-copy | test | ua:automation-agent | none: one request | none |
| task:test-an-email-outlives-its-request-screen | test: the Activity line naming the emailed version still reads the same after each delete | test | test: an email outlives its document and its request, on screen | legal-request.delete~legal-email.l.request, legal-email.r.an-email-survives-its-request | proof.an-email-outlives-its-document-and-its-request | task:delete-request-lets-the-assignee-through | test | ua:test-author-agent | none: one email | none |
| task:test-an-email-outlives-its-request-stored | test: the email row equals its first read after the document delete and after the request delete, and the counterparty's message is unchanged | test | test: an email outlives its document and its request, stored | legal-request.delete~legal-email.l.request, legal-email.r.an-email-survives-its-request | proof.an-email-outlives-its-document-and-its-request | task:delete-request-lets-the-assignee-through | test | ua:automation-agent | none: one email | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-request.delete~legal-email.l.request | the run never names the email table, so the emails stay | see legal-email.r.an-email-survives-its-request | a delete of a request with a sent email, in the proof setup | task:test-an-email-outlives-its-request-stored |
| legal-request.delete.k.part-done-by-an-assignee | a part-done run keeps the request row whoever started it, and the assignee stays on it | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "so the request itself was kept" | a hand call by the assignee in the proof run | task:test-eight-cases-at-a-delete-api |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 200 | fe:data/bindings.ts:113 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | fe:data/intakeRecords.ts:2799 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | fe:data/intakeRecords.ts:3027 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | fe:data/intakeRecords.ts:3036 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | fe:data/intakeRecords.ts:3146 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json:828 | legal_request | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json:928 | legal_template | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json:867 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json:922 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json:977 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_53.json:1304 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_53.json:1398 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_41.json:945 | legal_template | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_41.json:994 | service_hub_attachment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_41.json:1258 | OBJ_lb_routing_rule | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json:650 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json:4251 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json:712 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json:983 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json:1215 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json:495 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json:592 | e_artifact_detail | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json:607 | OBJ_lb_playbook | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json:592 | OBJ_lb_counterparty | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json:645 | OBJ_lb_contract | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json:1185 | OBJ_lb_contract | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json:1470 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json:1519 | OBJ_lb_request_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json:1571 | OBJ_lb_document_version | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json:1225 | OBJ_lb_request_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json:1572 | OBJ_lb_playbook_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json:1631 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json:1944 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json:867 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json:1269 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json:1363 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json:1428 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json:1475 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json:847 | OBJ_lb_contract_review_clause | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:1661 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:1710 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:2075 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:2919 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:3172 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:3685 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:3734 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:4351 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json:4400 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json:723 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json:950 | OBJ_lb_routing_rule | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json:1060 | legal_request | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json:1132 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json:1175 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json:839 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json:770 | OBJ_lb_contract | left out: the contract read refuses on its first hit, so a longer list of contracts changes nothing |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json:973 | legal_document | task:delete-request-pages-every-delete |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json:1644 | legal_activity | task:delete-request-pages-every-delete |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json:1687 | legal_comment | task:delete-request-pages-every-delete |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json:1777 | legal_comment | task:delete-request-pages-every-delete |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json:1820 | legal_document | task:delete-request-pages-every-delete |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_19.json:462 | legal_template | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_35.json:1402 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_35.json:1451 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json:217 | legal_request | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json:1257 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json:1468 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json:2548 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json:3083 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json:4243 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json:2715 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json:5778 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json:211 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_22.json:640 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_24.json:640 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_24.json:768 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json:660 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json:849 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json:952 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json:1119 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_28.json:489 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_28.json:545 | legal_email | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json:524 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json:915 | legal_email | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json:1574 | legal_email | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json:1646 | legal_email | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json:284 | legal_email | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json:943 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json:867 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json:785 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json:840 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json:612 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json:1716 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json:520 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json:737 | OBJ_lb_contract | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json:940 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json:1217 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json:1260 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json:1350 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json:1393 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:1389 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:1438 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:1802 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:2359 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:2612 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:3125 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:3174 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:3791 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json:3840 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json:1184 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json:1395 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json:2464 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json:2872 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json:3966 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json:492 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json:4219 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json:4486 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json:922 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json:983 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json:1213 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json:975 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json:1241 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:1509 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:1563 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:1619 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:2325 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:2566 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:2718 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:2779 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:2846 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:3258 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:3349 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:3404 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:3789 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:4060 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:4172 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json:4545 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:1207 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:1260 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:4069 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:5080 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:5306 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:5894 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json:5961 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:773 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:1034 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:1098 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:1157 | legal_request | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:1582 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:1643 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json:1710 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json:612 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json:736 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json:839 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json:1013 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json:841 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json:895 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json:949 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json:1174 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json:1385 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json:2457 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json:2991 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json:4144 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json:1224 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json:1435 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json:2507 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json:3041 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json:4464 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json:1174 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json:1385 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json:2457 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json:2991 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json:4144 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json:1174 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json:1385 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json:2457 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json:2991 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json:4144 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json:1227 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json:1438 | e_asset | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json:2510 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json:3044 | unknown | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json:4197 | legal_comment | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:1422 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:1471 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:1835 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:2675 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:2928 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:3441 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:3490 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:4107 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json:4156 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:1422 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:1471 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:1835 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:2675 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:2928 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:3441 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:3490 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:4107 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json:4156 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:1422 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:1471 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:1835 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:2675 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:2928 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:3441 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:3490 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:4107 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json:4156 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json:461 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json:449 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6afbed6ea59b9024aecbd079_3.json:931 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afbed6ea59b9024aecbd079_3.json:1188 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:719 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:977 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:1039 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:1097 | legal_request | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:1528 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:1595 | legal_repository_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json:1661 | legal_repository_import | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:1422 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:1471 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:1835 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:2675 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:2928 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:3441 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:3490 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:4107 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json:4156 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_4.json:537 | legal_activity | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_4.json:660 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_2.json:380 | legal_request | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_2.json:580 | legal_document | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_6.json:422 | legal_template | left out: not run by Delete Request or by the two Delete controls this slice changes (limits.md: not shown) |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- The build is already on branch lb-1020 (commit 274b9388): task:delete-request-lets-the-assignee-through (v24 on QA), task:request-page-shows-delete-to-the-assignee and task:intake-list-shows-delete-per-row. Still owed inside the first task: the v24 export in backend/entities, and v24's description and node comment.
- task:delete-request-takes-the-repository-copy is NOT built and is not this slice's build: the decided Repository cascade and its dialog warning were never built (hp.repository-copy-not-built, Atlas LB-781). It is listed so the ripple row has a task; Atlas LB-781 owns it (no slice folder yet). Its two test tasks will fail until then.
- proof.eight-cases-at-a-requests-delete was agreed for the old rule (it expects "Only a legal admin can delete a request" and Delete for the legal admin alone, with no assignee). It must go back to the proofs step and be written again for the widened rule before task:test-eight-cases-at-a-delete-screen and task:test-eight-cases-at-a-delete-api can pass (hp.proof-and-book-still-say-admin-only).
- No task waits on a one-way door: who may delete was answered by the PM (dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them).
- task:delete-request-pages-every-delete is NOT built and has no ticket yet: each delete node takes one page of 1000 with no loop (hp.one-page-of-a-thousand-per-delete); it needs a ticket.
- Size check round 1 sent the plan back to write-proofs (tasks-review-round-1.md f.1): proof.eight-cases-at-a-requests-delete must be written again for the widened rule, with an assignee caller, a reassign and a part-done run, before a round 2 size check can pass.
