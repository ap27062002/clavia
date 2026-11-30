---
id: book.answer-legal-review-chat-answer-one-document
kind: generated
title: What happens when someone does this: Answer about one document from the document, with no column; say who can add one
status: generated
---

# What happens when: Answer about one document from the document, with no column; say who can add one

Action `legal-review-chat.answer-one-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-one-document.md](../part-10-review-tables/legal-review-chat/answer-one-document.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table; the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Beside a table, a question that no column of the table answers ends here. When it is about a single contract, or the
documents of a single counterparty, Clavia reads that file, gives the answer with its clause, and leaves the columns
as they are. When it goes across many documents, a person who may add columns gets the offer card
(legal-review-column.offer-from-a-question); a person who may not (Review) hears that the table lacks the column, who
can add it, and which columns Clavia can answer from instead. The reply is part-1's message (chat-thread.ask); this
page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-one-document.md](../part-10-review-tables/legal-review-chat/answer-one-document.md))

## 2. Rules it follows

#### legal-review-chat.answer-one-document.r.one-document-and-no-column-is-read-from-the-document · One document, no column: read from the document, citing the clause, no column added
**When** a question is about one document (or one family) of the table and no column answers it ("What law governs the Kestrel agreement?"), **the system shall** read that document, answer as legal-review-chat.answer-one-document.t.one-document-answer with the clause, and add no column and offer none.
- Status: decided.
- Example legal-review-chat.answer-one-document.x.what-law-governs-kestrel: Given Supplier renewals has no Governing law column; Kestrel Freight – Supplier Agreement is a row. When Matt Rivera asks "What law governs the Kestrel agreement?". Then Clavia replies Kestrel Freight – Supplier Agreement, Governing law: England and Wales, Clause 23.1, in the shape of the one-document answer row; the clause opens the document there; no column is added and no offer card shows.

#### legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column · Across documents with no column, for someone who cannot add one: who can, and the columns it has
**If** a question goes across documents, no column answers it, and the asker may not change columns (legal-review-table.c.may-change-columns), **then the system shall** offer no column and reply with legal-review-chat.answer-one-document.t.no-column-and-cant-add, naming the missing column and listing the table's columns it can answer from.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.answer-one-document.x.lena-asks-about-insurance: Given Lena Ortiz has Review on Supplier renewals, whose columns are Renewal date, Notice period and Liability cap. When Lena asks "which suppliers carry professional indemnity insurance?". Then Clavia replies This table has no Insurance column, and only people who can edit it can add one. I can answer from the ones it has: Renewal date, Notice period, Liability cap.; no card shows and no column is added.
- Example legal-review-chat.answer-one-document.x.matt-asks-about-insurance: Given Matt has Edit on the same table. When Matt asks the same question. Then the offer card Add a Insurance column? shows (legal-review-column.offer-from-a-question).

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 12. A question: answered from the table, or from one document, or needing a new column (offer card) (kind.review-table-message.question): the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.question](../part-10-review-tables/kinds-review-table-message.md).
- Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) (kind.review-thoughts-step.read-the-documents): the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.read-the-documents](../part-10-review-tables/kinds-review-thoughts-step.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md) · A counterparty not in the table is said, and its Repository documents offered (decided).
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask); a document that does not say gets Not found's words (conv.review-table-chat.r.answer-memory-outside-table-documents-except).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it reads one document (or one family) of the table, never a list of rows.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, the answer is read from the document as it stands.
- **who-may**: [legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column](../part-10-review-tables/legal-review-chat/answer-one-document.md) · Across documents with no column, for someone who cannot add one: who can, and the columns it has (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: Kestrel Freight – Supplier Agreement · Governing law: England and Wales · Clause 23.1. What really happens: the document's name, the answer read from it and the clause, which opens the document there for whoever may open it; no column is added (rule [legal-review-chat.answer-one-document.r.one-document-and-no-column-is-read-from-the-document](../part-10-review-tables/legal-review-chat/answer-one-document.md)).
- screen.bot-turn shows: This table has no <A> column, and only people who can edit it can add one. I can answer from the ones it has: <list>.. What really happens: said to a person who may not change columns; those who may (the owner, Edit, Legal Admins) add it with + Add column (screen.review-table.add-column) or by chat (rule [legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column](../part-10-review-tables/legal-review-chat/answer-one-document.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md) · A counterparty not in the table is said, and its Repository documents offered (decided).
- [conv.review-table-chat.r.answer-memory-outside-table-documents-except](../conventions/review-table-chat.md) · Clavia never answers from memory, from outside the table's documents, or without a citation (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
