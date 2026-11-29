---
id: tasks.legal-template-share-edge
kind: tasks
slice: slice.legal-template-share-edge
change: chg.2026-11-30.legal-template-share-edge
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-share-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 2 | the gap rows and the action's rules this slice builds |
| proofs | 2 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "'You can no longer change this template.'" | app |
| automation: Share Template | automation | the real backend for legal-template.share | none yet | new, searched: legal-template in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-sharetemplate | `shareTemplate` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message | proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-createsuggestion | `createSuggestion (Word path)` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message | proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-sharedialog | `clavia/templates/page/review/ShareDialog.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/ShareDialog.tsx | legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message | proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once | task:api-sharetemplate | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "an Editor taken off the list, or made a Commenter, can change nothing more from Word", in `clavia/templates/api/review.test.ts` | test | test: an Editor taken off the list, or made a Commenter, can change nothing more from Word | legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message | proof.template-review-an-editor-removed-while-in-word | task:api-sharetemplate | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-share-edge | the real automation: Share Template (new) and the Word return automation's role check (new) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Share Template | legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message | proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once | task:api-sharetemplate | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-share-edge | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once | legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message | proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once | task:backend-share-edge | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-review-an-editor-removed-while-in-word, proof.template-share-two-changes-at-once. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- A code-vs-book difference is recorded in today.md section 6; the build did not fix it.
