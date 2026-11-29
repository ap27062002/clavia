---
id: tasks.legal-template-archive-edge
kind: tasks
slice: slice.legal-template-archive-edge
change: chg.2026-11-30.legal-template-archive-edge
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-archive-edge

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
| code-app: clavia/templates/api/_shared.ts | code-app | allow() refuses any change to an Archived template with the read-only words | fe:clavia/templates/api/_shared.ts | n/a: front-end file |
| code-app: clavia/templates/api/list.ts | code-app | archiveTemplate reclaims an open Word session before it sets Archived | fe:clavia/templates/api/list.ts | n/a: front-end file |
| automation: Template writes (each) | automation | every QA automation that writes legal_template refuses an Archived template | n/a | new, searched: legal_template writers in backend/entities |
| automation: Template Archive (new) | automation | the archive automation reads the open SharePoint session into the draft first | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-read-only-refusal | allow() refuses any change to an Archived template with the read-only words — done on templates-fe | frontend | code-app: clavia/templates/api/_shared.ts | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | proof.archive-a-save-from-a-page-still-open-is-refused | none | frontend | n/a: built | none: one template at a time | none |
| task:api-archive-reclaims-first | archiveTemplate reclaims an open Word session before it sets Archived — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | proof.archive-brings-open-word-sessions-into-the-draft-first | none | frontend | n/a: built | none: one template at a time | none |
| task:test-archive-edge | list.test.ts names both edge proofs — done on templates-fe | test | test: late save and open Word session | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused, legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | proof.archive-a-save-from-a-page-still-open-is-refused, proof.archive-brings-open-word-sessions-into-the-draft-first | none | test | n/a: built | none: one template at a time | none |
| task:be-refuse-late-writes | every QA automation that writes legal_template refuses an Archived template — owed | backend | automation: Template writes (each) | legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | proof.archive-a-save-from-a-page-still-open-is-refused | none | backend | ua:automation-agent | none: one template at a time | none |
| task:be-archive-reclaims-word | the archive automation reads the open SharePoint session into the draft first — owed | backend | automation: Template Archive (new) | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | proof.archive-brings-open-word-sessions-into-the-draft-first | none | backend | ua:automation-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
