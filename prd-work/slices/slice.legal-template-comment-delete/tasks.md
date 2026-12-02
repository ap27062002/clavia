---
id: tasks.legal-template-comment-delete
kind: tasks
slice: slice.legal-template-comment-delete
change: chg.2026-11-30.legal-template-comment-delete
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-comment-delete

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 4 | the gap rows and the action's rules this slice builds |
| proofs | 5 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "'You do not have permission to delete this thread.'" | app |
| automation: Delete Template Comment | automation | the real backend for legal-template-comment.delete | none yet | new, searched: legal-template-comment in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-deletecommentthread | `deleteCommentThread` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.delete, legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-takes-the-whole-thread, legal-template-comment.delete.r.the-commented-line-stays | proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-maydeletethread | `mayDeleteThread (who.ts)` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.delete, legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-takes-the-whole-thread, legal-template-comment.delete.r.the-commented-line-stays | proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-commentspane | `clavia/templates/page/review/CommentsPane.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/CommentsPane.tsx | legal-template-comment.delete, legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-takes-the-whole-thread, legal-template-comment.delete.r.the-commented-line-stays | proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted | task:api-deletecommentthread | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:screen-activitytab | `clavia/templates/page/details/ActivityTab.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/details/ActivityTab.tsx | legal-template-comment.delete, legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-takes-the-whole-thread, legal-template-comment.delete.r.the-commented-line-stays | proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted | task:api-deletecommentthread | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "proof.template-comment-who-may-delete", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-who-may-delete | legal-template-comment.delete, legal-template-comment.delete.r.who-may | proof.template-comment-who-may-delete | task:api-deletecommentthread | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "proof.template-comment-delete-asks-takes-the-thread-keeps-the-line", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-delete-asks-takes-the-thread-keeps-the-line | legal-template-comment.delete, legal-template-comment.delete.r.who-may | proof.template-comment-delete-asks-takes-the-thread-keeps-the-line | task:api-deletecommentthread | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-comment-delete | the real automation: Delete Template Comment (new, searched: comment in backend/entities) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Delete Template Comment | legal-template-comment.delete, legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-takes-the-whole-thread, legal-template-comment.delete.r.the-commented-line-stays | proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted | task:api-deletecommentthread | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-comment-delete | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted | legal-template-comment.delete, legal-template-comment.delete.r.who-may | proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted, proof.template-comment-delete-asks-takes-the-thread-keeps-the-line, proof.template-comment-delete-undo-brings-it-back, proof.template-review-journey-archive-step-15 | task:backend-comment-delete | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-comment-who-may-delete, proof.template-comment-a-long-comment-typed-fast-then-deleted, proof.template-comment-delete-asks-takes-the-thread-keeps-the-line, proof.template-comment-delete-undo-brings-it-back, proof.template-review-journey-archive-step-15. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
