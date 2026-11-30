---
id: book.answer-legal-review-chat-list-instructions
kind: generated
title: What happens when someone does this: List a table's instructions, numbered
status: generated
---

# What happens when: List a table's instructions, numbered

Action `legal-review-chat.list-instructions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/list-instructions.md](../part-10-review-tables/legal-review-chat/list-instructions.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks what instructions the table has (row 7 of kind.review-table-message). Clavia lists
them numbered, in the order they are kept (legal-review-instruction.f.number), and says they can be changed or
removed; with none, it says how to add one. Saving, changing and removing an instruction are
legal-review-instruction.save, .change and .remove. The reply is part-1's message (chat-thread.ask); this page writes
nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/list-instructions.md](../part-10-review-tables/legal-review-chat/list-instructions.md))

## 2. Rules it follows

#### legal-review-chat.list-instructions.r.lists-them-numbered · The instructions are listed numbered, or none is said
**When** a person asks what instructions the table has, **the system shall** reply with legal-review-chat.list-instructions.t.n-instructions, each instruction by its number and its words (legal-review-instruction.f.number, .f.rule); **when** it has none, **the system shall** reply with legal-review-chat.list-instructions.t.no-instructions-yet.
- Status: decided.
- Example legal-review-chat.list-instructions.x.two-instructions: Given Supplier renewals has 2 instructions: 1. Write dates as 30 Jun 2027. 2. Treat a 12-month cap as standard; mark anything lower Needs review.. When Matt Rivera (Edit) asks "what instructions does this table have?". Then Clavia replies This table has 2 instructions: 1. Write dates as 30 Jun 2027. 2. Treat a 12-month cap as standard; mark anything lower Needs review. Tell me to change or remove any of them..
- Example legal-review-chat.list-instructions.x.none-yet: Given DPA review has no instructions. When Grace Coleman asks "any instructions on this table?". Then Clavia replies This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it..

#### legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list · Everyone with a chat may list the instructions
**When** a person with a chat who may not change instructions (a Review person) asks what instructions the table has, **the system shall** list them as for anyone, without the words Tell me to change or remove any of them.; a request from them to change one gets conv.review-table-chat.x.not-allowed-by-role.
- Status: unknown; open: q.legal-review-chat-who-may-list-instructions.
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.list-instructions.x.lena-asks-the-instructions: Given Lena Ortiz has Review on Supplier renewals, which has 2 instructions. When Lena asks "what instructions does this table have?", then "remove instruction 2". Then she gets the numbered list, without Tell me to change or remove any of them. (q.legal-review-chat-who-may-list-instructions); the removal gets Only people who can edit this table can change its instructions. Grace Coleman or someone with Edit can..
- Example legal-review-chat.list-instructions.x.two-instructions: Given Supplier renewals has 2 instructions: 1. Write dates as 30 Jun 2027. 2. Treat a 12-month cap as standard; mark anything lower Needs review.. When Matt Rivera (Edit) asks "what instructions does this table have?". Then Clavia replies This table has 2 instructions: 1. Write dates as 30 Jun 2027. 2. Treat a 12-month cap as standard; mark anything lower Needs review. Tell me to change or remove any of them..

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 7. Instructions: from now on…, list, change, remove (kind.review-table-message.instruction): the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.instruction](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: [legal-review-chat.list-instructions.r.lists-them-numbered](../part-10-review-tables/legal-review-chat/list-instructions.md) · The instructions are listed numbered, or none is said (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, every instruction of the one table is listed; the request sets no limit on how many a table has (q.legal-review-instruction-numbers-after-a-remove asks only their numbers).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, the list is the instructions as they stand.
- **who-may**: [legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list](../part-10-review-tables/legal-review-chat/list-instructions.md) · Everyone with a chat may list the instructions (unknown; open: q.legal-review-chat-who-may-list-instructions).

## 8. Where the screen says something else

- screen.bot-turn shows: This table has 2 instructions: 1. … 2. … Tell me to change or remove any of them.. What really happens: each instruction by its number and words; change and remove are typed in the chat (legal-review-instruction.change, legal-review-instruction.remove), as the table screen has no control for them (rule [legal-review-chat.list-instructions.r.lists-them-numbered](../part-10-review-tables/legal-review-chat/list-instructions.md)).
- screen.bot-turn shows: This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it.. What really happens: a message that begins from now on saves one (legal-review-instruction.save) (rule [legal-review-chat.list-instructions.r.lists-them-numbered](../part-10-review-tables/legal-review-chat/list-instructions.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.
- [q.legal-review-chat-who-may-list-instructions](../part-10-review-tables/legal-review-chat/list-instructions.md) (two-way door, open): B9.2 says only the owner, Edit and Legal Admins may change instructions. May a Review person ask to list them? If no answer: yes: everyone with a chat may list them; the list leaves out Tell me to change or remove any of them. for a Review person.
- [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md) (two-way door, open): A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that? If no answer: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
