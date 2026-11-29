---
id: tasks.legal-template-suggestion-reject
kind: tasks
slice: slice.legal-template-suggestion-reject
change: chg.2026-11-30.legal-template-suggestion-reject
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-suggestion-reject

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 3 | the gap rows and the action's rules this slice builds |
| proofs | 3 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "export const rejectSuggestion = (suggestionId: string) => settle(suggestionId, 'rejected')" | app |
| automation: Settle Template Suggestion | automation | the real backend for legal-template-suggestion.reject | none yet | new, searched: legal-template-suggestion in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-rejectsuggestion | `rejectSuggestion` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected, legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-settleallfrom | `settleAllFrom` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected, legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-suggestionmarks | `clavia/templates/page/review/SuggestionMarks.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/SuggestionMarks.tsx | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected, legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author | task:api-rejectsuggestion | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "a rejected change leaves the draft and Last updated as they were", in `clavia/templates/api/review.test.ts` | test | test: a rejected change leaves the draft and Last updated as they were | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected | proof.template-suggestion-word-mode-settles-only-in-word | task:api-rejectsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "legal-template-suggestion.reject: Reject leaves the draft as it was", in `clavia/templates/page/review/review.dom.test.ts` | test | test: legal-template-suggestion.reject: Reject leaves the draft as it was | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected | proof.template-suggestion-word-mode-settles-only-in-word | task:api-rejectsuggestion | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-suggestion-reject | the real automation: Settle Template Suggestion (new) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Settle Template Suggestion | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected, legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author | task:api-rejectsuggestion | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-suggestion-reject | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author | legal-template-suggestion.reject, legal-template-suggestion.reject.r.how-a-suggestion-is-rejected | proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author, proof.template-suggestion-reject-leaves-the-draft | task:backend-suggestion-reject | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-suggestion-word-mode-settles-only-in-word, proof.template-suggestion-reject-all-of-one-author, proof.template-suggestion-reject-leaves-the-draft. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- No code-vs-book difference was found in this slice.
