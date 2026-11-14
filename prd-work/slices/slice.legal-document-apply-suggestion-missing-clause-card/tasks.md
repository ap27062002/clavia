---
slice: slice.legal-document-apply-suggestion-missing-clause-card
kind: tasks
status: done
---

# Tasks: a missing clause's card adds the playbook's wording where the run placed it

Step S5 of the line. Built directly on branch book/lb-632-missing-clause-suggestions, commit
5d72261c. One task per code area touched, each naming its book rows and its proof.

## Task 1 — read the run's place off the clause row
Rows: legal-document.apply-suggestion.r.a-missing-clause-gets-a-card,
legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause.
Proofs: t.01.
Files: `app/src/review/logic/reviewClauseRows.ts`, `app/src/review/logic/reviewClauses.ts`
(`AddPlace` type).
Scale/order: no backend change; purely a frontend mapping task, runs before every other task
(everything else reads `clause.addAt`).

## Task 2 — find the paragraph to add after
Rows: legal-document.apply-suggestion.r.where-a-missing-clause-goes,
legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number.
Proofs: t.02, t.04, t.05.
Files: `app/src/review/logic/sectionNumbers.ts` (`addPointFor`, `nextNumber`).
Order: after Task 1 (needs `AddPlace`); before Task 4 (the Word host calls it).

## Task 3 — offer the playbook's drafted wordings on an add
Rows: legal-document.apply-suggestion.r.a-missing-clause-gets-a-card,
legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording.
Proofs: t.01, t.06.
Files: `app/src/review/logic/playbookOptions.ts` (`offeringWordingsToAdd`).
Order: after Task 1.

## Task 4 — write the add through the engine, and keep Undo's record
Rows: legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted,
legal-document.undo-suggestion.r.undo-takes-an-insert-out.
Proofs: t.03, t.07.
Files: `app/src/review/session/useWordActions.ts` (`engineClauseFor`, `withAdded`, the undo
branch), `app/src/review/logic/reviewClauses.ts` (`toAddEngineClause`), `app/src/documentHost/types.ts`
(`addPoint?`), `app/src/word/useWordHost.ts` (`addPoint` implementation).
Order: after Tasks 1 and 2 (needs `addAt` and `addPointFor`).
Agent/side: frontend only; UnifyApps Headless not touched (no automation or object change — the
review clause row's fields `insert_after_number`/`insert_after_title`/`should_add` already exist
and are read-only here).

## Task 5 — keep an inserted clause under Missing
Rows: legal-document.run-playbook.r.an-inserted-clause-stays-under-missing.
Proofs: t.08.
Files: `app/src/review/logic/appliedPositions.ts`.
Order: after Task 4 (reads `addLabel` set by Task 6's card plumbing through `detail.suggestion`).

## Task 6 — the card's words: Add, where it goes, Added
Rows: legal-document.apply-suggestion.r.where-a-missing-clause-goes,
legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted.
Proofs: t.02, t.03.
Files: `app/src/review/labels.ts` (`ADD_MODE_LABEL`), `app/src/review/parts/CardControls.tsx`
(`verb` on `ApplyMenu`/`ApplyModeItem`), `app/src/review/parts/SuggestionCard.tsx` (`addLabel`
line, "Added" state, `canComment` for an all-new wording).
Order: after Tasks 1-4 (reads `addAt`/`addLabel`/the add plumbing).

## Task 7 — tests
Rows: all of the above.
Proofs: t.01-t.09.
Files: `app/src/review/logic/__tests__/addMissingClause.test.ts` (new),
`app/src/review/logic/__tests__/reviewClauseRows.test.ts` (updated for `should_add: false`).
Order: last; run with the full `vitest` suite, not isolated, per CLAUDE.md "check related before
fixing".

## Not a task of this slice
The web `DocumentHost`'s `addPoint` (open point o.01) is out of scope: it needs the pending QA
backend change to `should_add` first. No task here attempts it.
