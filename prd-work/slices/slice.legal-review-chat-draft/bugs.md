---
id: bugs.lb-1793-legal-review-chat-draft
slice: slice.legal-review-chat-draft
---

# Bugs found during slice.legal-review-chat-draft

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.draft-answers-absent | S1 | The chat answers no draft: `chatAnswerIdFor` has no draft, notice or email branch, so a draft message falls through to the last fixed answer, and no sample answer is a notice letter, an email, a not-verified line, a Which contract reply or a Write N drafts card, where the book decides all nine draft rules | fe:data/reviewTables.ts "export function chatAnswerIdFor(text: string): string {" | code | book is right: legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already decides every draft rule
with five worked examples. Grepped `app/src` for the other places a Review Tables chat answer is named and not
built (`LB-1988`, `LB-1990`, `LB-1991`, `ours: no-code-yet`): the store's other chat answers are the ones
LB-1989 built, and each remaining ticket's page is its own entry point, not a brother of this miss.
