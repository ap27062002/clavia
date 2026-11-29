---
id: tasks.legal-template-suggestion-accept-edge
kind: tasks
slice: slice.legal-template-suggestion-accept-edge
change: chg.2026-11-30.legal-template-suggestion-accept-edge
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-suggestion-accept-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 5 | the gap rows and the action's rules this slice builds |
| proofs | 6 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "if (s.state !== 'waiting') throw new TemplateError('already-settled'" | app |
| automation: Settle Template Suggestion | automation | the real backend for legal-template-suggestion.accept | none yet | new, searched: legal-template-suggestion in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-acceptsuggestion | `acceptSuggestion` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all, legal-template-suggestion.accept.r.nothing-is-settled-while-read-only, legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-suggestionstanding | `suggestionStanding` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all, legal-template-suggestion.accept.r.nothing-is-settled-while-read-only, legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-standing_words | `STANDING_WORDS` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all, legal-template-suggestion.accept.r.nothing-is-settled-while-read-only, legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-suggestionmarks | `clavia/templates/page/review/SuggestionMarks.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/SuggestionMarks.tsx | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all, legal-template-suggestion.accept.r.nothing-is-settled-while-read-only, legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all | task:api-acceptsuggestion | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "only once: an accept or reject of a settled suggestion changes nothing", in `clavia/templates/api/review.test.ts` | test | test: only once: an accept or reject of a settled suggestion changes nothing | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | proof.template-suggestion-already-settled-is-not-settled-again | task:api-acceptsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "whole or not at all", in `clavia/templates/api/review.test.ts` | test | test: whole or not at all | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | proof.template-suggestion-already-settled-is-not-settled-again | task:api-acceptsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-3 | a unit test, "accepting one marks another on the same words as changed", in `clavia/templates/api/review.test.ts` | test | test: accepting one marks another on the same words as changed | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | proof.template-suggestion-already-settled-is-not-settled-again | task:api-acceptsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-4 | a unit test, "a placeholder among accepted words adds its field", in `clavia/templates/api/review.test.ts` | test | test: a placeholder among accepted words adds its field | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | proof.template-suggestion-already-settled-is-not-settled-again | task:api-acceptsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-suggestion-accept-edge | the real automation: Settle Template Suggestion (new) in one transaction replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Settle Template Suggestion | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all, legal-template-suggestion.accept.r.nothing-is-settled-while-read-only, legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all | task:api-acceptsuggestion | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-suggestion-accept-edge | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all, proof.template-review-an-archived-template-is-read-only, proof.template-review-an-older-version-takes-no-suggestion, proof.template-suggestion-two-on-the-same-words, proof.template-suggestion-a-new-placeholder-is-one-suggestion | task:backend-suggestion-accept-edge | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-suggestion-already-settled-is-not-settled-again, proof.template-suggestion-an-accept-lands-whole-or-not-at-all, proof.template-review-an-archived-template-is-read-only, proof.template-review-an-older-version-takes-no-suggestion, proof.template-suggestion-two-on-the-same-words, proof.template-suggestion-a-new-placeholder-is-one-suggestion. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
