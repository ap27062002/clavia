---
id: tasks.legal-template-restore
kind: tasks
slice: slice.legal-template-restore
change: chg.2026-11-30.legal-template-restore
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-restore

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library | features.md row whose part holds the touched action |
| rows to cover | 2 | the rules this slice builds |
| proofs | 3 | prd/proofs.md |
| build items | 3 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/list.ts | code-app | restoreTemplate brings an Archived template back as a Draft with its line | fe:clavia/templates/api/list.ts | n/a: front-end file |
| code-app: clavia/templates/list/statusActions.tsx | code-app | Restore in the row ⋯, Name ▾ and the Status cell, for who may only | fe:clavia/templates/list/statusActions.tsx | n/a: front-end file |
| automation: Template Restore (new) | automation | a QA automation restores legal_template as Draft, checks who may, writes the line | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-restore | restoreTemplate brings an Archived template back as a Draft with its line — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.restore.r.restore-always-comes-back-as-a-draft, legal-template.restore.r.who-may | proof.restore-from-the-row-is-always-a-draft-offered-nowhere | none | frontend | n/a: built | none: one template at a time | none |
| task:screen-restore-entries | Restore in the row ⋯, Name ▾ and the Status cell, for who may only — done on templates-fe | frontend | code-app: clavia/templates/list/statusActions.tsx | legal-template.restore.r.who-may | proof.status-cell-and-details-offer-only-the-changes-that-make-sense | none | frontend | n/a: built | none: one template at a time | none |
| task:test-restore | list.test.ts names the restore proofs — done on templates-fe | test | test: restore, who may | legal-template.restore.r.who-may, legal-template.restore.r.restore-always-comes-back-as-a-draft | proof.restore-a-commenter-is-not-offered-it-and-the-server-refuses, proof.restore-from-the-row-is-always-a-draft-offered-nowhere | none | test | n/a: built | none: one template at a time | none |
| task:be-restore-automation | a QA automation restores legal_template as Draft, checks who may, writes the line — owed | backend | automation: Template Restore (new) | legal-template.restore.r.restore-always-comes-back-as-a-draft, legal-template.restore.r.who-may | proof.restore-from-the-row-is-always-a-draft-offered-nowhere | none | backend | ua:automation-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
