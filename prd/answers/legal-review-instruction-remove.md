---
id: book.answer-legal-review-instruction-remove
kind: generated
title: What happens when someone does this: Remove one of a table's instructions, from its chat
status: generated
---

# What happens when: Remove one of a table's instructions, from its chat

Action `legal-review-instruction.remove`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-instruction/remove.md](../part-10-review-tables/legal-review-instruction/remove.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card; the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat, one instruction is removed by its number
("remove instruction 2") or by its words ("stop following the date rule"). Clavia removes it at once,
with no card and no Undo, and says that answers already in the table do not change: readings from then
on no longer follow it. Who may is legal-review-instruction.save.r.owner-edit-and-legal-admin-only. Nothing
of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-instruction/remove.md](../part-10-review-tables/legal-review-instruction/remove.md))

## 2. Rules it follows

#### legal-review-instruction.remove.r.answers-already-in-the-table-dont-change · Removed at once; answers already in the table stay
**When** the owner, an Edit person or a Legal Admin writes "remove instruction <N>" or names an instruction by its words ("stop following the date rule"), **the system shall** remove that instruction at once, with no confirm card, leave every answer already in the table as it is, have later readings no longer follow it, and say legal-review-instruction.remove.t.removed.
- Status: decided; open: q.legal-review-instruction-numbers-after-a-remove.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-instruction.remove.x.grace-removes-the-date-rule: Given instruction 2 of Supplier renewals reads write dates as 30/06/2027, and Renewal date's 54 answers were read with it. When Grace writes "stop following the date rule". Then Clavia says "Removed the instruction write dates as 30/06/2027. Answers already in the table don’t change." with no card and no Undo; the 54 Renewal date answers still read 30/06/2027; read back: Grace asks "what instructions does this table have?"; the date rule is not listed, and the next re-run of Renewal date writes dates as 30 Jun 2027.
- Example legal-review-instruction.save.x.lena-asks-for-an-instruction: Given Lena has Review on Supplier renewals. When Lena writes "from now on, treat 60 days' notice as standard". Then nothing is saved and no card shows; Clavia says "Only people who can edit this table can change its instructions.".

#### legal-review-instruction.remove.r.an-instruction-it-cannot-find · An instruction the table does not have
**If** the number or the words name no instruction of the table, **then the system shall** remove nothing and say legal-review-instruction.remove.t.couldnt-find.
- Status: decided.
- Example legal-review-instruction.remove.x.no-such-rule: Given the table has one instruction, about liability caps. When Matt writes "remove the currency rule". Then nothing is removed; Clavia says "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.".
- Example legal-review-instruction.remove.x.grace-removes-the-date-rule: Given instruction 2 of Supplier renewals reads write dates as 30/06/2027, and Renewal date's 54 answers were read with it. When Grace writes "stop following the date rule". Then Clavia says "Removed the instruction write dates as 30/06/2027. Answers already in the table don’t change." with no card and no Undo; the 54 Renewal date answers still read 30/06/2027; read back: Grace asks "what instructions does this table have?"; the date rule is not listed, and the next re-run of Renewal date writes dates as 30 Jun 2027.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Instructions (save, change, remove): at once; the re-run they cause asks first (kind.review-chat-change.instructions): the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.instructions](../part-10-review-tables/kinds-review-chat-change.md).
- 7. Instructions: from now on…, list, change, remove (kind.review-table-message.instruction): the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.instruction](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-instruction.remove.r.an-instruction-it-cannot-find](../part-10-review-tables/legal-review-instruction/remove.md) · An instruction the table does not have (decided).
- **changed-while-open**: [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md). Open question: A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that?
- **confirm-first**: [legal-review-instruction.remove.r.answers-already-in-the-table-dont-change](../part-10-review-tables/legal-review-instruction/remove.md) · Removed at once; answers already in the table stay (decided; open: q.legal-review-instruction-numbers-after-a-remove).
- **copy**: n/a, a remove copies nothing.
- **deleted-link**: [legal-review-instruction.remove.r.an-instruction-it-cannot-find](../part-10-review-tables/legal-review-instruction/remove.md) · An instruction the table does not have (decided).
- **empty-input**: n/a, "remove an instruction" naming none is not a remove; Clavia asks which, from the list (legal-review-chat.list-instructions).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **locked**: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- **outside**: n/a, the remove changes only the table and sends nothing out.
- **read-cap**: n/a, the remove reads one table's instructions, a short numbered list.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).
- **time**: n/a, the instruction is removed at once, with no Undo.
- **who-may**: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).

## 10. Open questions on the way

- [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md) (two-way door, open): A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that? If no answer: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3.

See also: [the legal-review-instruction page](../part-10-review-tables/legal-review-instruction/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
