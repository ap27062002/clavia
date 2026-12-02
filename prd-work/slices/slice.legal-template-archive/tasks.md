---
id: tasks.legal-template-archive
kind: tasks
slice: slice.legal-template-archive
change: chg.2026-11-30.legal-template-archive
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-archive

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library | features.md row whose part holds the touched action |
| rows to cover | 5 | the rules this slice builds |
| proofs | 6 | prd/proofs.md |
| build items | 3 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/list.ts | code-app | archiveTemplate sets Archived at once and returns the status before | fe:clavia/templates/api/list.ts | n/a: front-end file |
| code-app: clavia/templates/list/statusActions.tsx | code-app | Archive in the row ⋯, Name ▾ and the Status cell, for who may only, with the toast and Undo | fe:clavia/templates/list/statusActions.tsx | n/a: front-end file |
| automation: Template Archive (new) | automation | a QA automation archives legal_template, holds the line until Undo time passes, and checks who may | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-archive | archiveTemplate sets Archived at once and returns the status before — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.archive.r.archive-with-no-dialog-and-undo, legal-template.archive.r.archive-keeps-versions-comments-and-activity | proof.archive-from-the-row-asks-nothing-keeps-everything-and-logs-once | none | frontend | n/a: built | none: one template at a time | none |
| task:api-undo-and-finish-archive | undoArchive puts back the status; finishArchive writes the one line — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.archive.r.archive-with-no-dialog-and-undo | proof.archive-undo-puts-it-back-writes-no-line-and-moves-last-updated-twice | none | frontend | n/a: built | none: one template at a time | none |
| task:screen-archive-entries | Archive in the row ⋯, Name ▾ and the Status cell, for who may only, with the toast and Undo — done on templates-fe | frontend | code-app: clavia/templates/list/statusActions.tsx | legal-template.archive.r.who-may, legal-template.archive.r.archive-with-no-dialog-and-undo | proof.archive-delete-and-publish-are-the-owners-and-a-legal-admins-only, proof.status-cell-and-details-offer-only-the-changes-that-make-sense | none | frontend | n/a: built | none: one template at a time | none |
| task:test-archive | list.test.ts and use.test.ts name the archive proofs — done on templates-fe | test | test: archive, undo, who may, offered nowhere | legal-template.archive.r.who-may, legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | proof.archive-takes-it-out-of-intake-and-a-picked-form-says-no-longer-available | none | test | n/a: built | none: one template at a time | none |
| task:be-archive-automation | a QA automation archives legal_template, holds the line until Undo time passes, and checks who may — owed | backend | automation: Template Archive (new) | legal-template.archive.r.who-may, legal-template.archive.r.archive-with-no-dialog-and-undo | proof.archive-from-the-row-asks-nothing-keeps-everything-and-logs-once | none | backend | ua:automation-agent | none: one template at a time | none |
| task:test-archive-drafted-document | a test proves a drafted document is unchanged by an archive (no test on this branch yet) — owed | test | test: archive with a drafted document | legal-template.archive.r.drafted-documents-are-untouched | proof.archive-and-delete-leave-a-drafted-document-as-it-was | none | test | ua:test-author-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
