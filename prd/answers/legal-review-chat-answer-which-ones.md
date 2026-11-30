---
id: book.answer-legal-review-chat-answer-which-ones
kind: generated
title: What happens when someone does this: Answer a which ones question, and list or filter the documents that match
status: generated
---

# What happens when: Answer a which ones question, and list or filter the documents that match

Action `legal-review-chat.answer-which-ones`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-which-ones.md](../part-10-review-tables/legal-review-chat/answer-which-ones.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card; the List them here, or filter the table? — a which ones answer has more than 5; List them, Filter the table (Recommended); needed, fixed kind on Every question card Clavia asks with in Review tables; the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`, `screen.question-card.option`.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks which documents have an answer: a value, an amount over or under a figure, an option
of a pick list, whether a clause is there at all, or what a column's answers are across the table. Clavia counts from
the cells and lists 5 or fewer in the chat; for more it asks, on a card, to list them here or filter the table, with
Filter the table recommended. A filter is the asker's view change, done by legal-review-view.change-from-chat with
Undo. The reply is part-1's message (chat-thread.ask). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-which-ones.md](../part-10-review-tables/legal-review-chat/answer-which-ones.md))

## 2. Rules it follows

#### legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed · Five or fewer are listed in the chat; more ask first
**When** a which ones answer matches documents, **the system shall** list them in the chat when they are 5 or fewer (legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips), and ask with the card List them here, or filter the table? when they are more (legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter).
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.four-with-30-days: Given 4 of the 27 documents of Supplier renewals have a Notice period of 30 days. When Matt Rivera asks "which ones have 30 days' notice?". Then Clavia replies These 4: with 4 chips, each counterparty with 30 days; no card shows.
- Example legal-review-chat.answer-which-ones.x.seven-with-60-days: Given 7 of the 27 have a Notice period of 60 days. When Matt asks "which have 60 days' notice?", presses Filter the table, then Undo. Then Clavia says Notice period is 60 days for 7 of the 27 documents. and the card asks List them here, or filter the table? with Filter the table selected; after Filter the table the message says Filtered the table to the 7. Show all 27 and his view shows 7 rows; Undo brings back all 27; had he picked List them, the message would list These 7: 1. … to 7., each with its value.

#### legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips · Five or fewer: These N, as chips with their values
**When** 5 or fewer documents match, **the system shall** reply with legal-review-chat.answer-which-ones.t.these-n, each document a chip with its value.
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.four-with-30-days: Given 4 of the 27 documents of Supplier renewals have a Notice period of 30 days. When Matt Rivera asks "which ones have 30 days' notice?". Then Clavia replies These 4: with 4 chips, each counterparty with 30 days; no card shows.

#### legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter · More than five: the count, then List them or Filter the table
**When** more than 5 documents match, **the system shall** say legal-review-chat.answer-which-ones.t.column-is-value-for-n-of-m, then ask with the card List them here, or filter the table? (kind.review-table-card.list-them-or-filter), Filter the table recommended; List them gives legal-review-chat.answer-which-ones.t.these-n-numbered, every match numbered with its value; Filter the table filters the asker's view to them (legal-review-view.change-from-chat) and says legal-review-chat.answer-which-ones.t.filtered-to-n, with Undo.
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.seven-with-60-days: Given 7 of the 27 have a Notice period of 60 days. When Matt asks "which have 60 days' notice?", presses Filter the table, then Undo. Then Clavia says Notice period is 60 days for 7 of the 27 documents. and the card asks List them here, or filter the table? with Filter the table selected; after Filter the table the message says Filtered the table to the 7. Show all 27 and his view shows 7 rows; Undo brings back all 27; had he picked List them, the message would list These 7: 1. … to 7., each with its value.

#### legal-review-chat.answer-which-ones.r.none-none-documents-column-value · None match: said with the column and the value
**When** no document matches, **the system shall** reply with legal-review-chat.answer-which-ones.t.none-of-the, naming the column and the value asked for.
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.none-with-120-days: Given no document of the 27 has a Notice period of 120 days. When Matt asks "which ones need 120 days' notice?". Then Clavia replies None of the 27 documents has a Notice period that is 120 days..

#### legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days · Amounts are compared as numbers, and words that cannot be compared are said
**When** the question compares amounts ("a cap over $1m", "more than 60 days' notice", "at least 12 months"), **the system shall** compare the answers as numbers in the same currency or unit, and say legal-review-chat.answer-which-ones.t.left-out-in-words for the answers given as a rule in words, with chips to them.
- Status: decided; open: q.legal-review-chat-amounts-in-another-currency.
- Example legal-review-chat.answer-which-ones.x.caps-over-a-million: Given Cap amount: 5 documents above USD 1,000,000, 19 below, 3 given as 12 months of fees. When Matt asks "which have a cap over $1m?". Then the 5 above are listed; the reply adds 3 give the cap as a rule in words, so I left them out: and 3 chips.

#### legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option · Pick lists and yes-or-no are counted by option
**When** the question is about a pick list or a yes-or-no column, **the system shall** count the answers by option, the option asked about first (legal-review-chat.answer-which-ones.t.counted-by-option).
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.exit-without-cause: Given Exit without cause across 59 documents: Us only 15, Either party 9, Neither 35. When Grace Coleman asks "which can only we end early?". Then Clavia replies 15 of the 59: Us only. Either party: 9. Neither: 35..

#### legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer · Presence: how many have an answer, and how many do not mention it
**When** the question asks which documents have a clause at all ("which have a non-solicit clause"), **the system shall** reply with legal-review-chat.answer-which-ones.t.presence, the documents with an answer as chips, and the rest counted as not mentioning it.
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.non-solicit: Given a Non-solicit column has answers for 8 of 27 documents and Not found for 19. When Grace asks "which have a non-solicit clause?". Then Clavia replies 8 of the 27 documents have an answer for Non-solicit: with 8 chips, then The other 19 don’t mention it..

#### legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across · A column's answers across the table: up to 3 common answers, then the rest
**When** the question asks what a column's answers are across the table ("what are the notice periods?"), **the system shall** reply with legal-review-chat.answer-which-ones.t.column-across: up to 3 most common answers with their counts, the count Not found, and, when there are other answers, and N others, for example: with 5 chips.
- Status: decided.
- Example legal-review-chat.answer-which-ones.x.what-are-the-notice-periods: Given Notice period across 27: 90 days 10, 60 days 7, 30 days 4, Not found 6. When Grace asks "what are the notice periods?". Then Clavia replies Notice period across 27 documents: 90 days in 10, 60 days in 7, 30 days in 4. Not found in 6.; with a fourth answer kind present, the reply would add and 1 others, for example: and its chip.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo (kind.review-chat-change.view-only): the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.view-only](../part-10-review-tables/kinds-review-chat-change.md).
- List them here, or filter the table? — a which ones answer has more than 5; List them, Filter the table (Recommended); needed, fixed (kind.review-table-card.list-them-or-filter): the List them here, or filter the table? — a which ones answer has more than 5; List them, Filter the table (Recommended); needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.list-them-or-filter](../part-10-review-tables/kinds-review-table-card.md).
- 12. A question: answered from the table, or from one document, or needing a new column (offer card) (kind.review-table-message.question): the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.question](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: [legal-review-chat.answer-which-ones.r.none-none-documents-column-value](../part-10-review-tables/legal-review-chat/answer-which-ones.md) · None match: said with the column and the value (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: [q.legal-review-chat-how-long-a-list](../part-10-review-tables/legal-review-chat/answer-which-ones.md). Open question: A person picks List them for 900 matches. Does the message list all 900?
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, dates and windows are legal-review-chat.answer-dates-and-order's.
- **who-may**: [legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows](../part-10-review-tables/legal-review-chat/answer-from-the-table.md) · A Review person's not-verified note counts only their rows (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: These 4: <chips with values>.. What really happens: 5 or fewer matches, each a chip that selects its cell (rule [legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: <Column> is 60 days for 7 of the 27 documents.. What really happens: said before the card when more than 5 match; the card is kind.review-table-card.list-them-or-filter (rule [legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: These 7: 1. <document> · <value> …. What really happens: after List them: every match numbered with its value (rule [legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: Filtered the table to the 7. Show all 27. What really happens: after Filter the table: the asker's view only is filtered (legal-review-view.change-from-chat); Show all 27 clears it, and Undo (screen.review-toast.undo) takes the filter back (rule [legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: None of the 27 documents has a <Column> that is <value>.. What really happens: no document matches; nothing is filtered (rule [legal-review-chat.answer-which-ones.r.none-none-documents-column-value](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: 3 give the cap as a rule in words, so I left them out: <chips>.. What really happens: answers that are a rule in words, not a figure, are not compared; their chips let the person check them (rule [legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: 15 of the 59: Us only. Either party: 9. Neither: 35.. What really happens: every option counted, the one asked about first (rule [legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: N of the M documents have an answer for <Column>: <chips>. The other N don’t mention it.. What really happens: documents with an answer as chips; Not found and Not applicable count as not mentioning it (rule [legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).
- screen.bot-turn shows: <Column> across 27 documents: 90 days in 10, 60 days in 7, 30 days in 4. Not found in 6.. What really happens: up to 3 most common answers, then and N others, for example: <5 chips> when there are more kinds of answer (rule [legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across](../part-10-review-tables/legal-review-chat/answer-which-ones.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- [legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows](../part-10-review-tables/legal-review-chat/answer-from-the-table.md) · A Review person's not-verified note counts only their rows (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-amounts-in-another-currency](../part-10-review-tables/legal-review-chat/answer-which-ones.md) (two-way door, open): Asked for caps over $1m, some caps are in EUR or GBP. Are they compared, and how? If no answer: not converted: they are left out and said, as answers in words are.
- [q.legal-review-chat-how-long-a-list](../part-10-review-tables/legal-review-chat/answer-which-ones.md) (two-way door, open): A person picks List them for 900 matches. Does the message list all 900? If no answer: up to 50 numbered, then and N more in the table with Filter the table.
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
