---
id: book.answer-legal-review-column-change-from-chat
kind: generated
title: What happens when someone does this: Rename, move, remove or change a column by asking the chat
status: generated
---

# What happens when: Rename, move, remove or change a column by asking the chat

Action `legal-review-column.change-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/change-from-chat.md](../part-10-review-tables/legal-review-column/change-from-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) kind on How a change by chat is done, at once with Undo or after a confirm card; the Removes (a column, rows): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card; the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables; the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`, `screen.question-card.option`.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat, the owner, an Edit person or a Legal Admin asks Clavia to rename a column, move it,
remove it, or change its prompt or type. Clavia finds the column by its name, then hands the change to
the action that makes it: legal-review-column.rename, legal-review-column.move,
legal-review-column.remove or legal-review-column.edit. A rename and a move are done at once; a remove
and a change of prompt or type ask first on a confirm card (kind.review-table-card.confirm-card), as
every change that removes something or changes answers does
(kind.review-chat-change.removes, kind.review-chat-change.changes-answers). Re-running a column by chat
is legal-review-reading.rerun-from-chat, and hiding one is legal-review-view.change-from-chat. Nothing
of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/change-from-chat.md](../part-10-review-tables/legal-review-column/change-from-chat.md))

## 2. Rules it follows

#### legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat · Only the owner, Edit and Legal Admins change columns by chat
**If** a Review person asks the chat to rename, move, remove or change a column, **then the system shall** change nothing and say legal-review-column.add-from-chat.t.not-allowed, naming the owner; for the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) the change goes ahead as below.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.change-from-chat.x.lena-asks-to-remove: Given Lena has Review on Supplier renewals, owned by Grace Lee. When Lena writes "remove the audit rights column". Then no card shows and nothing changes; Clavia says "Only people who can edit this table can change its columns. Grace Lee or someone with Edit can.".
- Example legal-review-column.change-from-chat.x.grace-renames-the-deadline: Given the table has Notice deadline, mentioned by no other column. When Grace writes "rename Notice deadline to Exit date". Then Clavia says "Renamed Notice deadline to Exit date."; read back: Matt reloads the table; the header reads Exit date.

#### legal-review-column.change-from-chat.r.rename-rename-column-new-call-new · Rename by chat
**When** a person writes "rename <column> to <new>", or "call it <new>" for the last column Clavia added, **the system shall** rename it (legal-review-column.rename), its mentions with it, and say legal-review-column.change-from-chat.t.renamed; **if** it cannot tell which column, it shall ask legal-review-column.change-from-chat.t.which-column-to-rename and change nothing.
- Status: decided.
- Example legal-review-column.change-from-chat.x.grace-renames-the-deadline: Given the table has Notice deadline, mentioned by no other column. When Grace writes "rename Notice deadline to Exit date". Then Clavia says "Renamed Notice deadline to Exit date."; read back: Matt reloads the table; the header reads Exit date.
- Example legal-review-column.change-from-chat.x.rename-what: Given Clavia has added no column in this chat yet. When Grace writes "call it Exit date". Then nothing is renamed; Clavia asks "Which column should I rename? Say, for example, “rename Notice deadline to Exit date”.".

#### legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card · Remove by chat asks on a confirm card
**When** a person writes "remove <column>" or "delete <column>", **the system shall** ask on the confirm card legal-review-column.change-from-chat.t.remove-card, with the mention note when other columns mention it, and **Remove column** and **Cancel**; on Remove column it removes the column (legal-review-column.remove) and says legal-review-column.change-from-chat.t.removed with Undo, whose message is legal-review-column.change-from-chat.t.back-in-the-table.
- Status: decided.
- Example legal-review-column.change-from-chat.x.matt-removes-audit-rights: Given Audit rights has 54 answers. When Matt writes "delete audit rights", presses Remove column on the card, then Undo. Then the card read "Remove Audit rights?" and "This removes the column and its 54 answers from this table, verified ones included."; after Remove column Clavia says "Removed Audit rights and its 54 answers." with Undo; after Undo it says "Audit rights is back in the table, with its 54 answers."; read back: Grace reloads the table; Audit rights is there with its 54 answers.

#### legal-review-column.change-from-chat.r.move-move-column-after-other-start · Move by chat
**When** a person writes "move <column> after <other>" or "move <column> to the start", **the system shall** move it there at once (legal-review-column.move) and say legal-review-column.change-from-chat.t.moved with Undo, which puts it back where it was.
- Status: decided.
- Example legal-review-column.change-from-chat.x.move-the-deadline: Given the columns read Renewal date, Notice period, Governing law, Notice deadline. When Grace writes "move notice deadline after notice period". Then Clavia says "Moved Notice deadline after Notice period." with Undo, and the columns read Renewal date, Notice period, Notice deadline, Governing law; read back: Matt reloads the table; he sees the new order.

#### legal-review-column.change-from-chat.r.change-prompt-type-change-notice-period · Change a prompt or type, on the confirm card
**When** a person asks to change a column's prompt or type ("change the notice period column to a number", "make the cap column ask for the amount in dollars"), **the system shall** show the new prompt and type on the confirm card legal-review-column.change-from-chat.t.change-card, with **Save and re-run** and **Cancel**, adding the verified-answers line when the column has verified answers; on Save and re-run it saves them and re-runs the column (legal-review-column.edit).
- Status: decided.
- Example legal-review-column.change-from-chat.x.notice-period-to-a-number: Given Notice period is Free text with 6 verified answers. When Grace writes "change the notice period column to a number" and presses Save and re-run on the card. Then the card read "Change Notice period?" with the new prompt and Answer type: Number, and "Verified answers that read differently will wait for you. Say “and re-read the verified ones” to replace them."; Notice period is saved as Number and re-run; a verified answer that reads differently waits for Accept or Reject; read back: Grace opens Edit question on Notice period; its type is Number.

#### legal-review-column.change-from-chat.r.a-new-mention-on-the-confirm-card · A rewritten prompt with a new mention, on the confirm card
**When** a person asks to change how a column that depends on others is worked out ("work the deadline out from the end date instead"), **the system shall** rewrite its prompt with the new @mention and show it on the confirm card of a prompt change, as the rule before says.
- Status: decided.
- Example legal-review-column.change-from-chat.x.from-the-end-date: Given Notice deadline's prompt mentions @Renewal date and @Notice period, and the table has End date. When Grace writes "work the deadline out from the end date instead". Then the confirm card "Change Notice deadline?" shows the prompt rewritten with @End date in place of @Renewal date; read back: after Save and re-run, Grace opens Edit question on Notice deadline; its prompt mentions @End date and no longer @Renewal date.

#### legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called · A column name the table does not have
**If** the column named is not in the table, by name or by prompt, **then the system shall** change nothing and say legal-review-column.change-from-chat.t.cant-find-a-column.
- Status: decided.
- Example legal-review-column.change-from-chat.x.no-such-column: Given the table has no column about insurance. When Grace writes "remove the insurance column". Then no card shows and nothing changes; Clavia says "I can’t find a column called “insurance”.".
- Example legal-review-column.change-from-chat.x.grace-renames-the-deadline: Given the table has Notice deadline, mentioned by no other column. When Grace writes "rename Notice deadline to Exit date". Then Clavia says "Renamed Notice deadline to Exit date."; read back: Matt reloads the table; the header reads Exit date.

#### legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed · A confirm card is checked again when pressed
**If** a confirm card to remove or change a column is pressed after someone else changed or removed that column, **then the system shall** check the column again: a removed column changes nothing and says legal-review-column.change-from-chat.t.cant-find-a-column, and a changed one shows the card again with the column as it now is, to press again or cancel.
- Status: decided.
- Example legal-review-column.change-from-chat.x.a-stale-remove-card: Given Matt asked the chat to remove Audit rights, and the confirm card waits in the shared chat. When Grace removes Audit rights from its column menu, then Matt presses Remove column on the card. Then nothing else is removed, and Clavia says I can’t find a column called “Audit rights”.; read back: Matt reloads; the table has no Audit rights column and no other column is gone.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) (kind.review-chat-change.changes-answers): the Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.changes-answers](../part-10-review-tables/kinds-review-chat-change.md).
- Removes (a column, rows): the confirm card first, then Undo (kind.review-chat-change.removes): the Removes (a column, rows): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.removes](../part-10-review-tables/kinds-review-chat-change.md).
- Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed (kind.review-table-card.confirm-card): the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.confirm-card](../part-10-review-tables/kinds-review-table-card.md).
- 6. Column changes: add, rename, remove, move, re-run (and renaming the table) (kind.review-table-message.column-change): the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.column-change](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called](../part-10-review-tables/legal-review-column/change-from-chat.md) · A column name the table does not have (decided).
- **changed-while-open**: [legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed](../part-10-review-tables/legal-review-column/change-from-chat.md) · A confirm card is checked again when pressed (decided).
- **copy**: n/a, a change by chat copies nothing.
- **deleted-link**: [legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called](../part-10-review-tables/legal-review-column/change-from-chat.md) · A column name the table does not have (decided).
- **empty-input**: [legal-review-column.change-from-chat.r.rename-rename-column-new-call-new](../part-10-review-tables/legal-review-column/change-from-chat.md) · Rename by chat (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **locked**: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- **outside**: n/a, the change saves inside the app and nothing is sent to anyone; the words go only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **read-cap**: n/a, Clavia reads one table's columns to find the one named, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: [legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card](../part-10-review-tables/legal-review-column/change-from-chat.md) · Remove by chat asks on a confirm card (decided).
- **who-may**: [legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat](../part-10-review-tables/legal-review-column/change-from-chat.md) · Only the owner, Edit and Legal Admins change columns by chat (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-confirm-card-gone-stale](../part-10-review-tables/legal-review-column/change-from-chat.md) (two-way door, answered): A confirm card to remove or change a column waits in the shared chat, and someone changes or removes that column another way before it is pressed. What does the card do? If no answer: it is checked again when pressed: a removed column gives I can’t find a column called “<name>”, and a changed one shows the card again with the column as it now is.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
