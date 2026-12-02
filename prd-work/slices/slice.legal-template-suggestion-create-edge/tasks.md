---
id: tasks.legal-template-suggestion-create-edge
kind: tasks
slice: slice.legal-template-suggestion-create-edge
change: chg.2026-11-30.legal-template-suggestion-create-edge
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-suggestion-create-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 4 | the gap rows and the action's rules this slice builds |
| proofs | 4 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "'You can no longer change this template.'" | app |
| automation: Create Template Suggestion | automation | the real backend for legal-template-suggestion.create | none yet | new, searched: legal-template-suggestion in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-createsuggestion | `createSuggestion (Word path)` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.no-suggestion-while-read-only, legal-template-suggestion.create.r.only-who-may-change-makes-one | proof.template-review-an-editor-removed-while-in-word, proof.template-review-an-archived-template-is-read-only | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-suggestionmarks | `clavia/templates/page/review/SuggestionMarks.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/SuggestionMarks.tsx | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.no-suggestion-while-read-only, legal-template-suggestion.create.r.only-who-may-change-makes-one | proof.template-review-an-editor-removed-while-in-word, proof.template-review-an-archived-template-is-read-only | task:api-createsuggestion | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "only someone who may change the template makes one", in `clavia/templates/api/review.test.ts` | test | test: only someone who may change the template makes one | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | proof.template-review-an-editor-removed-while-in-word | task:api-createsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "no suggestion on an Archived template", in `clavia/templates/api/review.test.ts` | test | test: no suggestion on an Archived template | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | proof.template-review-an-editor-removed-while-in-word | task:api-createsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-3 | a unit test, "an Editor taken off the list, or made a Commenter, can change nothing more from Word", in `clavia/templates/api/review.test.ts` | test | test: an Editor taken off the list, or made a Commenter, can change nothing more from Word | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | proof.template-review-an-editor-removed-while-in-word | task:api-createsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-suggestion-create-edge | the real automation: Create Template Suggestion (new) with the role and read-only checks replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Create Template Suggestion | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.no-suggestion-while-read-only, legal-template-suggestion.create.r.only-who-may-change-makes-one | proof.template-review-an-editor-removed-while-in-word, proof.template-review-an-archived-template-is-read-only | task:api-createsuggestion | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-suggestion-create-edge | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-review-an-editor-removed-while-in-word, proof.template-review-an-archived-template-is-read-only | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | proof.template-review-an-editor-removed-while-in-word, proof.template-review-an-archived-template-is-read-only, proof.template-review-an-older-version-takes-no-suggestion, proof.template-suggestion-only-who-may-change-makes-one | task:backend-suggestion-create-edge | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-review-an-editor-removed-while-in-word, proof.template-review-an-archived-template-is-read-only, proof.template-review-an-older-version-takes-no-suggestion, proof.template-suggestion-only-who-may-change-makes-one. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- A code-vs-book difference is recorded in today.md section 6; the build did not fix it.
