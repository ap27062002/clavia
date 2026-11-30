---
id: book.answer-legal-review-chat-answer-from-the-table
kind: generated
title: What happens when someone does this: Answer a question from the table's answers, citing cells
status: generated
---

# What happens when: Answer a question from the table's answers, citing cells

Action `legal-review-chat.answer-from-the-table`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-from-the-table.md](../part-10-review-tables/legal-review-chat/answer-from-the-table.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table; the Answered from the answers already in the table. kind on The Thoughts steps of a review-table turn, and their wording; the Reading the table… / Read the table: <columns> for N documents · N rows kind on The Thoughts steps of a review-table turn, and their wording; the Reading every document for it now. kind on The Thoughts steps of a review-table turn, and their wording.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 12 (12 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks a question (row 12 of kind.review-table-message). Clavia answers from the table's
answers first, counted from the cells, each cited cell a chip; it says how many of the answers it cites are not
verified yet; a column still being read is read first, for those who may run a reading. A question no column answers
goes elsewhere: about one document to legal-review-chat.answer-one-document; across documents to the offer card
(legal-review-column.offer-from-a-question), which this page starts. "Which ones" and dates have their own pages
(legal-review-chat.answer-which-ones, legal-review-chat.answer-dates-and-order). The reply is part-1's message
(chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-from-the-table.md](../part-10-review-tables/legal-review-chat/answer-from-the-table.md))

## 2. Rules it follows

#### legal-review-chat.answer-from-the-table.r.the-tables-answers-first · A question is answered in a fixed order: the answers, one document, the offer card
**When** a question is sent beside a table, **the system shall** answer it in this order: from the table's answers when a column answers it; else, about one document (or family), from that document (legal-review-chat.answer-one-document); else, across documents, by offering a column (legal-review-column.offer-from-a-question) to those who may add one, or saying who can (legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column); nothing is answered from outside the table's documents unless a Repository search was asked for.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.answer-from-the-table.x.which-renew-before-june: Given Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified. When Matt Rivera (Edit) asks "which renew before June?". Then Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered; the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300.
- Example legal-review-chat.answer-from-the-table.x.no-column-for-insurance: Given Supplier renewals has Renewal date but no Insurance or Liability cap column; Matt has Edit. When Matt asks "which renew in March, and what are their liability caps?". Then the March part is answered from Renewal date; the caps part gets its own offer card Add a Liability cap column? (legal-review-column.offer-from-a-question).

#### legal-review-chat.answer-from-the-table.r.the-table-already-answers-it · A column answers the question by its name or its prompt, whoever made it
**When** a column of the table answers the question by its name or its prompt (kind.review-column-topic), whoever made it, **the system shall** answer from that column's answers and offer no new column.
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.which-renew-before-june: Given Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified. When Matt Rivera (Edit) asks "which renew before June?". Then Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered; the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300.

#### legal-review-chat.answer-from-the-table.r.table-answers-first-counted-cells-never · Counts come from the cells, never from the question's words
**When** Clavia answers from the table, **the system shall** count from the cells, never from the words of the question, and show the Thoughts steps Read the table: <columns> for N documents · N rows and Answered from the answers already in the table. (kind.review-thoughts-step).
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.which-renew-before-june: Given Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified. When Matt Rivera (Edit) asks "which renew before June?". Then Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered; the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300.

#### legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document · A cited cell is a chip; pressing it shows and selects the cell
**When** an answer cites a cell, **the system shall** show it as a chip <counterparty> · <value>, with the document type when the counterparty has several documents in the table; pressing the chip shows the table, clears that person's filters, shows the column if it is hidden, and selects the cell.
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.press-a-chip-under-a-filter: Given Matt's view of Supplier renewals is filtered to Either party and hides Liability cap; Brightline Hosting has a master agreement and a DPA in the table. When Matt presses the chip Brightline Hosting – Master Agreement · Capped at the fees paid… in an answer. Then his filters are cleared, Liability cap shows, and Brightline's Liability cap cell is selected; Grace's view of the table is not changed.

#### legal-review-chat.answer-from-the-table.r.one-document-with-a-column-answers-from-the-cell · One document with a column: answered from the cell, with its review state
**When** a question is about one document and the table has a column for it ("What is the liability cap for Brightline?"), **the system shall** answer from that cell: its words, its clause and its review state (legal-review-chat.answer-from-the-table.t.cell-answer).
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.brightlines-cap: Given Brightline Hosting's Liability cap cell is not verified yet and cites clause 11.3. When Matt asks "What is the liability cap for Brightline?". Then Clavia replies Brightline Hosting – Master Agreement, Liability cap: Capped at the fees paid in the 12 months before the claim…, Clause 11.3, not verified yet, in the shape of the cell answer row; the document is not read again.

#### legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some · A column still being read is read first, or answered from what is read
**While** a reading of the column the question needs is still running for some rows (legal-review-reading.s.running), **the system shall**, for a person who may run a reading, say legal-review-chat.answer-from-the-table.t.reading-them-now, wait for those rows and then answer; for anyone else, say legal-review-chat.answer-from-the-table.t.read-n-of-m-so-far and answer from the rows read.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.answer-from-the-table.x.asked-while-reading: Given Notice period is being read: 20 of 59 done. When Matt (Edit), then Lena (Review), asks "what are the notice periods?". Then Matt gets Reading them now, then answering. and the answer once all 59 are read; Lena gets I’ve read 20 of 59 so far. and the answer from those 20 (her rows among them).

#### legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read · After a stopped reading, an answer says how much is read, with Read the other N
**While** the last reading of the column was stopped before every row was read (legal-review-reading.s.stopped), **the system shall** add legal-review-chat.answer-from-the-table.t.read-n-of-m-so-far to the answer, and, for those who may run a reading, Read the other N (legal-review-reading.read-the-rest).
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.answer-from-the-table.x.asked-after-a-stop: Given Grace stopped the reading of Governing law after 30 of 59. When Matt asks "which are under English law?". Then the answer from the 30 read ends with I’ve read 30 of 59 so far. and Read the other 29; for Lena the same answer has no Read the other 29.

#### legal-review-chat.answer-from-the-table.r.answer-cites-answers-says-many-arent · An answer that cites answers says how many are not verified yet
**When** an answer cites answers and some of them are not verified, **the system shall** add legal-review-chat.answer-from-the-table.t.not-verified-yet, N the cited answers not verified and M all the answers it cites.
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.which-renew-before-june: Given Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified. When Matt Rivera (Edit) asks "which renew before June?". Then Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered; the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300.

#### legal-review-chat.answer-from-the-table.r.every-cited-answer-verified-no-note · When every cited answer is verified, no note
**While** every answer an answer cites is verified, **the system shall** add no not-verified note.
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.all-verified: Given the 4 answers of Supplier renewals with a 30-day notice are all verified. When Matt asks "which have 30 days' notice?". Then the reply lists the 4 as chips with no not-verified note.

#### legal-review-chat.answer-from-the-table.r.says-how-many-cited-answers-arent-verified · The not-verified count is of the answers cited, not of the table
**The system shall** count the not-verified note over the answers the reply cites only, never over the whole table or the column; a flagged answer cited is counted as not verified.
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.which-renew-before-june: Given Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified. When Matt Rivera (Edit) asks "which renew before June?". Then Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered; the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300.

#### legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows · A Review person's not-verified note counts only their rows
**While** the asker has Review on the table, **the system shall** count the not-verified note over the cited answers of the rows assigned to them only, the rows it cites (conv.review-table-chat.r.a-review-person-cites-only-their-rows); the answer's own count may cover the whole table (conv.review-table-chat.r.can-ask-whole-table-clavia-may).
- Status: decided.
- Uses the test [legal-review-row.c.is-assigned-to-them](../part-10-review-tables/legal-review-row/00-about.md) (is one of the person's own rows): the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row)
- Example legal-review-chat.answer-from-the-table.x.lenas-unverified-note: Given of the 59 agreements in the table, 14 renew before June; 3 of those are Lena Ortiz's rows, and 2 of her 3 are not verified. When Lena (Review) asks "which renew before June?". Then the reply says 14 of the 59 renew before June; 3 of them are yours to review, with chips to her 3 rows only; her note says 2 of these 3 aren’t verified yet..
- Example legal-review-chat.answer-from-the-table.x.which-renew-before-june: Given Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified. When Matt Rivera (Edit) asks "which renew before June?". Then Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered; the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300.

#### legal-review-chat.answer-from-the-table.r.two-questions-in-one-are-answered-in-turn · Two questions in one are answered in turn, each needing a column with its own card
**When** a message holds two questions ("…and what are their liability caps?"), **the system shall** answer each part in turn, by the order of legal-review-chat.answer-from-the-table.r.the-tables-answers-first, and each part that needs a column gets its own offer card.
- Status: decided.
- Example legal-review-chat.answer-from-the-table.x.no-column-for-insurance: Given Supplier renewals has Renewal date but no Insurance or Liability cap column; Matt has Edit. When Matt asks "which renew in March, and what are their liability caps?". Then the March part is answered from Renewal date; the caps part gets its own offer card Add a Liability cap column? (legal-review-column.offer-from-a-question).

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 12. A question: answered from the table, or from one document, or needing a new column (offer card) (kind.review-table-message.question): the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.question](../part-10-review-tables/kinds-review-table-message.md).
- Answered from the answers already in the table. (kind.review-thoughts-step.answered-from-the-answers): the Answered from the answers already in the table. kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.answered-from-the-answers](../part-10-review-tables/kinds-review-thoughts-step.md).
- Reading the table… / Read the table: <columns> for N documents · N rows (kind.review-thoughts-step.read-the-table): the Reading the table… / Read the table: <columns> for N documents · N rows kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.read-the-table](../part-10-review-tables/kinds-review-thoughts-step.md).
- Reading every document for it now. (kind.review-thoughts-step.reading-every-document): the Reading every document for it now. kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.reading-every-document](../part-10-review-tables/kinds-review-thoughts-step.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask); a question with no column is routed by legal-review-chat.answer-from-the-table.r.the-tables-answers-first.
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it counts every cell of the columns it needs in the open table, at most 10,000 rows (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns); lists are capped by legal-review-chat.answer-which-ones.
- **same-time**: [legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some](../part-10-review-tables/legal-review-chat/answer-from-the-table.md) · A column still being read is read first, or answered from what is read (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, dates and windows are legal-review-chat.answer-dates-and-order's.
- **who-may**: [legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows](../part-10-review-tables/legal-review-chat/answer-from-the-table.md) · A Review person's not-verified note counts only their rows (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: 9 of these 14 aren’t verified yet.. What really happens: N the cited answers not verified (flagged ones too), M the answers cited; not shown when all are verified (rule [legal-review-chat.answer-from-the-table.r.answer-cites-answers-says-many-arent](../part-10-review-tables/legal-review-chat/answer-from-the-table.md)).
- screen.bot-turn shows: Brightline Hosting – Master Agreement · Liability cap: Capped at the fees paid in the 12 months before the claim… · Clause 11.3 · not verified yet.. What really happens: the cell's own words, its clause and its review state; the document is not read again (rule [legal-review-chat.answer-from-the-table.r.one-document-with-a-column-answers-from-the-cell](../part-10-review-tables/legal-review-chat/answer-from-the-table.md)).
- screen.bot-turn shows: Reading them now, then answering.. What really happens: the reading already running finishes those rows, then the answer follows; said only to those who may run a reading (rule [legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some](../part-10-review-tables/legal-review-chat/answer-from-the-table.md)).
- screen.bot-turn shows: I’ve read N of M so far.. What really happens: the rows read by the running or stopped reading out of the table's; after a stop, those who may run a reading also get Read the other N (screen.review-chat-reading-row.read-the-rest) (rule [legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read](../part-10-review-tables/legal-review-chat/answer-from-the-table.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.clavia-never-hangs-limit-100-columns](../conventions/review-table-chat.md) · At 100 columns or 10,000 documents, Clavia says so and stops (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
