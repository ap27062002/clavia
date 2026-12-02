---
id: tasks.legal-template-delete-edge
kind: tasks
slice: slice.legal-template-delete-edge
change: chg.2026-11-30.legal-template-delete-edge
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-delete-edge

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library | features.md row whose part holds the touched action |
| rows to cover | 2 | the rules this slice builds |
| proofs | 2 | prd/proofs.md |
| build items | 4 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/list.ts | code-app | finishDelete retries a failed step and brings the template back with a notice | fe:clavia/templates/api/list.ts | n/a: front-end file |
| code-app: clavia/templates/api/_shared.ts | code-app | need() refuses every call on a deleted template | fe:clavia/templates/api/_shared.ts | n/a: front-end file |
| code-app: clavia/templates/page/PageShell.tsx | code-app | the template page and the shared refusal show "This template has been deleted." with the way back (code does not match the book today) | n/a | new, searched: legal_template writers in backend/entities |
| automation: Template Delete (new) | automation | the Delete automation retries on its own timer and records the notice for the deleter | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-delete-retries | finishDelete retries a failed step and brings the template back with a notice — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.delete.r.a-delete-that-stops-part-way | proof.delete-that-stops-part-way-finishes-on-retry-or-comes-back | none | frontend | n/a: built | none: one template at a time | none |
| task:api-gone-refused | need() refuses every call on a deleted template — done on templates-fe | frontend | code-app: clavia/templates/api/_shared.ts | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | proof.delete-a-deleted-template-refuses-what-a-page-still-open-sends | none | frontend | n/a: built | none: one template at a time | none |
| task:test-delete-edge | list.test.ts names both edge proofs — done on templates-fe | test | test: retry, come back, gone refuses | legal-template.delete.r.a-delete-that-stops-part-way, legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | proof.delete-that-stops-part-way-finishes-on-retry-or-comes-back, proof.delete-a-deleted-template-refuses-what-a-page-still-open-sends | none | test | n/a: built | none: one template at a time | none |
| task:fe-gone-template-words | the template page and the shared refusal show "This template has been deleted." with the way back (code does not match the book today) — owed | frontend | code-app: clavia/templates/page/PageShell.tsx | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | proof.delete-a-deleted-template-refuses-what-a-page-still-open-sends | none | frontend | ua:code-app-agent | none: one template at a time | none |
| task:be-delete-retries | the Delete automation retries on its own timer and records the notice for the deleter — owed | backend | automation: Template Delete (new) | legal-template.delete.r.a-delete-that-stops-part-way | proof.delete-that-stops-part-way-finishes-on-retry-or-comes-back | none | backend | ua:automation-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
