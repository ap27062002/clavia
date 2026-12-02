---
id: tasks.legal-template-clone-edge
kind: tasks
slice: slice.legal-template-clone-edge
change: chg.2026-11-30.legal-template-clone-edge
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-clone-edge

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-list | features.md row whose part holds the touched action |
| rows to cover | 2 | the rules this slice builds |
| proofs | 2 | prd/proofs.md |
| build items | 2 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/who.ts | code-app | can('clone') offers Clone to the owner only when nothing is published | fe:clavia/templates/who.ts | n/a: front-end file |
| automation: Template Clone (new) | automation | the Clone automation refuses a non-owner on a never-published template and takes no name lock | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:who-clone-owner-only | can('clone') offers Clone to the owner only when nothing is published — done on templates-fe | frontend | code-app: clavia/templates/who.ts | legal-template.clone.r.no-published-version-no-clone-for-others | proof.clone-a-never-published-draft-is-offered-to-its-owner-only | none | frontend | n/a: built | none: one template at a time | none |
| task:test-clone-edge | list.test.ts names both edge proofs — done on templates-fe | test | test: never published; two at once | legal-template.clone.r.no-published-version-no-clone-for-others, legal-template.clone.r.two-clones-at-once-make-two-copies | proof.clone-a-never-published-draft-is-offered-to-its-owner-only, proof.clone-two-clones-at-once-make-two-drafts-of-one-name | none | test | n/a: built | none: one template at a time | none |
| task:be-clone-edge | the Clone automation refuses a non-owner on a never-published template and takes no name lock — owed | backend | automation: Template Clone (new) | legal-template.clone.r.no-published-version-no-clone-for-others, legal-template.clone.r.two-clones-at-once-make-two-copies | proof.clone-two-clones-at-once-make-two-drafts-of-one-name | none | backend | ua:automation-agent | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
