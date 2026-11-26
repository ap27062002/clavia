---
id: tasks.lb-925-repository-clavia-request
kind: tasks
slice: slice.lb-925-repository-clavia-request
change: chg.2026-11-19.lb-925-repository-clavia-request
planned_by: task-planner-lb925
status: draft
skill_version: git:746d10f06 files:882d9a07
---

# Tasks: slice.lb-925-repository-clavia-request

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-add | features.md row whose part holds the touched action; the thing rules go to the home of legal-repository-document's first action (levels.feature_of_block), as write-proofs used |
| depth | full | features.md |
| rows to cover | 4 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 3 | rows to cover minus section 4 |
| proofs | 2 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 4 to 10 | weigh.py, the size sum in SKILL.md |
| first range | 4 to 10 | size-first.json |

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
| code-app: Legal Brain app | page | the details page draws the Request line above Source from Get's request fields: `requestOf` and `documentOf` in app/src/data/repository.ts, `RequestLink` and the Request Row in app/src/clavia/repository/RepositoryDocumentPage.tsx (built on this branch, PR #806) | fe:data/repository.ts "str(d.source) === 'clavia' ? str(d.requestNumber).trim() : ''" | fe |
| automation: Legal Repository \| Get | automation | Get returns requestNumber, requestExists and requestCanOpen on `document` for Clavia documents only; live on QA as v31 (Pranshu Lakhotia, uacode PR #63763); the saved export here is v8, which sends none of them (today.md t.07) | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "sourceLabel: SOURCES[str(d.source)] ?: ''" | 6af6f0d72b51f02afcc908f1 |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.add.k.request-not-openable  (cases.md)
     legal-repository-document.r.a-clavia-document-shows-its-request  (chg.md changed)
     legal-repository-document.r.an-older-clavia-document-has-no-request  (chg.md changed)
     legal-repository-document.r.the-read-says-what-the-request-is  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-a-clavia-document-shows-its-request-as-a-link  proves: legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.r.the-read-says-what-the-request-is
     proof.repository-details-an-older-clavia-document-shows-a-dash-for-request  proves: legal-repository-document.r.an-older-clavia-document-has-no-request
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:get-export-carries-the-request-fields | Legal Repository \| Get v31, built and live on QA, is saved as its export in backend/entities with the Legal Brain solution link, and its read of a Clavia document returns requestNumber, requestExists and requestCanOpen, and nothing for another source | backend | automation: Legal Repository \| Get | legal-repository-document.r.the-read-says-what-the-request-is | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | none | automation | ua:automation-agent | none: Get reads one document by its id and one request by its id; no list is read | none |
| task:details-page-request-line | in app/src/clavia/repository/RepositoryDocumentPage.tsx and app/src/data/repository.ts, a Clavia document shows Request directly above Source as its number with a clip, a link that opens the request in Intake in a new tab, and "—" with no link when Get sends no number or says the request is gone; no other source shows the line; callers: RequestLink\|requestOf in app/src (only RepositoryDocumentPage.tsx and documentOf call them, none outside the slice) | frontend | code-app: Legal Brain app | legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.r.an-older-clavia-document-has-no-request | proof.repository-details-a-clavia-document-shows-its-request-as-a-link, proof.repository-details-an-older-clavia-document-shows-a-dash-for-request | task:get-export-carries-the-request-fields | page | ua:code-app-agent | none: the page draws the fields of the one document Get returns | none |
| task:test-request-link-on-screen | for Ana, Meera and Ravi, Request reads <RQ> as a link with a clip directly above Source; pressing it opens exactly one new tab on the request, and the document page stays open in the first | test | test: repository details request link on screen | legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.add.k.request-not-openable | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | task:details-page-request-line | test | ua:test-author-agent | none: one document and one request made by the run | none |
| task:test-request-link-read-and-store | the document's read for Ana returns <RQ>, that the request exists and that she may open it, with no second call; the stored document holds the request's id and Source Clavia | test | test: repository details request link read and store | legal-repository-document.r.the-read-says-what-the-request-is | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | task:get-export-carries-the-request-fields | test | ua:automation-agent | none: one document and one request made by the run | none |
| task:test-older-document-dash-on-screen | Kestrel MSA <tag>, a Clavia document with no request stored, shows Request — with no link directly above Source; pressing it opens nothing; Alpen NDA <tag>, an upload, shows no Request line | test | test: repository details older document dash on screen | legal-repository-document.r.an-older-clavia-document-has-no-request | proof.repository-details-an-older-clavia-document-shows-a-dash-for-request | task:details-page-request-line | test | ua:test-author-agent | none: two documents made by the run | none |
| task:test-older-document-read-and-store | the read of Kestrel MSA <tag> returns no request number, and its stored request stays empty after the reads | test | test: repository details older document read and store | legal-repository-document.r.an-older-clavia-document-has-no-request | proof.repository-details-an-older-clavia-document-shows-a-dash-for-request | task:get-export-carries-the-request-fields, task:details-page-request-line | test | ua:automation-agent | none: two documents and one request written straight to the store by the run | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.add.k.request-not-openable | the page already shows "You don't have access to <number>." and opens nothing when Get says the reader may not open the request; whether any reader is ever refused waits on q.legal-repository-document-who-may-not-open-its-request (open with the PM), so nothing more is built and the message's own proof row waits | fe:clavia/repository/RepositoryDocumentPage.tsx "if (canOpen) {" | the DOM test app/src/clavia/repository/RepositoryDocumentPage.request.dom.test.ts, which renders RequestLink with canOpen false | task:test-request-link-on-screen |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:685 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:856 | legal_counterparty_name | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:911 | legal_request | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:1119 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json:478 | legal_counterparty_name | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:1500 | legal_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:1549 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:1600 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:2219 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:2435 | unknown | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:2565 | unknown | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:2620 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:2682 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:3080 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 100 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:3131 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:3457 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:3717 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:3767 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:4096 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json:4343 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:1190 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:1238 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:3593 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:4287 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:4499 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:5029 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 1000 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json:5096 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json:403 | legal_repository_document | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json:556 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json:608 | legal_repository_import | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json:662 | legal_request | left out: this slice runs none of these reads; the Request line reads one document through Get by its id |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- task:test-request-link-on-screen also re-checks legal-repository-document.add.k.request-not-openable, whose message waits on q.legal-repository-document-who-may-not-open-its-request (one-way, open with the PM, finding F-2026-11-19-925101). No task waits on it: the message is already built as a guard.
- Out of scope, follow-up, not planned here: Legal Intake \| Delete Request has no Repository step on QA (legal-request.delete.r.also-deletes-the-repository-copy), slice.legal-request-delete-repository-copy; what a Clavia document stores when it lands (Import v41, Check v55, object field `request`, live on QA but exports not saved, and the certificate), slice.lb-925-repository-clavia-landing.
