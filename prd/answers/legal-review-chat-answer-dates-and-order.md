---
id: book.answer-legal-review-chat-answer-dates-and-order
kind: generated
title: What happens when someone does this: Answer questions about dates, order and date windows, and sort the table
status: generated
---

# What happens when: Answer questions about dates, order and date windows, and sort the table

Action `legal-review-chat.answer-dates-and-order`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-dates-and-order.md](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card; the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table; the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks which documents renew or must be acted on before a date, which come first, which end
in a window, or which renew in the window the chat searched. Clavia answers from the date columns (renewal words read
Renewal date, acting words read Notice deadline), shows a small table or chips, and, for order and window questions,
sorts the asker's view by that date with Undo (legal-review-view.change-from-chat, legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries).
Other date questions ("which renews last?", "list the renewal dates") are answered as asked. The reply is part-1's
message (chat-thread.ask). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-dates-and-order.md](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md))

## 2. Rules it follows

#### legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need · Before a date: how many, a small table, and how many deadlines passed or near
**When** a person asks which documents renew, or must be acted on, before a date, **the system shall** read Renewal date for renewal words and Notice deadline for acting words, reply with legal-review-chat.answer-dates-and-order.t.renew-before, then a small table with the columns Document, Renewal date and Notice deadline, showing up to ten documents and how many more are in the table, then legal-review-chat.answer-dates-and-order.t.deadlines-passed-and-due; **when** none does, **the system shall** reply with legal-review-chat.answer-dates-and-order.t.none-renews-before.
- Status: decided; open: q.legal-review-chat-which-today.
- Example legal-review-chat.answer-dates-and-order.x.renew-before-january: Given today is 30 Nov 2026; Supplier renewals has 27 rows; 21 renew before 1 January 2027; 13 of their notice deadlines are past and 2 fall by 30 Dec 2026. When Matt Rivera asks "Which renew before 1 January 2027?", then presses Kestrel Freight's name in the small table. Then Clavia replies 21 of the 27 renew before 1 January 2027. then a table of 10 rows and 11 more in the table, then 13 of their notice deadlines have already passed, and 2 are due in the next 30 days.; the Kestrel document opens at its renewal clause.
- Example legal-review-chat.answer-dates-and-order.x.none-before-march: Given no Renewal date of the 27 falls before 1 March 2026. When Matt asks "what renews before March 2026?". Then Clavia replies None of them renews before 1 Mar 2026. and shows no small table.

#### legal-review-chat.answer-dates-and-order.r.order-come-first-most-urgent-next · Which come first: the first 5, and the table sorted, with Undo
**When** a person asks which come first, what is most urgent or what the next deadline is, **the system shall** reply with legal-review-chat.answer-dates-and-order.t.first-5-deadlines, sort the asker's view by Notice deadline, soonest first (legal-review-view.change-from-chat), and offer Undo.
- Status: decided.
- Example legal-review-chat.answer-dates-and-order.x.most-urgent: Given 16 notice deadlines of the 27 are past. When Grace Coleman asks "what's most urgent?", then presses Undo. Then Clavia replies The first 5 notice deadlines: with 5 chips, then I’ve sorted the table by Notice deadline, soonest first. 16 have already passed.; Grace's view is sorted by Notice deadline; Undo puts back her earlier sort; Matt's view does not change.

#### legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents · A window: how many end or renew in it, and the table sorted
**When** a person asks which end or renew in a window ("Which end in March?", "…in the next 60 days"), **the system shall** reply with legal-review-chat.answer-dates-and-order.t.end-or-renew-in, the window as read (March 2027), with chips, and sort the asker's view by that date with Undo.
- Status: decided; open: q.legal-review-chat-which-today.
- Example legal-review-chat.answer-dates-and-order.x.which-end-in-march: Given today is 30 Nov 2026; 3 of the 27 end or renew in March 2027. When Grace asks "Which end in March?". Then Clavia replies 3 of the 27 documents end or renew in March 2027: with 3 chips, and her view is sorted by that date with Undo.

#### legal-review-chat.answer-dates-and-order.r.window-chat-searched-renew-window-all · The window the chat searched: all, split by renewing and ending, sorted by notice deadline
**When** a person asks which renew in the window the chat searched ("which renew in that window?"), **the system shall** reply with legal-review-chat.answer-dates-and-order.t.all-in-that-window, counting those that renew automatically and those that simply end, sort the asker's view by Notice deadline, soonest first, and offer Undo.
- Status: decided.
- Example legal-review-chat.answer-dates-and-order.x.in-that-window: Given the chat was made by the search contracts renewing Jan–Jun 2027; its table holds 101, 88 renewing automatically. When Grace reloads the page and asks "which renew in that window?". Then Clavia replies All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top. with Undo.

#### legal-review-chat.answer-dates-and-order.r.renews-last-list-renewal-dates-answered · Other date questions are answered as asked, never with the window sentence
**If** a date question is not about before a date, order, or a window ("Which renews last?", "list the renewal dates"), **then the system shall** answer it as asked (the last one; the list rule of legal-review-chat.answer-which-ones), never with the window sentence.
- Status: decided.
- Example legal-review-chat.answer-dates-and-order.x.which-renews-last: Given in Supplier renewals, Pylon Systems renews last, on 30 Nov 2028. When Grace asks "which renews last?". Then Clavia names Pylon Systems and 30 Nov 2028 with a chip; no window sentence is given and the table is not sorted.
- Example legal-review-chat.answer-dates-and-order.x.in-that-window: Given the chat was made by the search contracts renewing Jan–Jun 2027; its table holds 101, 88 renewing automatically. When Grace reloads the page and asks "which renew in that window?". Then Clavia replies All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top. with Undo.

#### legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document · In the small table, a name opens the document at the clause; a value selects its cell
**When** a person presses a document's name in the small table, **the system shall** open the document at that column's clause, for whoever may open it (legal-review-table.c.may-open-the-document); **when** they press a value, **the system shall** select its cell.
- Status: decided.
- Uses the test [legal-review-table.c.may-open-the-document](../part-10-review-tables/legal-review-table/00-about.md) (may open the document view and download a document): the person is the owner, a Legal Admin or Edit, for every document in the table; or Review, for the documents of their own rows. Never View
- Example legal-review-chat.answer-dates-and-order.x.renew-before-january: Given today is 30 Nov 2026; Supplier renewals has 27 rows; 21 renew before 1 January 2027; 13 of their notice deadlines are past and 2 fall by 30 Dec 2026. When Matt Rivera asks "Which renew before 1 January 2027?", then presses Kestrel Freight's name in the small table. Then Clavia replies 21 of the 27 renew before 1 January 2027. then a table of 10 rows and 11 more in the table, then 13 of their notice deadlines have already passed, and 2 are due in the next 30 days.; the Kestrel document opens at its renewal clause.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo (kind.review-chat-change.view-only): the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.view-only](../part-10-review-tables/kinds-review-chat-change.md).
- 12. A question: answered from the table, or from one document, or needing a new column (offer card) (kind.review-table-message.question): the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.question](../part-10-review-tables/kinds-review-table-message.md).
- Sorted them by renewal date, soonest first. (kind.review-thoughts-step.sorted-by-renewal-date): the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.sorted-by-renewal-date](../part-10-review-tables/kinds-review-thoughts-step.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md) · Before a date: how many, a small table, and how many deadlines passed or near (decided; open: q.legal-review-chat-which-today).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md) · Before a date: how many, a small table, and how many deadlines passed or near (decided; open: q.legal-review-chat-which-today).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: [q.legal-review-chat-which-today](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md). Open question: Already passed, in the next 30 days and in March count from today. Whose today: the asker's time zone, or the company's?
- **who-may**: [legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md) · In the small table, a name opens the document at the clause; a value selects its cell (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: 21 of the 27 renew before 1 January 2027.. What really happens: counted from Renewal date (Notice deadline for acting words), then a small table of 10 rows and N more in the table (rule [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md)).
- screen.bot-turn shows: 13 of their notice deadlines have already passed, and 2 are due in the next 30 days.. What really happens: worked out from those documents' Notice deadline answers and today's date (q.legal-review-chat-which-today), in that order (rule [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md)).
- screen.bot-turn shows: None of them renews before …. What really happens: no document's Renewal date is before the date asked; no small table (rule [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md)).
- screen.bot-turn shows: The first 5 notice deadlines: <chips>. I’ve sorted the table by Notice deadline, soonest first. 16 have already passed.. What really happens: the asker's view is sorted (legal-review-view.change-from-chat); Undo (screen.review-toast.undo) puts back their earlier sort; the passed count is worked out from Notice deadline and today (rule [legal-review-chat.answer-dates-and-order.r.order-come-first-most-urgent-next](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md)).
- screen.bot-turn shows: N of the M documents end or renew in March 2027: <chips>.. What really happens: the window as read, worked out from the words and today; the asker's view is sorted by that date with Undo (rule [legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md)).
- screen.bot-turn shows: All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top.. What really happens: the window of the chat's own search; renew automatically is read from Auto-renews or the renewal clause; the asker's view is sorted with Undo (rule [legal-review-chat.answer-dates-and-order.r.window-chat-searched-renew-window-all](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.
- [q.legal-review-chat-which-today](../part-10-review-tables/legal-review-chat/answer-dates-and-order.md) (two-way door, open): Already passed, in the next 30 days and in March count from today. Whose today: the asker's time zone, or the company's? If no answer: the asker's own time zone, as the rest of the app shows dates to them.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
