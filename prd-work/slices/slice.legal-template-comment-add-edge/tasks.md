---
id: tasks.legal-template-comment-add-edge
kind: tasks
slice: slice.legal-template-comment-add-edge
change: chg.2026-11-30.legal-template-comment-add-edge
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-comment-add-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 6 | the gap rows and the action's rules this slice builds |
| proofs | 6 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "if (!words || !mayChangeRole(t, person)) continue" | app |
| automation: Add Template Comment | automation | the real backend for legal-template-comment.add | none yet | new, searched: legal-template-comment in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-addcommentsfromword | `addCommentsFromWord` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-setcommentfault | `setCommentFault` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-sendonce | `sendOnce (inside addComment)` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-cleantext | `cleanText` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-orderthreads | `orderThreads` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-commentspane | `clavia/templates/page/review/CommentsPane.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/CommentsPane.tsx | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | task:api-addcommentsfromword | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "proof.template-comment-a-lost-answer-is-looked-for-once", in `clavia/templates/api/commentLost.test.ts` | test | test: proof.template-comment-a-lost-answer-is-looked-for-once | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer | proof.template-comment-a-lost-answer-is-looked-for-once | task:api-addcommentsfromword | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "proof.template-comment-a-comment-made-in-word", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-a-comment-made-in-word | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer | proof.template-comment-a-comment-made-in-word | task:api-addcommentsfromword | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-3 | a unit test, "proof.template-comment-an-empty-comment-or-reply-is-not-sent", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-an-empty-comment-or-reply-is-not-sent | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer | proof.template-comment-an-empty-comment-or-reply-is-not-sent | task:api-addcommentsfromword | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-4 | a unit test, "proof.template-comment-plus-comment-on-the-whole-template", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-plus-comment-on-the-whole-template | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer | proof.template-comment-plus-comment-on-the-whole-template | task:api-addcommentsfromword | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-comment-add-edge | the real automation: Add Template Comment (new) and the Word return automation (new); searched: comment in backend/entities replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Add Template Comment | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer, legal-template-comment.add.r.an-empty-comment-is-not-sent, legal-template-comment.add.r.comments-on-an-older-version | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | task:api-addcommentsfromword | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-comment-add-edge | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer | proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once, proof.template-comment-an-empty-comment-or-reply-is-not-sent, proof.template-comment-none-on-an-older-version, proof.template-comment-each-action-writes-one-activity-line, proof.template-comment-plus-comment-on-the-whole-template | task:backend-comment-add-edge | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-comment-a-comment-made-in-word, proof.template-comment-a-lost-answer-is-looked-for-once, proof.template-comment-an-empty-comment-or-reply-is-not-sent, proof.template-comment-none-on-an-older-version, proof.template-comment-each-action-writes-one-activity-line, proof.template-comment-plus-comment-on-the-whole-template. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- A code-vs-book difference is recorded in today.md section 6; the build did not fix it.
