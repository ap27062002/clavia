---
id: tasks.legal-template-comment-reply
kind: tasks
slice: slice.legal-template-comment-reply
change: chg.2026-11-30.legal-template-comment-reply
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-comment-reply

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
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "setThread(threadId, { replies: [...c.replies, reply] })" | app |
| automation: Reply To Template Comment | automation | the real backend for legal-template-comment.reply | none yet | new, searched: legal-template-comment in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-replytocomment | `replyToComment` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-comment.reply, legal-template-comment.reply.r.a-reply-joins-the-thread | proof.template-comment-the-server-names-the-author, proof.template-comment-a-reply-joins-the-end-of-the-thread | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-commentspane | `clavia/templates/page/review/CommentsPane.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/CommentsPane.tsx | legal-template-comment.reply, legal-template-comment.reply.r.a-reply-joins-the-thread | proof.template-comment-the-server-names-the-author, proof.template-comment-a-reply-joins-the-end-of-the-thread | task:api-replytocomment | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "proof.template-comment-a-reply-joins-the-end-of-the-thread", in `clavia/templates/api/review.test.ts` | test | test: proof.template-comment-a-reply-joins-the-end-of-the-thread | legal-template-comment.reply, legal-template-comment.reply.r.a-reply-joins-the-thread | proof.template-comment-a-reply-joins-the-end-of-the-thread | task:api-replytocomment | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "proof.template-comment-a-lost-answer-is-looked-for-once", in `clavia/templates/api/commentLost.test.ts` | test | test: proof.template-comment-a-lost-answer-is-looked-for-once | legal-template-comment.reply, legal-template-comment.reply.r.a-reply-joins-the-thread | proof.template-comment-a-lost-answer-is-looked-for-once | task:api-replytocomment | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-comment-reply | the real automation: Reply To Template Comment (new, searched: comment in backend/entities) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Reply To Template Comment | legal-template-comment.reply, legal-template-comment.reply.r.a-reply-joins-the-thread | proof.template-comment-the-server-names-the-author, proof.template-comment-a-reply-joins-the-end-of-the-thread | task:api-replytocomment | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-comment-reply | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-comment-the-server-names-the-author, proof.template-comment-a-reply-joins-the-end-of-the-thread | legal-template-comment.reply, legal-template-comment.reply.r.a-reply-joins-the-thread | proof.template-comment-the-server-names-the-author, proof.template-comment-a-reply-joins-the-end-of-the-thread | task:backend-comment-reply | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-comment-the-server-names-the-author, proof.template-comment-a-reply-joins-the-end-of-the-thread. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
