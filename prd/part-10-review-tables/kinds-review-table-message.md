---
id: kind.review-table-message
kind: kinds
title: What Clavia does with each kind of message beside a table
of: nothing stored; the kind of a message sent in a table's chat, worked out in order each time it is sent (chat-thread.f.messages)
closed: yes
status: draft
---

# What Clavia does with each kind of message beside a table

## 1. What the list is
A message sent in a review table's chat is tested against these thirteen rows in this order, and the first that fits
wins (conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins). The kind is worked out each time, for
the table open beside the chat (legal-review-chat.f.open-table), and never stored. The list is closed: the request's
table in B6. Each kind is done within the asker's role (conv.review-table-chat.r.beside-table-clavia-acts-asker-role),
and what changes a table is done at once with Undo or after a confirm card, by kind.review-chat-change.

Each row's "calls actions" cell names the pages that answer it; a row with several says `or`, by what the message asks.
Rows 2 to 7 write a table thing, so their pages live on that thing. A question (row 12) may end in the offer card,
whose Add column is legal-review-column.offer-from-a-question, started by the answer page. No row reaches outside the
app. Nothing is built, so every row is `planned`.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.review-table-message.small-talk | n/a: not stored; worked out from the message | 1. Small talk: greeting, open ask, thanks, ok | planned | legal-review-chat.small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 1" · pm:request-2026-11-30-review-tables.md "Small talk: greeting, open ask, thanks, ok" |
| kind.review-table-message.view-change | n/a: not stored; worked out from the message | 2. A view change: sort, filter, show only, show all, hide or show a column | planned | legal-review-view.change-from-chat | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 2" · pm:request-2026-11-30-review-tables.md "A view change: sort, filter, show only, show all, hide or show a column" |
| kind.review-table-message.add-documents | n/a: not stored; worked out from the message | 3. Adding documents by naming them or their source (and removing them) | planned | legal-review-row.add-from-chat or legal-review-row.remove-from-chat | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 3" · pm:request-2026-11-30-review-tables.md "Adding documents by naming them or their source" |
| kind.review-table-message.change-answers | n/a: not stored; worked out from the message | 4. Changing answers: set, change or make <column> to <value> for … | planned | legal-review-answer.change-from-chat | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 4" · pm:request-2026-11-30-review-tables.md "Changing answers: " |
| kind.review-table-message.assign-rows | n/a: not stored; worked out from the message | 5. Assigning rows | planned | legal-review-row.assign-from-chat | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 5" · pm:request-2026-11-30-review-tables.md "### B6.5 Assigning rows by chat" |
| kind.review-table-message.column-change | n/a: not stored; worked out from the message | 6. Column changes: add, rename, remove, move, re-run (and renaming the table) | planned | legal-review-column.add-from-chat or legal-review-column.add-from-templates or legal-review-column.change-from-chat or legal-review-table.rename or legal-review-reading.rerun-from-chat | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 6" · pm:request-2026-11-30-review-tables.md "Column changes: add, rename, remove, move, re-run" |
| kind.review-table-message.instruction | n/a: not stored; worked out from the message | 7. Instructions: from now on…, list, change, remove | planned | legal-review-instruction.save or legal-review-instruction.change or legal-review-instruction.remove or legal-review-chat.list-instructions | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 7" · pm:request-2026-11-30-review-tables.md "### B9.2 Instructions" |
| kind.review-table-message.review-question | n/a: not stored; worked out from the message | 8. Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows | planned | legal-review-chat.answer-review-questions | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 8" · pm:request-2026-11-30-review-tables.md "Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows" |
| kind.review-table-message.action-clavia-doesnt-do | n/a: not stored; worked out from the message | 9. Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete | planned | legal-review-chat.point-to-the-control | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 9" · pm:request-2026-11-30-review-tables.md "Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete" |
| kind.review-table-message.draft | n/a: not stored; worked out from the message | 10. A draft | planned | legal-review-chat.draft | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 10" · pm:request-2026-11-30-review-tables.md "### B6.9 Drafts" |
| kind.review-table-message.summary-or-comparison | n/a: not stored; worked out from the message | 11. Summaries and comparisons | planned | legal-review-chat.summarise-and-compare | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 11" · pm:request-2026-11-30-review-tables.md "### B6.10 Summaries and comparisons" |
| kind.review-table-message.question | n/a: not stored; worked out from the message | 12. A question: answered from the table, or from one document, or needing a new column (offer card) | planned | legal-review-chat.answer-from-the-table or legal-review-chat.answer-which-ones or legal-review-chat.answer-dates-and-order or legal-review-chat.answer-one-document or legal-review-chat.say-who-is-not-in-the-table | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 12" · pm:request-2026-11-30-review-tables.md "A question: answered from the table (B7), or from one document, or needing a new column (offer card)" |
| kind.review-table-message.off-topic | n/a: not stored; worked out from the message | 13. Off-topic | planned | legal-review-chat.small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B6. What Clavia does with each kind of message beside a table: 13" · pm:request-2026-11-30-review-tables.md "### B6.1 Small talk and off-topic" |

Row 6 holds renaming the table (legal-review-table.rename), which the request lists under B6.6 Column changes. G5 of the
decisions log lists the same jobs: pm:request-2026-11-30-review-tables.md "- G5 Chat can: add/rename/hide/remove columns; add documents; re-run column/row/answer; sort; filter; bulk-edit answers; assign rows; review questions; instructions; summaries, comparisons, drafts. Never: verify, unverify, flag, share, export, save, archive, delete (says where the control is). Only within the asker's role."

## 3. Open questions
None: the list is closed and known.
