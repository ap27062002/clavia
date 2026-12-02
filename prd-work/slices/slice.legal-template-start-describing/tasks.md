---
id: tasks.legal-template-start-describing
kind: tasks
slice: slice.legal-template-start-describing
change: chg.2026-11-30.legal-template-start-describing
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-start-describing

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds the touched action |
| rows to cover | 7 | the rules this slice builds |
| proofs | 8 | prd/proofs.md |
| build items | 5 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | startDescribing checks who may and empty input, then runs the canned flow and makes one Draft | fe:clavia/templates/api/chat.ts | n/a: front-end file |
| code-app: clavia/templates/chat/CreateNewTemplatePage.tsx | code-app | the Create New Template page and Send | fe:clavia/templates/chat/CreateNewTemplatePage.tsx | n/a: front-end file |
| code-app: clavia/templates/chat/templateChat.ts | code-app | a template ask as New Chat's first message runs Describe | fe:clavia/templates/chat/templateChat.ts | n/a: front-end file |
| code-app: clavia/chat (part-1 redline reply) | code-app | the redline reply offers "Turn it into a template" and calls turnItIntoATemplate | n/a | new, searched: legal_template writers in backend/entities |
| ai-agent: Template Describe (new) | ai-agent | a QA AI agent and automation run Describe and store one Draft at v1 | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-start-describing | startDescribing checks who may and empty input, then runs the canned flow and makes one Draft — done on templates-fe | frontend | code-app: clavia/templates/api/chat.ts | legal-template.start-describing.r.who-may, legal-template.start-describing.r.makes-one-draft-template, legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-nora-has-no-new-template-and-her-call-is-refused | none | frontend | n/a: built | none: one template at a time | none |
| task:screen-create-new-template | the Create New Template page and Send — done on templates-fe | frontend | code-app: clavia/templates/chat/CreateNewTemplatePage.tsx | legal-template.start-describing.r.send-opens-a-new-chat | proof.describe-files-only-send-is-off-then-the-file-is-the-ask | none | frontend | n/a: built | none: one template at a time | none |
| task:screen-new-chat-template-ask | a template ask as New Chat's first message runs Describe — done on templates-fe | frontend | code-app: clavia/templates/chat/templateChat.ts | legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow, legal-template.start-describing.r.one-template-per-chat | proof.describe-a-template-asked-for-in-new-chat-and-a-second-one-is-refused | none | frontend | n/a: built | none: one template at a time | none |
| task:test-start-describing | chat.test.ts and chatGaps.test.ts name the Describe start proofs — done on templates-fe | test | test: describe start | legal-template.start-describing.r.one-template-per-chat | proof.describe-an-nda-and-a-dpa-makes-only-the-nda, proof.describe-turn-a-redline-into-a-template-runs-in-that-chat | none | test | n/a: built | none: one template at a time | none |
| task:fe-turn-it-into-a-template | the redline reply offers "Turn it into a template" and calls turnItIntoATemplate — owed | frontend | code-app: clavia/chat (part-1 redline reply) | legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow | proof.describe-turn-a-redline-into-a-template-runs-in-that-chat | none | frontend | ua:code-app-agent | none: one template at a time | none |
| task:be-describe-agent | a QA AI agent and automation run Describe and store one Draft at v1 — owed | backend | ai-agent: Template Describe (new) | legal-template.start-describing.r.makes-one-draft-template, legal-template.start-describing.r.the-reply-says-what-it-was-based-on | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-a-lost-connection-while-it-builds-makes-one-template | none | backend | ua:agent-builder | none: one template at a time | none |
| task:test-describe-legal-admin | a test for a Legal Admin describing (no test named for it on this branch yet) — owed | test | test: Legal Admin describes | legal-template.start-describing.r.who-may | proof.describe-a-legal-admin-describes-a-mutual-nda | none | test | ua:test-author-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
