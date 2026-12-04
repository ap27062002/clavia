---
finder: scale
slice: slice.legal-review-chat-send-from-the-question-page-edge
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The question the page sends is what a search runs over documents, and the ticket names the 10,000-document limit for a review table | a page that sends a question for every keystroke, or sends a spaces-only box, would run a search the book says must not happen; an example sends at once, so exactly one search per press | target.review-table-documents-limit |
