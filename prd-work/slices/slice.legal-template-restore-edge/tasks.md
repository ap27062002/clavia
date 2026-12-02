---
id: tasks.legal-template-restore-edge
kind: tasks
slice: slice.legal-template-restore-edge
change: chg.2026-11-30.legal-template-restore-edge
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-restore-edge

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library | features.md row whose part holds the touched action |
| rows to cover | 1 | the rules this slice builds |
| proofs | 1 | prd/proofs.md |
| build items | 2 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/list.ts | code-app | restoreTemplate changes nothing when the template is not Archived | fe:clavia/templates/api/list.ts | n/a: front-end file |
| automation: Template Restore (new) | automation | the Restore automation checks Archived and writes in one step | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-restore-only-archived | restoreTemplate changes nothing when the template is not Archived — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.restore.r.only-an-archived-template-is-restored | proof.restore-two-at-once-restore-once | none | frontend | n/a: built | none: one template at a time | none |
| task:test-restore-edge | list.test.ts names the edge proof — done on templates-fe | test | test: two restores at once | legal-template.restore.r.only-an-archived-template-is-restored | proof.restore-two-at-once-restore-once | none | test | n/a: built | none: one template at a time | none |
| task:be-restore-status-check | the Restore automation checks Archived and writes in one step — owed | backend | automation: Template Restore (new) | legal-template.restore.r.only-an-archived-template-is-restored | proof.restore-two-at-once-restore-once | none | backend | ua:automation-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
