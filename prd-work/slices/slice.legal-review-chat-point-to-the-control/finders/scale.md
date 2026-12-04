---
finder: scale
slice: slice.legal-review-chat-point-to-the-control
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | Chat Table v5 builds the list of user ids to name with the table's people first and the owner last, then reads them in one users-by-criteria call with no page size. On a table shared with many people (Share takes up to 500 at once), a read that returns one capped page drops the owner first. `table.owner` is then empty, and the role words read " or someone with Edit can." | The who-may-not words in this change name the owner, taken from this read. The page size of the read is not shown in the code, so the cap is not known. | be:docs/features/review-tables/automations/review-table-chat-table.ts "ids << (t.ownerId ?: '').toString()" · be:docs/features/review-tables/automations/review-table-share.ts "Share with at most 500 people at once." |

The 11 rows of limits.md, all `not shown`, decide nothing for this change. The overview's 500 column read and 10,000 row read (review-table-chat-table.ts lines 130 and 158) feed counts and document lists, never the pointer words, and they sit at or above the book's 100 column and 10,000 document limits. The 9 limits in review-table-share.ts are inside the real Share gate, which no touched action calls: the pointer never shares.
