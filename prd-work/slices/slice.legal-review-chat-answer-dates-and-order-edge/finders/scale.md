---
finder: scale
slice: slice.legal-review-chat-answer-dates-and-order-edge
status: done
---

# Hard parts found by reading: scale

Read limits.md (4 rows, all 'not shown'), then each line. All four are in Chat Answers or the gate, which the touched action calls; none was changed by v6.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The column read takes 500 columns; the link's fallback column is the first of that list, so a table past 500 columns could pick from a partial list | the v6 fallback reads this list; but a table holds at most 100 columns (Add Columns refuses more), so 500 always covers it | be:docs/features/review-tables/automations/review-table-chat-answers.ts "limit: 500," |
| scale.2 | Rows and each column's answers are read 10,000 at a time; a table past 10,000 documents would list links from a partial read | v6 adds no read; links are made only for the at most 50 listed rows; 10,000 is the book's document cap, unchanged by this change | be:docs/features/review-tables/automations/review-table-chat-answers.ts "limit: 10000," |
