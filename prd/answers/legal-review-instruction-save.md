---
id: book.answer-legal-review-instruction-save
kind: generated
title: What happens when someone does this: Save a standing instruction for a table, from its chat
status: generated
---

# What happens when: Save a standing instruction for a table, from its chat

Action `legal-review-instruction.save`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-instruction/save.md](../part-10-review-tables/legal-review-instruction/save.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card; the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (2 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat, the owner, an Edit person or a Legal Admin writes a standing rule: "from now on",
"going forward" or "for this table", then the rule ("from now on, treat a 12-month cap as standard").
Clavia saves it as the table's next numbered instruction, says so, and asks on a card whether to re-run
the columns the rule affects (legal-review-reading.rerun-after-an-instruction). From then on every
reading follows the table's instructions (conv.review-reading.r.every-reading-follows-the-tables-instructions);
answers already in the table do not change until their column is read again
(legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards). Instructions live in the
chat only; the table screen has no control for them
(legal-review-instruction.r.set-listed-changed-and-removed-only-in-the-chat). Saving happens at once,
with no card; only the re-run it causes asks first. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-instruction/save.md](../part-10-review-tables/legal-review-instruction/save.md))

## 2. Rules it follows

#### legal-review-instruction.save.r.owner-edit-and-legal-admin-only · Only the owner, Edit and Legal Admins change instructions
**If** a Review person asks the chat to save, change or remove an instruction, **then the system shall** save nothing and say legal-review-instruction.save.t.not-allowed; the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) have their instruction saved, changed or removed, and the server refuses one from anyone else.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-instruction.save.x.lena-asks-for-an-instruction: Given Lena has Review on Supplier renewals. When Lena writes "from now on, treat 60 days' notice as standard". Then nothing is saved and no card shows; Clavia says "Only people who can edit this table can change its instructions.".
- Example legal-review-instruction.save.x.matt-saves-the-cap-rule: Given Supplier renewals has no instructions, and the columns Liability cap, Cap amount and Renewal date; Matt has Edit. When Matt writes "from now on, treat a 12-month cap as standard; mark anything lower Needs review". Then Clavia says "Saved as an instruction for this table: treat a 12-month cap as standard; mark anything lower Needs review. New columns, and columns read again, will follow it."; the card "Re-run the columns this affects?" names Liability cap and Cap amount, not Renewal date, with Re-run 2 columns and Not now; read back: Grace asks the chat "what instructions does this table have?"; it lists the rule as instruction 1.

#### legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects · Saved at once, then the re-run card for the columns it affects
**When** the owner, an Edit person or a Legal Admin writes "from now on", "going forward" or "for this table" and a rule, **the system shall** save the rule at once as the table's next instruction, keeping who asked for it and when, say legal-review-instruction.save.t.saved, and then show the card "Re-run the columns this affects?" naming only the columns the rule affects (a date rule: the Date columns; a currency rule: the Currency columns; a rule about our side: every column).
- Status: decided; open: q.legal-review-instruction-who-reads-who-saved-it.
- Example legal-review-instruction.save.x.matt-saves-the-cap-rule: Given Supplier renewals has no instructions, and the columns Liability cap, Cap amount and Renewal date; Matt has Edit. When Matt writes "from now on, treat a 12-month cap as standard; mark anything lower Needs review". Then Clavia says "Saved as an instruction for this table: treat a 12-month cap as standard; mark anything lower Needs review. New columns, and columns read again, will follow it."; the card "Re-run the columns this affects?" names Liability cap and Cap amount, not Renewal date, with Re-run 2 columns and Not now; read back: Grace asks the chat "what instructions does this table have?"; it lists the rule as instruction 1.
- Example legal-review-instruction.save.x.a-date-rule: Given the table has the Date columns Renewal date and Notice deadline, and one instruction already. When Grace writes "for this table, write dates as 30/06/2027". Then the rule is saved as instruction 2; the card names Renewal date and Notice deadline: "Renewal date and Notice deadline would be read again. Verified and edited answers that read differently will wait for you to accept or reject.".

#### legal-review-instruction.save.r.a-rule-it-cannot-follow · A rule about who may do what, or about verifying
**If** the rule would change who may do what, or make Clavia verify answers (legal-review-instruction.r.what-an-instruction-can-change), **then the system shall** save nothing and say why, pointing to Share for roles and to the person's own Verify.
- Status: unknown; open: q.legal-review-instruction-a-rule-it-cannot-follow.
- Example legal-review-instruction.save.x.verify-them-yourself: Given Grace owns Supplier renewals. When Grace writes "from now on, verify every answer you are sure of". Then nothing is saved; Clavia says it cannot verify answers, and that verifying is the person's own act.
- Example legal-review-instruction.save.x.matt-saves-the-cap-rule: Given Supplier renewals has no instructions, and the columns Liability cap, Cap amount and Renewal date; Matt has Edit. When Matt writes "from now on, treat a 12-month cap as standard; mark anything lower Needs review". Then Clavia says "Saved as an instruction for this table: treat a 12-month cap as standard; mark anything lower Needs review. New columns, and columns read again, will follow it."; the card "Re-run the columns this affects?" names Liability cap and Cap amount, not Renewal date, with Re-run 2 columns and Not now; read back: Grace asks the chat "what instructions does this table have?"; it lists the rule as instruction 1.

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

- **bad-input**: [legal-review-instruction.save.r.a-rule-it-cannot-follow](../part-10-review-tables/legal-review-instruction/save.md) · A rule about who may do what, or about verifying (unknown; open: q.legal-review-instruction-a-rule-it-cannot-follow).
- **copy**: n/a, an instruction is copied only with its table (legal-review-table.duplicate) or into a template (legal-review-template.create).
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: n/a, "from now on" with no rule after it is not a save; Clavia reads the message as another kind (kinds-review-table-message).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **lands-where**: n/a, an instruction goes on the table open beside the chat, the only place it can go (conv.review-table-chat.r.beside-table-clavia-acts-asker-role).
- **locked**: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- **lost-answer**: [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- **numeric-range**: [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md). Open question: A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that?
- **outside**: n/a, the instruction saves inside the app and nothing is sent to anyone; the words go only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **read-cap**: n/a, the save reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns), to name the ones the rule affects.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).
- **time**: n/a, the instruction is saved at once and holds until it is changed or removed; nothing waits on a clock.
- **who-may**: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only](../part-10-review-tables/legal-review-instruction/save.md) · Only the owner, Edit and Legal Admins change instructions (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-instruction-a-rule-it-cannot-follow](../part-10-review-tables/legal-review-instruction/save.md) (two-way door, open): Someone asks for an instruction that would change who may do what, or make Clavia verify ("from now on, verify the ones you are sure of"). What does Clavia say? If no answer: it saves nothing and says: I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer.
- [q.legal-review-instruction-a-rule-that-affects-no-column](../part-10-review-tables/legal-review-instruction/save.md) (two-way door, open): An instruction affects no column the table has yet (a currency rule in a table with no Currency column). Is the re-run card shown? If no answer: no: the instruction is saved and the message alone shows, since there is nothing to re-run.
- [q.legal-review-instruction-numbers-after-a-remove](../part-10-review-tables/legal-review-instruction/00-about.md) (two-way door, open): A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that? If no answer: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3.
- [q.legal-review-instruction-who-reads-who-saved-it](../part-10-review-tables/legal-review-instruction/00-about.md) (two-way door, open): Is who saved an instruction, and when, shown anywhere (the chat's list of instructions, a template's instructions)? And does a copy keep it? If no answer: the chat's list says who saved each one and when; a copy in a duplicate or a template keeps them.

See also: [the legal-review-instruction page](../part-10-review-tables/legal-review-instruction/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
