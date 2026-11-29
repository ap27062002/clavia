---
id: tasks.legal-template-delete
kind: tasks
slice: slice.legal-template-delete
change: chg.2026-11-30.legal-template-delete
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-delete

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library | features.md row whose part holds the touched action |
| rows to cover | 6 | the rules this slice builds |
| proofs | 5 | prd/proofs.md |
| build items | 3 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/list.ts | code-app | deleteTemplate marks it deleted; undoDelete puts it back while the message shows | fe:clavia/templates/api/list.ts | n/a: front-end file |
| code-app: clavia/templates/list/DeleteDialog.tsx | code-app | the Delete dialog from the row ⋯ and Name ▾, for who may only | fe:clavia/templates/list/DeleteDialog.tsx | n/a: front-end file |
| automation: Template Delete (new) | automation | a QA automation deletes legal_template, holds it for Undo, then erases versions, threads, suggestions, Activity and the SharePoint file on its own timer | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-delete-and-undo | deleteTemplate marks it deleted; undoDelete puts it back while the message shows — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.delete.r.the-template-goes-and-undo-shows | proof.delete-the-row-goes-at-once-and-undo-puts-it-back-highlighted | none | frontend | n/a: built | none: one template at a time | none |
| task:api-finish-delete | finishDelete erases suggestions, threads, Activity and the row, keeping the chat — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.delete.r.what-a-delete-takes | proof.delete-for-good-takes-everything-keeps-the-chat-and-ends-word | none | frontend | n/a: built | none: one template at a time | none |
| task:screen-delete-dialog | the Delete dialog from the row ⋯ and Name ▾, for who may only — done on templates-fe | frontend | code-app: clavia/templates/list/DeleteDialog.tsx | legal-template.delete.r.asks-first, legal-template.delete.r.who-may | proof.delete-asks-first-naming-the-template-and-cancel-changes-nothing | none | frontend | n/a: built | none: one template at a time | none |
| task:test-delete | list.test.ts names the delete proofs — done on templates-fe | test | test: delete, undo, final delete, who may | legal-template.delete.r.who-may, legal-template.delete.r.what-a-delete-takes | proof.delete-the-row-goes-at-once-and-undo-puts-it-back-highlighted, proof.delete-for-good-takes-everything-keeps-the-chat-and-ends-word | none | test | n/a: built | none: one template at a time | none |
| task:be-delete-automation | a QA automation deletes legal_template, holds it for Undo, then erases versions, threads, suggestions, Activity and the SharePoint file on its own timer — owed | backend | automation: Template Delete (new) | legal-template.delete.r.what-a-delete-takes, legal-template.delete.r.the-template-goes-and-undo-shows | proof.delete-for-good-takes-everything-keeps-the-chat-and-ends-word | none | backend | ua:automation-agent | none: one template at a time | none |
| task:test-delete-dialog-and-drafted | tests for the dialog's Cancel and a drafted document left as it was (no test on this branch yet) — owed | test | test: Cancel changes nothing; drafted document | legal-template.delete.r.asks-first, legal-template.delete.r.drafted-documents-are-not-changed | proof.delete-asks-first-naming-the-template-and-cancel-changes-nothing, proof.archive-and-delete-leave-a-drafted-document-as-it-was | none | test | ua:test-author-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
