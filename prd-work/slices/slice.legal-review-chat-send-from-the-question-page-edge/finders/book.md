---
finder: book
slice: slice.legal-review-chat-send-from-the-question-page-edge
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rule is one sentence with three different behaviours, and an example question that sends at once has to pass through the same path as a typed one | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft binds the example press, the spaces-only box and the unsent draft together; sending the example by a second code path would drift from the typed send the next rule states | legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question |
| book.2 | The draft belongs to the browser and the person, not to the table, so it must survive leaving the page without a table being made | the rule names no store and the thing it sits on holds a chat, not a browser draft; the open question o.01 says where it lives is not decided | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft |
