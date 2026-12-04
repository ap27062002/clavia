---
id: chg.2026-12-03.lb-1989-review-table-chat-panel
kind: change
title: The chat column beside a review table is built, and the book's own rows for it are kept
slice: slice.lb-1989-review-table-chat-panel
status: open
---

# The chat column beside a review table is built, and the book's own rows for it are kept

## 1. Why
Atlas LB-1989 (parent LB-1985) builds the chat column beside a review table on the merged LB-1986/LB-1987
foundation. Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six tickets,
matching the prototype completely, with the backend HARD CODED in the app, and that where the book says nothing
about, or differs from, a control the prototype shows, the book changes to fit the prototype (decided_by Harshal
Kotti, source Atlas LB-1989). Here the book already names every rule and control of the chat column and its
answers, suggestions and reading row, so this is a code error: the app has none of it. The book's rows keep
their text and the code follows them (d.01 to d.07). The sample store standing in for the backend is a fact of
the build and has no book row (d.08). Where the design differs from the book the book wins: Stop is on the
reading row and there is no table-versions line. Review mode itself is another ticket, so the chat's Start
review suggestion is an entry point only. No stored field, automation or object changes: the Review Tables
backend is hard coded in the app (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.review-table-chat | changed | part-10-review-tables/feature-review-table-chat.md | target text kept; the code must follow it: the chat column beside a table, its ask box, its suggestions and its reading row; why: d.01, d.08, rule-differs:feat.review-table-chat.lb-1989 |
| feat.review-table-chat-answers | changed | part-10-review-tables/feature-review-table-chat-answers.md | target text kept; the code must follow it: the table's answers first, each cited cell a chip; why: d.03, rule-differs:feat.review-table-chat-answers.lb-1989 |
| feat.review-table-chat-changes | changed | part-10-review-tables/feature-review-table-chat-changes.md | target text kept; the code must follow it: the two sample chat changes, a column added and documents synced; why: d.09, rule-differs:feat.review-table-chat-changes.lb-1989 |
| feat.review-table-reading | changed | part-10-review-tables/feature-review-table-reading.md | target text kept; the code must follow it: the reading row with Stop and a column still being read; why: d.06, rule-differs:feat.review-table-reading.lb-1989 |
| legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | changed | part-10-review-tables/legal-review-chat/open-a-table.md | target text kept; the code must follow it: a table opens beside its chat, the chat on the left, and the chat can be hidden and shown again; why: d.01, d.02, rule-differs:legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left.lb-1989 |
| legal-review-chat.answer-from-the-table.r.the-tables-answers-first | changed | part-10-review-tables/legal-review-chat/answer-from-the-table.md | target text kept; the code must follow it: a question is answered in the fixed order, from the table's answers first; why: d.03, rule-differs:legal-review-chat.answer-from-the-table.r.the-tables-answers-first.lb-1989 |
| legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document | changed | part-10-review-tables/legal-review-chat/answer-from-the-table.md | target text kept; the code must follow it: a cited cell is a chip whose press shows and selects the cell; why: d.04, rule-differs:legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document.lb-1989 |
| legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message | changed | part-10-review-tables/legal-review-chat/offer-suggestions.md | target text kept; the code must follow it: up to 3 suggestions under the latest reply only; why: d.05, rule-differs:legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message.lb-1989 |
| legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some | changed | part-10-review-tables/legal-review-chat/answer-from-the-table.md | target text kept; the code must follow it: a column still being read is read first, or answered from what is read; why: d.07, rule-differs:legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some.lb-1989 |
| screen.review-table | changed | screens/part-10-review-tables.md | target text kept; the code must follow it: the table is drawn beside its chat, the chat on the left; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1989-review-table-chat-panel
why: the chat column beside a review table is built and the book's own rows for it are kept
decisions: []
added: []
changed: [feat.review-table-chat, feat.review-table-chat-answers, feat.review-table-chat-changes, feat.review-table-reading, legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left, legal-review-chat.answer-from-the-table.r.the-tables-answers-first, legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document, legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message, legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some, screen.review-table]
removed: []
```

### part-10-review-tables/legal-review-chat/open-a-table.md, 2. Rules

#### legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left · A table opens beside its chat: the chat on the left, the table on the right
**When** a person who may see the table (legal-review-table.c.may-see) and use its chat opens it, **the system shall** set it as the table open beside the chat, show the chat on the left and the table on the right of the canvas (canvas.l.review-table), and leave the navigation as the person left it; the chat can be hidden and shown again (screen.review-table.show-chat).

### part-10-review-tables/legal-review-chat/answer-from-the-table.md, 2. Rules

#### legal-review-chat.answer-from-the-table.r.the-tables-answers-first · A question is answered in a fixed order: the answers, one document, the offer card
**When** a question is sent beside a table, **the system shall** answer it in this order: from the table's answers when a column answers it; else, about one document (or family), from that document (legal-review-chat.answer-one-document); else, across documents, by offering a column (legal-review-column.offer-from-a-question) to those who may add one, or saying who can (legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column); nothing is answered from outside the table's documents unless a Repository search was asked for.

#### legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document · A cited cell is a chip; pressing it shows and selects the cell
**When** an answer cites a cell, **the system shall** show it as a chip <counterparty> · <value>, with the document type when the counterparty has several documents in the table; pressing the chip shows the table, clears that person's filters, shows the column if it is hidden, and selects the cell.

#### legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some · A column still being read is read first, or answered from what is read
**While** a reading of the column the question needs is still running for some rows (legal-review-reading.s.running), **the system shall**, for a person who may run a reading, say legal-review-chat.answer-from-the-table.t.reading-them-now, wait for those rows and then answer; for anyone else, say legal-review-chat.answer-from-the-table.t.read-n-of-m-so-far and answer from the rows read.

### part-10-review-tables/legal-review-chat/offer-suggestions.md, 2. Rules

#### legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message · Up to 3 suggestions, under the latest message only, gone once anything else is asked
**When** Clavia has answered beside a table, **the system shall** offer up to 3 suggestions under that message, and only under the latest message; they go once anything else is asked.
