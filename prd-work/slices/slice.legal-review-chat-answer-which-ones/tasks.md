---
id: tasks.lb-1854-answer-which-ones
kind: tasks
slice: slice.legal-review-chat-answer-which-ones
change: chg.2026-12-03.lb-1854-answer-which-ones
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-chat-answer-which-ones

This is a build-only slice on the frontend: the change touches one action page of the book and adds no grid
row of its own, so `cases.md` holds the action and no ripple row, and `plan-tasks`' `start.py` refuses for want
of an agreed proof row. The plan below is the same shape the merged build-only slices
`slice.lb-1986-review-tables-list-foundation` and `slice.lb-1989-review-table-chat-panel` use, one row per
piece of the change. Everything it builds reads `app/src/data/reviewTables.ts` over
`app/src/data/reviewTablesSample.ts`; there is no backend.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The store gains the which-ones count: `app/src/data/reviewTables.ts` — a function that reads the store's rows, columns and answers for a table and counts the documents that match a value, an over/under amount in one currency, an option of a Single select / Multi select / Yes / No column, presence, or a column's answers across the table; `app/src/data/reviewTablesSample.ts` gains the reply shape a counted answer needs (chips with a value and a filter effect), and `app/src/data/reviewTables.test.ts` covers the counts, the words and another-currency answers left out | UI | legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed, legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days, legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option, legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer, legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | proof.which-ones-counts-the-cells (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.2 | The which-ones branch in `chatAnswerIdFor` and its reply: 5 or fewer says These N: with a chip per document carrying its value; more than 5 says `<Column> is <value> for N of M` and waits on the card List them here, or filter the table? with Filter the table recommended; none says None of the M documents has a `<Column>` that is `<value>`; a words or another-currency answer is said with chips | UI | legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed, legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips, legal-review-chat.answer-which-ones.r.none-none-documents-column-value | proof.which-ones-lists-five-or-fewer-in-the-chat (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.3 | The card's two answers in `answerChatCard`: List them numbers up to 50 matches with their values and then says and N more in the table with Filter the table; Filter the table filters the asker's own view through `legal-review-view.change-from-chat`, says Filtered the table to the N. Show all M and offers Undo | UI | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | proof.which-ones-more-than-five-asks-then-lists-or-filters (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.4 | The chat column's own DOM tests beside the screen (`ReviewTableChat.dom.test.ts`): a which ones ask shows its answer with a chip each, the card with Filter the table recommended, the filter changing only the asker's view with Undo, and the None line when nothing matches | UI | legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed, legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter, legal-review-chat.answer-which-ones.r.none-none-documents-column-value | proof.which-ones-answer-shows-in-the-chat (to be written by write-proofs for feat.review-table-chat-answers) | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test Studio
case. The chat column itself, its ask box and its card drawing are LB-1989's, already merged; this slice adds
only the which-ones answer over them.
