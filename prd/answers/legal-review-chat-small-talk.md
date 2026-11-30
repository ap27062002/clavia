---
id: book.answer-legal-review-chat-small-talk
kind: generated
title: What happens when someone does this: Reply to small talk and off-topic messages beside a review table
status: generated
---

# What happens when: Reply to small talk and off-topic messages beside a review table

Action `legal-review-chat.small-talk`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/small-talk.md](../part-10-review-tables/legal-review-chat/small-talk.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 13. Off-topic kind on What Clavia does with each kind of message beside a table; the 1. Small talk: greeting, open ask, thanks, ok kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person in a review table's chat sends a greeting, an open ask, thanks, an "ok", or something that is about
nothing in the table. Clavia answers in one line, by the table open beside the chat, and changes nothing.
These are rows 1 and 13 of the order Clavia tests a message in (kind.review-table-message.small-talk,
kind.review-table-message.off-topic; conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins).
A message about another of the chat's tables that the asker is not on is answered here too, with one line and
nothing from that table. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/small-talk.md](../part-10-review-tables/legal-review-chat/small-talk.md))

## 2. Rules it follows

#### legal-review-chat.small-talk.r.greeting-hi-first-ask-me-anything · A greeting is answered with the table's document count
**When** a person sends a greeting that asks nothing ("hi", "good morning") in a review table's chat, **the system shall** reply with the words of legal-review-chat.small-talk.t.greeting, the person's first name and N the number of documents (rows) in the table open beside the chat, and change nothing.
- Status: decided.
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Example legal-review-chat.small-talk.x.grace-says-hi: Given Grace Coleman owns Supplier renewals, 27 documents, open beside its chat. When Grace sends "hi", then "what can you do?". Then Clavia replies Hi Grace. Ask me anything about the 27 documents in this table.; then I answer questions about the 27 documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say.; the table, its columns, answers and view are as they were.

#### legal-review-chat.small-talk.r.open-ask-answer-questions-documents-table · An open ask says what Clavia does beside a table
**When** a person sends an open ask ("what can you do", "help") in a review table's chat, **the system shall** reply with the words of legal-review-chat.small-talk.t.open-ask, N the number of documents in the open table, and change nothing.
- Status: decided.
- Example legal-review-chat.small-talk.x.grace-says-hi: Given Grace Coleman owns Supplier renewals, 27 documents, open beside its chat. When Grace sends "hi", then "what can you do?". Then Clavia replies Hi Grace. Ask me anything about the 27 documents in this table.; then I answer questions about the 27 documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say.; the table, its columns, answers and view are as they were.

#### legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask · Thanks and ok get one line each
**When** a person sends thanks in a review table's chat, **the system shall** reply with legal-review-chat.small-talk.t.thanks; **when** they send "ok", "sure" or "got it", **the system shall** reply with legal-review-chat.small-talk.t.ok; in both cases nothing changes and no suggestion is offered for the person's own words.
- Status: decided.
- Example legal-review-chat.small-talk.x.grace-says-thanks-then-ok: Given Grace has Supplier renewals open beside its chat; Clavia has just answered a question. When Grace sends "thanks", then "got it". Then Clavia replies You’re welcome.; then Okay. Ask me anything else about this table when you’re ready.; nothing in the table changes.

#### legal-review-chat.small-talk.r.off-topic-nothing-documents-table-answers · An off-topic message gets one line and nothing changes
**When** a person sends a message about nothing in the documents, the table, its answers or its review, and it fits no earlier row of the order (kind.review-table-message.off-topic is the last row), **the system shall** reply with legal-review-chat.small-talk.t.off-topic, add no column, and change nothing.
- Status: decided.
- Example legal-review-chat.small-talk.x.weather-is-off-topic: Given Matt Rivera has Edit on Supplier renewals and has it open beside its chat. When Matt sends "what's the weather in London?". Then Clavia replies I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet.; no column named Weather is added; nothing changes.

#### legal-review-chat.small-talk.r.review-action-words-never-off-topic · Review and action words are never off-topic
**If** a message holds review words (needs review, flagged, verified, assigned to me, who verified, what changed, unreadable) or action words (verify, flag, share, export, save as template, archive, delete), **then the system shall** never answer it as off-topic: it goes to legal-review-chat.answer-review-questions or legal-review-chat.point-to-the-control, which come earlier in the order.
- Status: decided.
- Example legal-review-chat.small-talk.x.whats-flagged-is-not-off-topic: Given Supplier renewals has 4 flagged answers. When Matt sends "whats flagged" with no question mark, and then "flag the risky ones". Then the first is answered as a review question, listing the 4 flagged answers (legal-review-chat.answer-review-questions); the second is answered with where Flag is (legal-review-chat.point-to-the-control); neither gets the off-topic line.
- Example legal-review-chat.small-talk.x.weather-is-off-topic: Given Matt Rivera has Edit on Supplier renewals and has it open beside its chat. When Matt sends "what's the weather in London?". Then Clavia replies I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet.; no column named Weather is added; nothing changes.

#### legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on · A table the asker is not on is never answered from
**If** a message is about one of the chat's tables that the asker is not on (they are in the chat, but not on that table), **then the system shall** reply with legal-review-chat.small-talk.t.no-access-to-that-table, naming the table as the asker sees it, and answer nothing from it, quote nothing of it and open nothing of it.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.small-talk.x.lena-asks-about-the-dpa-table: Given one chat holds Supplier renewals and DPA review; Lena Ortiz is a Review person on Supplier renewals only. When Lena sends "in the DPA table, which ones allow sub-processors?". Then Clavia replies You don't have access to DPA review. Ask its owner to share it.; nothing of DPA review is quoted or counted, and no chip to it is shown.
- Example legal-review-chat.small-talk.x.grace-says-hi: Given Grace Coleman owns Supplier renewals, 27 documents, open beside its chat. When Grace sends "hi", then "what can you do?". Then Clavia replies Hi Grace. Ask me anything about the 27 documents in this table.; then I answer questions about the 27 documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say.; the table, its columns, answers and view are as they were.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 13. Off-topic (kind.review-table-message.off-topic): the 13. Off-topic kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.off-topic](../part-10-review-tables/kinds-review-table-message.md).
- 1. Small talk: greeting, open ask, thanks, ok (kind.review-table-message.small-talk): the 1. Small talk: greeting, open ask, thanks, ok kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.small-talk](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it reads only the open table's row count, one number, at most 10,000 (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, the reply depends on no date or timer.
- **who-may**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: Hi <First>. Ask me anything about the N documents in this table.. What really happens: the asker's first name, and N the rows of the table open beside the chat; nothing changes (rule [legal-review-chat.small-talk.r.greeting-hi-first-ask-me-anything](../part-10-review-tables/legal-review-chat/small-talk.md)).
- screen.bot-turn shows: I answer questions about the N documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say.. What really happens: N the rows of the open table; each job named is a row of kind.review-table-message (rule [legal-review-chat.small-talk.r.open-ask-answer-questions-documents-table](../part-10-review-tables/legal-review-chat/small-talk.md)).
- screen.bot-turn shows: You’re welcome.. What really happens: one line; nothing changes (rule [legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask](../part-10-review-tables/legal-review-chat/small-talk.md)).
- screen.bot-turn shows: Okay. Ask me anything else about this table when you’re ready.. What really happens: one line; nothing changes (rule [legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask](../part-10-review-tables/legal-review-chat/small-talk.md)).
- screen.bot-turn shows: I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet.. What really happens: no column is added for the off-topic words; a later question about a clause the table lacks gets the offer card (legal-review-column.offer-from-a-question) (rule [legal-review-chat.small-talk.r.off-topic-nothing-documents-table-answers](../part-10-review-tables/legal-review-chat/small-talk.md)).
- screen.bot-turn shows: You don't have access to <that table>. Ask its owner to share it.. What really happens: nothing of that table is read into the reply; its owner shares it with Share (screen.review-table.share), which the asker cannot press (rule [legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on](../part-10-review-tables/legal-review-chat/small-talk.md)).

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
