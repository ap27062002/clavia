---
id: book.answer-legal-review-chat-answer-a-non-legal-person
kind: generated
title: What happens when someone does this: Answer a Non-legal person's request across documents, in the chat itself
status: generated
---

# What happens when: Answer a Non-legal person's request across documents, in the chat itself

Action `legal-review-chat.answer-a-non-legal-person`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md).

## In short

- **Who may:** Requester (`actor.requester`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 11. Documents sent with or without words kind on What Clavia does with each kind of message on Home, for review tables; the 10. A request to review documents, with none attached and nothing to search for kind on What Clavia does with each kind of message on Home, for review tables; the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A Non-legal person (a requester) sends files, a search, or a request to compare or analyse documents (rows 9 to 11
of kind.review-home-message). Clavia never offers, builds or opens a review table for them: it answers in the chat
itself, with its analysis or a plain table in the message, from the files they attached and the documents they may
open, and says nothing about review tables unless they ask. The reply is part-1's message (chat-thread.ask); this
page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md))

## 2. Rules it follows

#### legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never · No card, no table and no offer for a Non-legal person
**If** a Non-legal person sends files, asks for a search, or asks for work across documents, in any words, **then the system shall** answer them here: the card Put these documents in a review table? is not shown, no table is built from what they sent, and no reply suggests one.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.answer-a-non-legal-person.x.helen-compares-five: Given Helen Marsh, the CFO, is Non-legal and attaches 5 supplier contracts. When Helen sends "compare these 5 contracts in a table: fees, renewal and notice". Then the reply holds a plain table in the message, one row per contract with fees, renewal and notice, each with its clause; no card shows, no review table is made, and the words review table do not appear.
- Example legal-review-chat.answer-a-non-legal-person.x.grace-sends-the-same-five: Given Grace Coleman, Legal Senior, attaches the same 5 contracts. When Grace sends the same words. Then a review table of 5 rows is made and opens beside her chat (legal-review-table.start-from-sent-documents).

#### legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these · Asked to compare or analyse, it answers in the chat itself
**When** a Non-legal person asks to compare or analyse documents ("compare these 5 contracts in a table"), **the system shall** answer in the chat itself, with its analysis or a plain table in the message (one row per document, a few columns), read only from the files they attached and the documents they may open, each fact with its clause, and say nothing about review tables; a plain table holds up to 10 documents, and past that Clavia says how many it left out and asks them to name fewer.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.answer-a-non-legal-person.x.helen-compares-five: Given Helen Marsh, the CFO, is Non-legal and attaches 5 supplier contracts. When Helen sends "compare these 5 contracts in a table: fees, renewal and notice". Then the reply holds a plain table in the message, one row per contract with fees, renewal and notice, each with its clause; no card shows, no review table is made, and the words review table do not appear.

#### legal-review-chat.answer-a-non-legal-person.r.asked-about-review-tables-says-for-the-legal-team · Asked about review tables, it says they are for the Legal team
**When** a Non-legal person asks about review tables, or asks for one, **the system shall** reply with legal-review-chat.answer-a-non-legal-person.t.review-tables-are-for-the-legal-team and answer from the documents they added.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.answer-a-non-legal-person.x.helen-asks-for-a-review-table: Given Helen has attached 3 order forms. When Helen sends "can you put these in a review table?". Then Clavia replies Review tables are for the Legal team. I can answer here from the documents you added.; no table is made.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 11. Documents sent with or without words (kind.review-home-message.documents-sent): the 11. Documents sent with or without words kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.documents-sent](../part-10-review-tables/kinds-review-home-message.md).
- 10. A request to review documents, with none attached and nothing to search for (kind.review-home-message.review-with-no-documents): the 10. A request to review documents, with none attached and nothing to search for kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.review-with-no-documents](../part-10-review-tables/kinds-review-home-message.md).
- 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) (kind.review-home-message.search-across-documents): the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.search-across-documents](../part-10-review-tables/kinds-review-home-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, no table is open beside a Non-legal person's chat.
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: n/a, it reads only files attached to the message and documents the person may open at the time.
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask); files with no words are answered as a request to analyse them.
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: [legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md) · Asked to compare or analyse, it answers in the chat itself (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md) · No card, no table and no offer for a Non-legal person (decided).
- **time**: n/a, the answer works out nothing from today's date.
- **who-may**: [legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md) · No card, no table and no offer for a Non-legal person (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: Review tables are for the Legal team. I can answer here from the documents you added.. What really happens: said only when a Non-legal person asks about review tables; no table is made and the answer that follows is in the chat (rule [legal-review-chat.answer-a-non-legal-person.r.asked-about-review-tables-says-for-the-legal-team](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).

## 10. Open questions on the way

- [q.legal-review-chat-non-legal-plain-table-size](../part-10-review-tables/legal-review-chat/answer-a-non-legal-person.md) (two-way door, answered): A Non-legal person asks to compare many documents (say 40). How many rows may the plain table in the chat message hold, and what is said past that? If no answer: up to 10 rows; past that Clavia says how many it left out and asks them to name fewer.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
