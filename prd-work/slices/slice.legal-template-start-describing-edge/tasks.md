---
id: tasks.legal-template-start-describing-edge
kind: tasks
slice: slice.legal-template-start-describing-edge
change: chg.2026-11-30.legal-template-start-describing-edge
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-start-describing-edge

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds the touched action |
| rows to cover | 1 | the rules this slice builds |
| proofs | 1 | prd/proofs.md |
| build items | 3 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | makeDraft copies the chat's share with the role map and the reply names them | fe:clavia/templates/api/chat.ts | n/a: front-end file |
| code-app: clavia/chat (part-1 redline reply) | code-app | the screen that runs Describe in an existing chat passes that chat's share | n/a | new, searched: legal_template writers in backend/entities |
| automation: Template Describe save (new) | automation | the Describe automation copies the chat's share to the new legal_template | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-shared-chat-share | makeDraft copies the chat's share with the role map and the reply names them — done on templates-fe | frontend | code-app: clavia/templates/api/chat.ts | legal-template.start-describing.r.a-template-made-in-a-shared-chat | proof.describe-in-a-chat-shared-with-ravi-shares-the-draft | none | frontend | n/a: built | none: one template at a time | none |
| task:test-shared-chat | chat.test.ts names the edge proof — done on templates-fe | test | test: chat shared with Ravi | legal-template.start-describing.r.a-template-made-in-a-shared-chat | proof.describe-in-a-chat-shared-with-ravi-shares-the-draft | none | test | n/a: built | none: one template at a time | none |
| task:fe-pass-chat-share | the screen that runs Describe in an existing chat passes that chat's share — owed | frontend | code-app: clavia/chat (part-1 redline reply) | legal-template.start-describing.r.a-template-made-in-a-shared-chat | proof.describe-in-a-chat-shared-with-ravi-shares-the-draft | none | frontend | ua:code-app-agent | none: one template at a time | none |
| task:be-describe-share | the Describe automation copies the chat's share to the new legal_template — owed | backend | automation: Template Describe save (new) | legal-template.start-describing.r.a-template-made-in-a-shared-chat | proof.describe-in-a-chat-shared-with-ravi-shares-the-draft | none | backend | ua:automation-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
