---
id: tasks.legal-template-suggestion-accept
kind: tasks
slice: slice.legal-template-suggestion-accept
change: chg.2026-11-30.legal-template-suggestion-accept
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-suggestion-accept

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 5 | the gap rows and the action's rules this slice builds |
| proofs | 8 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/who.ts "return mayManage(t, p) && !ro && !word" | app |
| automation: Settle Template Suggestion | automation | the real backend for legal-template-suggestion.accept | none yet | new, searched: legal-template-suggestion in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-acceptsuggestion | `acceptSuggestion` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-settleallfrom | `settleAllFrom` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-applychange | `applyChange` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-sectionof | `sectionOf` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-suggestionmarks | `clavia/templates/page/review/SuggestionMarks.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/SuggestionMarks.tsx | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | task:api-acceptsuggestion | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "the owner or a Legal Admin accepts", in `clavia/templates/api/review.test.ts` | test | test: the owner or a Legal Admin accepts | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | proof.template-suggestion-only-the-owner-and-legal-admins-settle | task:api-acceptsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "legal-template-suggestion.r.who-sees-the-marks", in `clavia/templates/page/review/review.dom.test.ts` | test | test: legal-template-suggestion.r.who-sees-the-marks | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | proof.template-suggestion-only-the-owner-and-legal-admins-settle | task:api-acceptsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-suggestion-accept | the real automation: Settle Template Suggestion (new, searched: suggestion in backend/entities) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Settle Template Suggestion | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | task:api-acceptsuggestion | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-suggestion-accept | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author | legal-template-suggestion.accept, legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author, proof.template-suggestion-word-mode-settles-only-in-word, proof.template-review-journey-suggest-step-23, proof.template-suggestion-a-new-placeholder-is-one-suggestion, proof.template-suggestion-accept-goes-into-the-draft, proof.template-review-journey-suggest-step-25, proof.tpl-accepting-a-suggestion-puts-it-in-the-draft-and-publishes-nothing | task:backend-suggestion-accept | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-suggestion-only-the-owner-and-legal-admins-settle, proof.template-suggestion-accept-all-of-one-author, proof.template-suggestion-word-mode-settles-only-in-word, proof.template-review-journey-suggest-step-23, proof.template-suggestion-a-new-placeholder-is-one-suggestion, proof.template-suggestion-accept-goes-into-the-draft, proof.template-review-journey-suggest-step-25, proof.tpl-accepting-a-suggestion-puts-it-in-the-draft-and-publishes-nothing. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
