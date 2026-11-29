---
id: tasks.legal-template-suggestion-create
kind: tasks
slice: slice.legal-template-suggestion-create
change: chg.2026-11-30.legal-template-suggestion-create
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-suggestion-create

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 5 | the gap rows and the action's rules this slice builds |
| proofs | 3 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "state: 'waiting'," | app |
| automation: Create Template Suggestion | automation | the real backend for legal-template-suggestion.create | none yet | new, searched: legal-template-suggestion in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-createsuggestion | `createSuggestion` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line | proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-trackedchange | `trackedChange` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line | proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-waitingsuggestionsof | `waitingSuggestionsOf` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line | proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-suggestionmarks | `clavia/templates/page/review/SuggestionMarks.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/SuggestionMarks.tsx | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line | proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change | task:api-createsuggestion | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "a tracked change is kept as a waiting suggestion", in `clavia/templates/api/review.test.ts` | test | test: a tracked change is kept as a waiting suggestion | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | proof.template-suggestion-a-tracked-change-waits | task:api-createsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "a tracked change from Word is kept in Word mode too", in `clavia/templates/api/review.test.ts` | test | test: a tracked change from Word is kept in Word mode too | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | proof.template-suggestion-a-tracked-change-waits | task:api-createsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-suggestion-create | the real automation: Create Template Suggestion (new, searched: suggestion in backend/entities) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Create Template Suggestion | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line | proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change | task:api-createsuggestion | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-suggestion-create | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change | legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change, proof.template-suggestion-a-new-placeholder-is-one-suggestion | task:backend-suggestion-create | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-suggestion-a-tracked-change-waits, proof.template-suggestion-a-word-session-gives-one-per-tracked-change, proof.template-suggestion-a-new-placeholder-is-one-suggestion. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
