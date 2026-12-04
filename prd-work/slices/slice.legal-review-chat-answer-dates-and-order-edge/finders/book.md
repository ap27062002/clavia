---
finder: book
slice: slice.legal-review-chat-answer-dates-and-order-edge
status: done
---

# Hard parts found by reading: book

Read: part-10-review-tables/legal-review-chat/answer-dates-and-order.md (the rule, its example and cases), legal-review-chat/00-about.md, legal-review-table/00-about.md (conditions), the decision dec.2026-10-27.pm-is-the-reference.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rule says a name opens the document at "that column's clause", but the small table can show several columns; the book names no column, and its one example opens Kestrel at the renewal clause while the reply also counts notice deadlines | the code must pick one column per link; only the example says which | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document · legal-review-chat.answer-dates-and-order.x.renew-before-january |
| book.2 | The condition lets a Review person open only their own rows' documents and View none; the rule says the name opens the document "for whoever may open it", so the opening side must check too, not only which links Clavia shows | the who-may case row legal-review-chat.answer-dates-and-order.k.who-may points at the rule; this PR builds only the backend half | legal-review-table.c.may-open-the-document · legal-review-chat.answer-dates-and-order.k.who-may |
