---
id: book.answer-legal-review-instruction-change
kind: generated
title: What happens when someone does this: Change one of a table's instructions, from its chat
status: generated
---

# What happens when: Change one of a table's instructions, from its chat

Action `legal-review-instruction.change`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-instruction/change.md](../part-10-review-tables/legal-review-instruction/change.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card; the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat, one instruction is changed by its number
("change instruction 2 to …") or by its words ("change the date rule to …"). Clavia saves the new rule
in its place, keeping its number and who first saved it, says so, and shows the card that offers to
re-run the columns the rule affects (legal-review-reading.rerun-after-an-instruction). The numbers are
the ones the chat lists (legal-review-chat.list-instructions). Who may is
legal-review-instruction.save.r.owner-edit-and-legal-admin-only. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-instruction/change.md](../part-10-review-tables/legal-review-instruction/change.md))

## 2. Rules it follows

#### legal-review-instruction.change.r.change-by-number-or-by-words · Change by number or by its words
**When** the owner, an Edit person or a Legal Admin writes "change instruction <N> to <rule>", or names an instruction by its words ("change the date rule to …"), **the system shall** replace that instruction's rule with the new one, keep its number and who saved it and when, say legal-review-instruction.change.t.changed, and then show the re-run card for the columns the new rule affects.
- Status: decided; open: q.legal-review-instruction-numbers-after-a-remove.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-instruction.change.x.grace-changes-the-cap-rule: Given instruction 1 of Supplier renewals, saved by Matt, reads treat a 12-month cap as standard. When Grace, the owner, writes "change instruction 1 to treat an 18-month cap as standard". Then Clavia says "Changed instruction 1 to treat an 18-month cap as standard." and shows the card to re-run Liability cap and Cap amount; read back: Grace asks "what instructions does this table have?"; instruction 1 reads the new rule, still saved by Matt.
- Example legal-review-instruction.save.x.lena-asks-for-an-instruction: Given Lena has Review on Supplier renewals. When Lena writes "from now on, treat 60 days' notice as standard". Then nothing is saved and no card shows; Clavia says "Only people who can edit this table can change its instructions.".

#### legal-review-instruction.change.r.an-instruction-it-cannot-find · An instruction the table does not have
**If** no instruction of the table has that number or those words, **then the system shall** leave the instructions as they are, using a remove's words for it (legal-review-instruction.remove.t.couldnt-find).
- Status: unknown; open: q.legal-review-instruction-change-one-it-cannot-find.
- Example legal-review-instruction.change.x.instruction-5: Given the table has two instructions. When Grace writes "change instruction 5 to write amounts in euros". Then nothing changes; Clavia says "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.".
- Example legal-review-instruction.change.x.grace-changes-the-cap-rule: Given instruction 1 of Supplier renewals, saved by Matt, reads treat a 12-month cap as standard. When Grace, the owner, writes "change instruction 1 to treat an 18-month cap as standard". Then Clavia says "Changed instruction 1 to treat an 18-month cap as standard." and shows the card to re-run Liability cap and Cap amount; read back: Grace asks "what instructions does this table have?"; instruction 1 reads the new rule, still saved by Matt.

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

- **bad-input**: [legal-review-instruction.change.r.an-instruction-it-cannot-find](../part-10-review-tables/legal-review-instruction/change.md) · An instruction the table does not have (unknown; open: q.legal-review-instruction-change-one-it-cannot-find).
- **changed-while-open**: [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md). Open question: A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that?
- **copy**: n/a, a change copies nothing; a template saved earlier keeps the rule as it was.
- **deleted-link**: [legal-review-instruction.change.r.an-instruction-it-cannot-find](../part-10-review-tables/legal-review-instruction/change.md) · An instruction the table does not have (unknown; open: q.legal-review-instruction-change-one-it-cannot-find).
- **empty-input**: n/a, "change instruction 2" with no new rule is not a change; Clavia asks what it should say (conv.review-table-chat.r.every-choice-uses-the-existing-question-card).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **locked**: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- **outside**: n/a, the change saves inside the app and nothing is sent to anyone.
- **read-cap**: n/a, the change reads one table's instructions and columns, at most 100 columns (legal-review-table.r.at-most-100-columns).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).
- **time**: n/a, the change is saved at once.
- **who-may**: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.every-choice-uses-the-existing-question-card](../conventions/review-table-chat.md) · Every choice Clavia asks for uses part-1's question card (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).

## 10. Open questions on the way

- [q.legal-review-instruction-change-one-it-cannot-find](../part-10-review-tables/legal-review-instruction/change.md) (two-way door, open): A change names an instruction the table does not have. Does Clavia use the same words as for a remove? If no answer: yes: I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered..
- [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md) (two-way door, open): A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that? If no answer: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3.

See also: [the legal-review-instruction page](../part-10-review-tables/legal-review-instruction/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
