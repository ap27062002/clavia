---
id: tasks.legal-email-create-documents-only
kind: tasks
slice: slice.legal-email-create-documents-only
change: chg.2026-11-14.email-outlook-picks-documents-only-build
planned_by: line-runner-email-one-page
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-email-create-documents-only

The build is done: the frontend in this branch and Legal Email | Create v4 on UAT. These tasks record what was built,
the rows and proofs each serves, the one task that waits on the PM, and the tests that still have to run. Written by
hand: `start.py` refuses while the slice's six proof rows are draft (write-proofs `agree` is held by a P30 false
positive, todo.703656). `weigh.py` ran with 0 agreed proofs, so the range moves once the six rows are agreed; `check.py` blocks only on P03 and P20, both because the proof rows are still draft.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-documents | features.md row whose part holds legal-email.create |
| depth | small | features.md |
| rows to cover | 21 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 7 | section 4 |
| rows to build | 14 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 8 | small depth |
| range | 2 to 28 | weigh.py, the size sum in SKILL.md |
| first range | 2 to 28 | size-first.json |

<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Legal Brain app | page | the Email with Outlook modal, its two entry points and the removed What Changed hook | fe:clavia/intake/EmailWithOutlook.tsx "the person addresses it, titles it and writes it in Outlook" | fe |
| automation: Legal Email \| Create | automation | takes an empty To and subject, names no recipient with nobody in To | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "toCsv: to.collect { str(it.email) }.join(',')" | 6ae729e16db84f2d754854ee |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:modal-is-one-page-of-documents | built 2026-11-14: in `app/src/clavia/intake/EmailWithOutlook.tsx` the modal is one page of the request's documents, each with a tick and a version, and Cancel and Open in Outlook; Open in Outlook is off with nothing ticked; no summary, subject, message, To or Review step; callers: EmailWithOutlook in app/src: clavia/intake/RequestPage.tsx, clavia/artifact/viewers/RequestDocumentArtifact.tsx | frontend | code-app: Legal Brain app | legal-email.create.r.the-modal-picks-documents, legal-email.create.k.empty, legal-email.create.k.bad-input | proof.email-outlook-two-documents-one-empty-draft, proof.email-outlook-nothing-ticked-nothing-opens, proof.email-outlook-long-names-in-the-modal | none | page | ua:code-app-agent | none: one request's documents, the same list as before | none |
| task:modal-footer-and-closing | built 2026-11-14: in `app/src/clavia/intake/EmailWithOutlook.tsx` the Review and Back controls are gone, Open in Outlook sits beside Cancel and shows Opening… while the draft is made, Cancel and Esc close at once with no Discard this email?, and a backdrop click does nothing; callers: EmailWithOutlook in app/src: clavia/intake/RequestPage.tsx, clavia/artifact/viewers/RequestDocumentArtifact.tsx | frontend | code-app: Legal Brain app | screen.request-page.email-compose-review, screen.request-page.email-review-back, screen.request-page.email-review-open-in-outlook, screen.request-page.email-cancel, screen.request-page.email-backdrop | proof.email-outlook-two-documents-one-empty-draft, proof.email-outlook-nothing-ticked-nothing-opens | task:modal-is-one-page-of-documents | page | ua:code-app-agent | none: no read changes | none |
| task:app-sends-only-attachments | built 2026-11-14: in `app/src/clavia/intake/EmailWithOutlook.tsx` Open in Outlook sends Legal Email \| Create to [], an empty subject and an empty message with the ticked attachments, and shows Create's toast; callers: EmailWithOutlook in app/src: clavia/intake/RequestPage.tsx, clavia/artifact/viewers/RequestDocumentArtifact.tsx | frontend | code-app: Legal Brain app | legal-email.create.r.the-handoff-opens-a-draft-in-outlook, legal-email.create.r.what-the-body-carries, q.legal-email-what-the-handed-off-body-carries, legal-email.f.to, legal-email.create.k.no-request-ref-or-signature | proof.email-outlook-two-documents-one-empty-draft, proof.email-outlook-draft-is-never-sent | task:modal-is-one-page-of-documents | page | ua:code-app-agent | none: one call per press | none |
| task:summary-panel-leaves-both-screens | built 2026-11-14: the What changed panel and its Legal Email \| What Changed calls leave the modal, `app/src/clavia/intake/RequestPage.tsx`, `app/src/clavia/artifact/viewers/RequestDocumentArtifact.tsx` and `app/src/data/intakeActions.ts` (useEmailWhatChanged removed); callers: EmailWithOutlook in app/src: clavia/intake/RequestPage.tsx, clavia/artifact/viewers/RequestDocumentArtifact.tsx | frontend | code-app: Legal Brain app | legal-email.create.r.the-modal-picks-documents-and-a-summary, q.legal-email-the-modal-offers-a-summary, legal-email.create.k.what-changed-left-unused | proof.email-outlook-from-the-chat-panel-same-modal | task:modal-is-one-page-of-documents | page | ua:code-app-agent | none: removes calls, adds none | none |
| task:create-takes-an-empty-draft | built and deployed on UAT 2026-11-14 (definition v4, deployment 5): Legal Email \| Create takes an empty To and subject (trigger requires only requestId and attachments), still refuses no attachment and a document not on the request, and its toast and Draft created line add no to with nobody in To; writers: none, Create is the only writer of legal_email it changes | backend | automation: Legal Email \| Create | legal-email.create.r.writes-the-draft-created-line, legal-email.create~legal-email.history.activity-line, legal-email.create.k.no-attachments-by-hand, legal-email.create.k.document-gone-while-open, legal-email.create.r.the-handoff-opens-a-draft-in-outlook | proof.email-outlook-two-documents-one-empty-draft, proof.email-outlook-nothing-ticked-nothing-opens, proof.email-outlook-draft-is-never-sent | none | automation | ua:automation-agent | none: the request's documents are read as before, unchanged by this slice | none |
| task:create-drops-caller-to-subject-message | not built: once the PM answers, Legal Email \| Create drops any To, subject and message a caller sends (recommended), or the row is closed as keep | backend | automation: Legal Email \| Create | legal-email.create.k.hand-sent-to-subject-message | proof.email-outlook-two-documents-one-empty-draft | task:create-takes-an-empty-draft | automation | ua:automation-agent | none: no read changes | q.legal-email-create-takes-only-attachments |
| task:test-run-two-documents-one-empty-draft | a test run on the test tenant proves proof.email-outlook-two-documents-one-empty-draft: the stored, api and run parts of its expected | test | test: two documents one empty draft | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-two-documents-one-empty-draft | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:automation-agent | none: one request, one or two documents | none |
| task:test-screen-two-documents-one-empty-draft | a screen test proves the screen parts of proof.email-outlook-two-documents-one-empty-draft | test | test: two documents one empty draft on screen | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-two-documents-one-empty-draft | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:test-author-agent | none: one request, one or two documents | none |
| task:test-run-nothing-ticked-nothing-opens | a test run on the test tenant proves proof.email-outlook-nothing-ticked-nothing-opens: the stored, api and run parts of its expected | test | test: nothing ticked nothing opens | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-nothing-ticked-nothing-opens | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:automation-agent | none: one request, one or two documents | none |
| task:test-screen-nothing-ticked-nothing-opens | a screen test proves the screen parts of proof.email-outlook-nothing-ticked-nothing-opens | test | test: nothing ticked nothing opens on screen | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-nothing-ticked-nothing-opens | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:test-author-agent | none: one request, one or two documents | none |
| task:test-run-any-version-and-a-kept-pick | a test run on the test tenant proves proof.email-outlook-any-version-and-a-kept-pick: the stored, api and run parts of its expected | test | test: any version and a kept pick | legal-email.create.r.any-version-may-be-attached | proof.email-outlook-any-version-and-a-kept-pick | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:automation-agent | none: one request, one or two documents | none |
| task:test-screen-any-version-and-a-kept-pick | a screen test proves the screen parts of proof.email-outlook-any-version-and-a-kept-pick | test | test: any version and a kept pick on screen | legal-email.create.r.any-version-may-be-attached | proof.email-outlook-any-version-and-a-kept-pick | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:test-author-agent | none: one request, one or two documents | none |
| task:test-run-from-the-chat-panel-same-modal | a test run on the test tenant proves proof.email-outlook-from-the-chat-panel-same-modal: the stored, api and run parts of its expected | test | test: from the chat panel same modal | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-from-the-chat-panel-same-modal | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:automation-agent | none: one request, one or two documents | none |
| task:test-screen-from-the-chat-panel-same-modal | a screen test proves the screen parts of proof.email-outlook-from-the-chat-panel-same-modal | test | test: from the chat panel same modal on screen | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-from-the-chat-panel-same-modal | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:test-author-agent | none: one request, one or two documents | none |
| task:test-run-draft-is-never-sent | a test run on the test tenant proves proof.email-outlook-draft-is-never-sent: the stored, api and run parts of its expected | test | test: draft is never sent | legal-email.r.never-sends-only-drafts | proof.email-outlook-draft-is-never-sent | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:automation-agent | none: one request, one or two documents | none |
| task:test-screen-draft-is-never-sent | a screen test proves the screen parts of proof.email-outlook-draft-is-never-sent | test | test: draft is never sent on screen | legal-email.r.never-sends-only-drafts | proof.email-outlook-draft-is-never-sent | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:test-author-agent | none: one request, one or two documents | none |
| task:test-screen-long-names-in-the-modal | a screen test proves proof.email-outlook-long-names-in-the-modal at 1280 px and 390 px wide | test | test: long names in the modal | legal-email.create.r.the-modal-picks-documents | proof.email-outlook-long-names-in-the-modal | task:modal-is-one-page-of-documents | test | ua:test-author-agent | none: one request with long document names | none |
| task:recheck-links-and-old-rows | a test run re-checks the rows that need no build: the four ripple rows keep, old rows keep their To and subject, a fresh tick takes the latest version | test | test: links and old rows unchanged | legal-email.create~legal-email.l.request, legal-email.create~legal-email.l.document, legal-email.create~legal-email.l.attachment-document, legal-email.create~legal-email.l.created-by, legal-email.create.k.old-rows-keep-their-to-and-subject, legal-email.create.k.fresh-tick-takes-the-latest, legal-email.create.k.book-words-of-the-old-modal | proof.email-outlook-any-version-and-a-kept-pick | task:create-takes-an-empty-draft, task:app-sends-only-attachments | test | ua:automation-agent | none: one request | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-email.create~legal-email.l.request | Create still saves the request id and writes only a thread line | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "requestId: rq.id, documentId: docId" | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |
| legal-email.create~legal-email.l.document | the opened document is still saved as documentId and only read | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "requestId: rq.id, documentId: docId" | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |
| legal-email.create~legal-email.l.attachment-document | the ticked documents and versions are saved as before | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "attachments: items.collect { [docId: it.documentId" | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |
| legal-email.create~legal-email.l.created-by | the person who pressed is still saved as createdBy | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "createdBy: who, createdAt: now" | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |
| legal-email.create.k.old-rows-keep-their-to-and-subject | nothing touches rows made before the change | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "set('sentAt', at), set('sentTo', to)" | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |
| legal-email.create.k.fresh-tick-takes-the-latest | the modal already ticks a fresh document at its latest version | fe:clavia/intake/EmailWithOutlook.tsx "return d.versions.length ? d.versions.length - 1 : undefined" | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |
| legal-email.create.k.book-words-of-the-old-modal | book words only, already brought in line in this slice; nothing the app runs reads them | see legal-email.create.r.the-modal-picks-documents | RQ-1050 with the Mutual NDA v1 to v3 and Schedule 1 v1, Open in Outlook pressed once | task:recheck-links-and-old-rows |

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:815 | legal_request | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:915 | legal_template | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:932 | legal_template | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:981 | service_hub_attachment | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:1245 | OBJ_lb_routing_rule | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json:622 | unknown | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json:2673 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json:469 | legal_comment | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:939 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:1169 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:482 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:579 | e_artifact_detail | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:567 | OBJ_lb_counterparty | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:620 | OBJ_lb_contract | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1061 | OBJ_lb_contract | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1344 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1393 | OBJ_lb_request_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1445 | OBJ_lb_document_version | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1334 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1383 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1747 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2304 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2557 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2882 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2931 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3547 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3596 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json:604 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json:831 | OBJ_lb_routing_rule | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1060 | legal_request | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1131 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1174 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:829 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:651 | OBJ_lb_contract | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:854 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1047 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1090 | legal_comment | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1180 | legal_comment | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1223 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json:455 | legal_template | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1402 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1451 | legal_comment | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json:2400 | legal_comment | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json:428 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json:479 | legal_email | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:513 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:830 | legal_email | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1481 | legal_email | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1552 | legal_email | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json:216 | legal_email | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json:878 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 100 | be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json:452 | legal_activity | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |
| 200 | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json:1168 | legal_document | left out: not run by legal-email.create (limits.md: touched action runs it: not shown) |

The Sync 200-row page is left out: out of slice: slice.legal-email-sync-watch-limit.

## 6. Notes for the person
- task:create-drops-caller-to-subject-message waits on q.legal-email-create-takes-only-attachments (one-way, for the PM).
- The six proof rows are draft. They need a fresh proof review and `feature_proofs.py agree`, which P30 blocks today (a false positive: the modal has no text box). Then start.py, weigh.py, check.py and a size checker run on this file.
- Release order: Create v4 must be live on a tenant before this frontend reaches it (hp.release-order).
- Depth small is the feature's chosen depth.
