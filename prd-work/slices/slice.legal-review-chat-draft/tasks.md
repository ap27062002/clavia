---
id: tasks.lb-1793-legal-review-chat-draft
kind: tasks
slice: slice.legal-review-chat-draft
change: chg.2026-12-04.legal-review-chat-draft
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-chat-draft

This is a build-only slice on the frontend: the change touches one action page of the book but adds no grid
row of its own, so `cases.md` holds no action, ripple, part-way, step-kind or history row, and `plan-tasks`'
`start.py` refuses for want of an agreed proof row. The plan below is the same shape the merged build-only
slices `slice.lb-1989-review-table-chat-panel` and `slice.lb-1988-review-table-cells-and-columns` use, one row
per piece of the change. Everything it builds reads and writes `app/src/data/reviewTables.ts` over
`app/src/data/reviewTablesSample.ts`; there is no backend.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/data/reviewTables.ts`: a draft branch in `chatAnswerIdFor` ahead of the generic column test, matching a notice of non-renewal and an email about a term, and the Which contract reply when no counterparty is named | UI | legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal, legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example | proof.review-table-chat-draft-answers-a-draft (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.2 | `app/src/data/reviewTablesSample.ts`: the fixed draft answers — the notice of non-renewal (lead line, then the letter filled from the answers and signed with the asker's name, without our own deadline), and the email (lead line, Subject, greeting, the points with their clauses, a closing) | UI | legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under, legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | proof.review-table-chat-draft-a-notice-and-an-email (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.3 | `app/src/data/reviewTablesSample.ts` and `app/src/data/reviewTables.ts`: an answer a draft needs that has no column is read from the counterparty's document, citing the clause, with no column added or offered, and the not-verified line for an answer drafted from that is not verified | UI | legal-review-chat.draft.r.table-chat-draft-reads-answers-needs, legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | proof.review-table-chat-draft-reads-a-missing-answer-from-the-document (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.4 | `app/src/data/reviewTablesSample.ts`: the several-drafts path — one draft per counterparty up to 5, and above 5 the confirm card That's N drafts with Write N drafts (Recommended) and Cancel, Cancel writing none | UI | legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | proof.review-table-chat-draft-to-several-and-the-card (to be written by write-proofs for feat.review-table-chat-answers) | this PR |
| task.5 | `app/src/data/reviewTables.test.ts`: the draft branch's order ahead of the column test, the notice and email answers, the document-read answer, the not-verified line, the Which contract reply and the N-drafts card, and that nothing is sent and no column is added | UI | all nine rules of `legal-review-chat.draft.r.*`, through tasks 1 to 4 | the four proof rows named above | this PR |

## Not run
None: this slice builds no backend item (`backend/` is untouched, the store is sample data in the app), so no
task waits on UnifyApps Headless, a tenant, or a Studio case.
