---
id: kind.review-thoughts-step
kind: kinds
title: The Thoughts steps of a review-table turn, and their wording
of: a step in part-1's chat-turn.f.steps, written by the turn that does the work
closed: yes
status: draft
---

# The Thoughts steps of a review-table turn, and their wording

## 1. What the list is
Every Clavia turn about review tables shows Thoughts, part-1's steps on the turn (chat-turn.f.steps), at least Read
your request (conv.review-table-chat.r.every-clavia-turn-shows-thoughts-part). While Clavia works each step arrives in
the present tense; when it is done the steps fold in the past tense with counts. These are the thirteen wordings the
request gives in B1.2: nine steps with a label and four plain lines. A step only ever states what happened
(conv.review-table-chat.r.thoughts-only-ever-state-actually-happened): its names and counts are the real ones.

A step is a line of the turn, written by the page that did the work; it calls nothing, reaches nothing outside the app
and is not a trigger. Nothing is built, so every row is `planned`.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.review-thoughts-step.searched-the-repository | a step of chat-turn.f.steps | Searching the Repository… / Searched the Repository: <what> · N results, or No results | planned | n/a: written by legal-review-table.search-for-documents, legal-review-row.add-from-chat and legal-review-chat.say-who-is-not-in-the-table | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Searching the Repository…" · pm:request-2026-11-30-review-tables.md "Searched the Repository: <what>" |
| kind.review-thoughts-step.read-your-request | a step of chat-turn.f.steps | Read your request: <text> (every turn) | planned | n/a: written by every review-table turn | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Read your request: <text>" |
| kind.review-thoughts-step.read-the-documents | a step of chat-turn.f.steps | Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) | planned | n/a: written by legal-review-table.start-from-sent-documents, legal-review-chat.answer-on-home and legal-review-chat.answer-one-document | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Read the documents: <N documents or name>" · pm:request-2026-11-30-review-tables.md "- Thoughts: " |
| kind.review-thoughts-step.added-rows | a step of chat-turn.f.steps | Adding rows… / Added rows: N documents to <table> · N rows | planned | n/a: written by legal-review-row.add-from-chat and legal-review-table.start-from-sent-documents | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Adding rows…" · pm:request-2026-11-30-review-tables.md "Added rows: N documents to <table>" |
| kind.review-thoughts-step.read-the-table | a step of chat-turn.f.steps | Reading the table… / Read the table: <columns> for N documents · N rows | planned | n/a: written by legal-review-chat.answer-from-the-table and the other answer pages | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Reading the table…" · pm:request-2026-11-30-review-tables.md "Read the table: <columns> for N documents" |
| kind.review-thoughts-step.set-up-a-review-table | a step of chat-turn.f.steps | Setting up a review table… / Set up a review table: one row per document | planned | n/a: written by the three table starts on legal-review-table | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Setting up a review table…" · pm:request-2026-11-30-review-tables.md "Set up a review table: one row per document" |
| kind.review-thoughts-step.added-columns | a step of chat-turn.f.steps | Adding columns… / Added columns: <names> · N columns | planned | n/a: written by legal-review-column.add-first-columns-from-the-request and legal-review-column.add-from-chat | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Adding columns…" · pm:request-2026-11-30-review-tables.md "Added columns: <names>" |
| kind.review-thoughts-step.added-a-column | a step of chat-turn.f.steps | Added a column: <name> | planned | n/a: written by legal-review-column.add-from-chat and legal-review-column.offer-from-a-question | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Added a column: <name>" |
| kind.review-thoughts-step.edited-the-table | a step of chat-turn.f.steps | Editing the table… / Edited the table: <what> | planned | n/a: written by the chat flows that change a table (kind.review-chat-change) | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Editing the table…" · pm:request-2026-11-30-review-tables.md "Edited the table: <what>" |
| kind.review-thoughts-step.sorted-by-renewal-date | a plain line of chat-turn.f.steps | Sorted them by renewal date, soonest first. | planned | n/a: written by legal-review-table.search-for-documents when the search has a window, and by legal-review-chat.answer-dates-and-order | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Sorted them by renewal date, soonest first." |
| kind.review-thoughts-step.answered-from-the-answers | a plain line of chat-turn.f.steps | Answered from the answers already in the table. | planned | n/a: written by legal-review-chat.answer-from-the-table | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Answered from the answers already in the table." |
| kind.review-thoughts-step.reading-every-document | a plain line of chat-turn.f.steps | Reading every document for it now. | planned | n/a: written by legal-review-column.offer-from-a-question and legal-review-chat.answer-from-the-table when a column is still being read | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Reading every document for it now." |
| kind.review-thoughts-step.following-n-instructions | a plain line of chat-turn.f.steps | Following N table instructions. (the last step of every reading once the table has an instruction) | planned | n/a: written by legal-review-reading.start (conv.review-reading.r.every-reading-follows-the-tables-instructions) | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-30-review-tables.md "Following N table instructions." · pm:request-2026-11-30-review-tables.md "- Every reading step after that ends its Thoughts with " |

## 3. Open questions
None: the list is closed and known.
