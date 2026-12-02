---
id: tasks.legal-template-field-delete-placeholder
kind: tasks
slice: slice.legal-template-field-delete-placeholder
change: chg.2026-11-29.legal-template-field-delete-placeholder
planned_by: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
status: draft
---

# Tasks: slice.legal-template-field-delete-placeholder

The front-end tasks are done on `templates-fe` (in-memory backend, decided by Harshal on 29 Nov). The backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.placeholders | legal-template-field.delete-placeholder front matter |
| rows to cover | 4 | chg.md |
| proofs | 3 | prd/proofs.md |
| build items | 4 | section 2 |
| layers | 2 (front end, automation) | section 2 |
| data moves | 0 | none |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/editor.ts (deletePlaceholder, undoFieldChange) | frontend | the action's in-memory backend | fe:clavia/templates/api/editor.ts "allow('field-delete-placeholder', t)" | fe:clavia/templates/api/editor.ts |
| code-app: PlaceholderBox.tsx | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/placeholders/PlaceholderBox.tsx |
| code-app: notify.ts | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/editor/notify.ts |
| automation: legal-template-field.delete-placeholder | automation | the real save and server check | none yet | new, searched: legal-template-field.delete-placeholder in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-field-delete-placeholder | deletePlaceholder, undoFieldChange in api/editor.ts does the main rules with allow(), the refusals and touch/logActivity | frontend | code-app: api/editor.ts | legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.the-last-place-takes-the-field, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft | proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field, proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-field-delete-placeholder-placeholderbox | PlaceholderBox.tsx shows the control only when can() holds and calls the api | frontend | code-app: PlaceholderBox.tsx | legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.the-last-place-takes-the-field, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft | proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field, proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:api-field-delete-placeholder | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-field-delete-placeholder-notify | notify.ts shows the control only when can() holds and calls the api | frontend | code-app: notify.ts | legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.the-last-place-takes-the-field, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft | proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field, proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:api-field-delete-placeholder | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-field-delete-placeholder | editor.test.ts (describe LB-1470) checks the rules against the in-memory api, test names after proof ids | test | test: LB-1470 vitest | legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.the-last-place-takes-the-field, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft | proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field, proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:api-field-delete-placeholder | test | ua:automation-agent | none | none | done on templates-fe (41/41 passed 2026-11-30, in memory only) |
| task:be-field-delete-placeholder | a real automation does legal-template-field.delete-placeholder: the server check (who may, Word mode, read only), one save of the template row, the Activity line | backend | automation: legal-template-field.delete-placeholder | legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.the-last-place-takes-the-field, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft | proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field, proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | none | automation | ua:automation-agent | none: one template row | none | owed |
| task:test-be-field-delete-placeholder | the proof rows run against the real automation, with evidence | test | test: legal-template-field.delete-placeholder on QA | legal-template-field.delete-placeholder.r.who-may, legal-template-field.delete-placeholder.r.removes-that-one-place, legal-template-field.delete-placeholder.r.the-last-place-takes-the-field, legal-template-field.delete-placeholder.r.an-editors-goes-into-the-draft | proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field, proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:be-field-delete-placeholder | test | ua:test-author-agent | none | none | owed |

## 4. Rows that need no build
None: every row was built in this slice (front end) or is owed (backend).

## 5. Read limits
None: one template's fields and paragraphs are read whole.

## 6. Notes for the person
- The backend task is a one-way door (stored data shape); it waits for the Templates backend plan.
