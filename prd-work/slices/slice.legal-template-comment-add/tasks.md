---
id: tasks.legal-template-comment-add
kind: tasks
slice: slice.legal-template-comment-add
change: chg.2026-11-30.legal-template-comment-add
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-comment-add

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 8 | the gap rows and the action's rules this slice builds |
| proofs | 9 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "export async function addComment(templateId: string, text: string" | app |
| automation: Add Template Comment | automation | the real backend for legal-template-comment.add | none yet | new, searched: legal-template-comment in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-addcomment | `addComment` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-threadsof | `threadsOf` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-orderthreads | `orderThreads` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-cleantext | `cleanText` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-newclientid | `newClientId` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-commentspane | `clavia/templates/page/review/CommentsPane.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/CommentsPane.tsx | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | task:api-addcomment | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:screen-commentsbutton | `clavia/templates/page/review/CommentsButton.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/CommentsButton.tsx | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | task:api-addcomment | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "proof.template-comment-on-selected-words", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-on-selected-words | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words | proof.template-comment-on-selected-words | task:api-addcomment | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "proof.template-comment-who-sees-and-who-writes", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-who-sees-and-who-writes | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words | proof.template-comment-who-sees-and-who-writes | task:api-addcomment | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-3 | a unit test, "proof.template-comment-plus-comment-on-the-whole-template", in `clavia/templates/page/review/review.dom.test.ts` | test | test: proof.template-comment-plus-comment-on-the-whole-template | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words | proof.template-comment-plus-comment-on-the-whole-template | task:api-addcomment | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-4 | a unit test, "proof.template-comment-the-empty-pane", in `clavia/templates/page/review/review.dom.test.ts` | test | test: proof.template-comment-the-empty-pane | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words | proof.template-comment-the-empty-pane | task:api-addcomment | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-comment-add | the real automation: Add Template Comment (new, searched: comment in backend/entities for legal_template; none writes template threads) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Add Template Comment | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.only-those-who-may-comment | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | task:api-addcomment | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-comment-add | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author | legal-template-comment.add, legal-template-comment.add.r.a-comment-on-selected-words | proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author, proof.template-comment-a-long-comment-typed-fast-then-deleted, proof.template-comment-a-long-selection-is-quoted-whole, proof.template-comment-plus-comment-on-the-whole-template, proof.template-comment-who-sees-and-who-writes, proof.template-comment-open-first-then-in-wording-order, proof.template-comments-long-content, proof.template-comment-the-empty-pane | task:backend-comment-add | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-comment-on-selected-words, proof.template-comment-the-server-names-the-author, proof.template-comment-a-long-comment-typed-fast-then-deleted, proof.template-comment-a-long-selection-is-quoted-whole, proof.template-comment-plus-comment-on-the-whole-template, proof.template-comment-who-sees-and-who-writes, proof.template-comment-open-first-then-in-wording-order, proof.template-comments-long-content, proof.template-comment-the-empty-pane. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
