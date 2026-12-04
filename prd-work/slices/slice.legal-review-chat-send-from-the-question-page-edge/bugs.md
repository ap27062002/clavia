---
id: bugs.legal-review-chat-send-from-the-question-page-edge
slice: slice.legal-review-chat-send-from-the-question-page-edge
kind: bugs
---

# Bugs found during slice.legal-review-chat-send-from-the-question-page-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.question-page-keeps-no-draft | S1 | The Start in chat page follows the book for an example send and an off Send, but not for the draft: the draft effect writes to the browser store only when the page opened from a template (`mode === 'create'`), so what was typed on the question-first page and left unsent is kept nowhere and does not come back, where the book states it is kept as a draft in that browser (Atlas LB-2011) | fe:clavia/reviewTables/CreateReviewTablePage.tsx "if (stage !== 'ask' \|\| mode !== 'create') return" | code | book is right: legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | n/a | n/a |

## Hunt for brothers
No hunt: the gap row is the build loop's, not a person's report. Grepped `app/src` for `readDraft`/`writeDraft`/`DRAFT_KEY` and read every call site: the draft store lives in `CreateReviewTablePage.tsx` alone and is written only on the Create page's own path, so the question-first page is the one place the rule goes unmet and no brother exists.
