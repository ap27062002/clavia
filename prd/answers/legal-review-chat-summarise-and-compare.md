---
id: book.answer-legal-review-chat-summarise-and-compare
kind: generated
title: What happens when someone does this: Summarise a document or compare documents beside a table
status: generated
---

# What happens when: Summarise a document or compare documents beside a table

Action `legal-review-chat.summarise-and-compare`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/summarise-and-compare.md](../part-10-review-tables/legal-review-chat/summarise-and-compare.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed kind on Every question card Clavia asks with in Review tables; the 11. Summaries and comparisons kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks for a summary of one document or one counterparty's family, a comparison of named
documents on a topic, or a summary of every document (row 11 of kind.review-table-message). One document or a family
is answered in the chat as on Home, from the table's documents; a comparison comes from the cells when the column
exists, else from the documents; every document goes through the offer card for a Summary column. The reply is
part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/summarise-and-compare.md](../part-10-review-tables/legal-review-chat/summarise-and-compare.md))

## 2. Rules it follows

#### legal-review-chat.summarise-and-compare.r.document-family-summarise-brightline-agreement-answered · A summary of one document or family, as on Home, from the table's documents
**When** a person beside a table asks for a summary of one document or one counterparty's family ("Summarise the Brightline agreement"), **the system shall** answer in the chat as legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type does, reading only the table's documents.
- Status: decided.
- Example legal-review-chat.summarise-and-compare.x.summarise-brightline-in-the-table: Given Supplier renewals holds Brightline Hosting's master agreement and 2 amendments; the Repository holds 15 more Brightline documents not in the table. When Matt Rivera sends "Summarise the Brightline agreement". Then Clavia gives the 3 documents in the table, each its name and a few sentences; the 15 outside the table are not read or counted.

#### legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare · A comparison of named documents: from the cells, else the documents, each with its clause
**When** a person compares named documents of the table on a topic ("Compare Brightline and Kestrel on liability cap"), **the system shall** take each answer from the cell when the table has that column (cited as a chip, conv.review-table-chat.r.chat-answer-taken-cell-cites-cell), else from the document with its clause; a name not in the table is said (legal-review-chat.say-who-is-not-in-the-table), never dropped; with no topic, Clavia asks What should I compare them on? (kind.review-table-card.what-to-compare-on).
- Status: decided.
- Example legal-review-chat.summarise-and-compare.x.compare-on-the-cap: Given Supplier renewals has a Liability cap column; Brightline Hosting and Kestrel Freight are rows; Zenith Ltd is not. When Matt sends "Compare Brightline, Kestrel and Zenith on liability cap". Then Brightline's and Kestrel's caps come from their cells, as chips; neither document is read again; Zenith gets There’s no Zenith in this table. and, for Matt, the Repository offer (legal-review-chat.say-who-is-not-in-the-table).

#### legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card · A summary of every document goes through the offer card
**When** a person asks for a summary of every document ("summarise each one in a line"), **the system shall** offer a Summary column with the offer card legal-review-chat.summarise-and-compare.t.add-a-one-line-summary-column (legal-review-column.offer-from-a-question), named from the words (One-line summary), and write no summaries in the chat; a person who cannot add a column gets legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.summarise-and-compare.x.each-in-a-line: Given Supplier renewals has 27 rows and no summary column; Matt has Edit. When Matt sends "summarise each one in a line". Then the offer card asks Add a One-line summary column? with its name and prompt shown and editable; no summary is written in the chat; after Add column, the column is read for all 27 (legal-review-column.offer-from-a-question).
- Example legal-review-chat.summarise-and-compare.x.lena-asks-each-in-a-line: Given Lena Ortiz has Review on Supplier renewals. When Lena sends "summarise each one in a line". Then no offer card shows; Clavia says the table has no such column and only people who can edit it can add one (legal-review-chat.answer-one-document).

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed (kind.review-table-card.what-to-compare-on): the What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.what-to-compare-on](../part-10-review-tables/kinds-review-table-card.md).
- 11. Summaries and comparisons (kind.review-table-message.summary-or-comparison): the 11. Summaries and comparisons kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.summary-or-comparison](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare](../part-10-review-tables/legal-review-chat/summarise-and-compare.md) · A comparison of named documents: from the cells, else the documents, each with its clause (decided).
- **empty-input**: [legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare](../part-10-review-tables/legal-review-chat/summarise-and-compare.md) · A comparison of named documents: from the cells, else the documents, each with its clause (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: [legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type](../part-10-review-tables/legal-review-chat/answer-on-home.md) · A summary gives up to 3 documents, each in a few sentences, then the rest by type (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, a summary states dates read from the documents; it works out none from today.
- **who-may**: [legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card](../part-10-review-tables/legal-review-chat/summarise-and-compare.md) · A summary of every document goes through the offer card (decided).

## 8. Where the screen says something else

- screen.question-card shows: Add a One-line summary column?. What really happens: the offer card of legal-review-column.offer-from-a-question, with the column's name and prompt editable; Add column adds it and reads every document (rule [legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card](../part-10-review-tables/legal-review-chat/summarise-and-compare.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type](../part-10-review-tables/legal-review-chat/answer-on-home.md) · A summary gives up to 3 documents, each in a few sentences, then the rest by type (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
