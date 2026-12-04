---
id: tasks.legal-review-answer-unverify
kind: tasks
slice: slice.legal-review-answer-unverify
change: chg.2026-12-04.legal-review-answer-unverify
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-answer-unverify

This is a build-only slice on the frontend: the change touches one action page and one field row, and both
keep their book text, so `plan-tasks`' `start.py` refuses for want of a proof row agreed for a new rule.
The plan below is the same shape the merged build-only slices `slice.lb-1988-review-table-cells-and-columns`
and `slice.lb-1986-review-tables-list-foundation` use, one row per piece of the change. One data module and
one screen file: all of it lands in one worktree and one pull request.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/data/reviewTablesSample.ts` and `app/src/data/reviewTables.ts`: the answer gains `verifiedOn`, written by every verify path (`verifyAnswer` with true, `setAnswer`, `verifyColumn`) and emptied by an unverify, so the date a verification was made is there to empty and to put back | UI | legal-review-answer.f.verified-on, legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | proof.review-table-unverify-clears-and-undo-restores (to be written by write-proofs for legal-review-answer.unverify) | this PR |
| task.2 | `app/src/data/reviewTables.ts`: the unverify path of `verifyAnswer(tableId, answerId, false)` returns who verified it and when, leaves the value, empty kind, reasoning, citations, flag and unreadable mark as they are, writes History's line `removed the verification`, and leaves the Needs review mark off; `verifyAnswer(tableId, answerId, true, {by, on})` sets them back for Undo | UI | legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified, legal-review-answer.unverify.r.undo-verifies-it-again, legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify, legal-review-answer.unverify.t.history-removed-the-verification | proof.review-table-unverify-clears-and-undo-restores (to be written by write-proofs for legal-review-answer.unverify) | this PR |
| task.3 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: the card's Verified control takes the book's own words and hover, `Verified · click to unverify`, keeps its pressed state, and calls the one store call any screen's Verified control presses | UI | legal-review-answer.unverify.t.click-to-unverify, legal-review-answer.unverify | proof.review-table-verified-control-words (to be written by write-proofs for legal-review-answer.unverify) | this PR |
| task.4 | `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: an unverify shows `Verification removed` in the one message area with Undo, which stays 10 seconds and puts the verification back by the person and on the date it had before, not by whoever pressed Undo | UI | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification, legal-review-answer.unverify.r.undo-verifies-it-again | proof.review-table-unverify-clears-and-undo-restores (same row as task.1) | this PR |
| task.5 | `app/src/data/reviewTables.test.ts` and `app/src/clavia/reviewTables/ReviewTableScreen.dom.test.ts`: the store's unverify and its Undo (the value, the emptied by and on, History's line, the mark staying off), and the card's control's words and message | UI | all 9 rows of chg.md, through tasks 1 to 4 | the two proof rows named above | this PR |

## Not run
None: this slice builds no backend item (`backend/` is untouched, the store is sample data in the app), so
no task waits on UnifyApps Headless, a tenant, or a Studio case.
