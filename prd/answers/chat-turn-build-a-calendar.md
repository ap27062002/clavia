---
id: book.answer-chat-turn-build-a-calendar
kind: generated
title: What happens when someone does this: Build the renewal calendar a chat job asks for, beside the chat
status: generated
---

# What happens when: Build the renewal calendar a chat job asks for, beside the chat

Action `chat-turn.build-a-calendar`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/build-a-calendar.md](../part-1-chat/chat-turn/build-a-calendar.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the renewal dates read out of contracts kind on What the panel beside the chat can be; the action Build a renewal calendar from the term, renewal, notice and option clauses; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 7 (7 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia lays out a renewal calendar inside a chat reply, when the renewal calendar job asks for one. It
takes the dates the job read out of the contracts, and opens them beside the chat: tiles, a month grid,
an upcoming list, and the clause behind each date. A follow-up in the chat narrows it, so chat-thread.ask
starts it too.

**Why a page of its own, and not one of the four outputs.** None of chat-turn.build-a-table,
chat-turn.build-a-deck, chat-turn.write-a-document or chat-turn.draft-an-email is a calendar: none has a
month grid, or a date that opens its contract. What it is built as is the PM's question
q.chat-turn-calendar-and-inbox-are-built-as. It reuses two of the four for what leaves it: a sheet of the
dates, and an email of the deadlines.

What the whole job does stays on chat-thread.build-a-renewal-calendar: which contracts are read, and what
the reply says. Every date names its clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says
for every output.

(from [part-1-chat/chat-turn/build-a-calendar.md](../part-1-chat/chat-turn/build-a-calendar.md))

## 2. Rules it follows

#### chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat · The agent has a way to open a calendar beside the chat
**The system shall** give the Clavia agent a way to open a renewal calendar beside the chat, from the reply's card, built from the dates it hands over.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs.
- Example chat-turn.build-a-calendar.x.the-job-opens-its-calendar: Given a lawyer may open four of the twelve contracts in the Repository. When she asks for a renewal calendar over the Repository. Then the reply has a card for the calendar, and the calendar opens beside the chat; it is handed the dates of her four contracts, each with its contract, its kind, the owner, the value and the clause words; it shows those dates and no others; read back: the agent's setup holds a way to open a calendar, and opening the card again shows the same dates.

#### chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause · The calendar is given each date with its contract and its clause, and shows only those
**When** a calendar is built, **the system shall** hand it each date the job read, with its contract, what kind of date it is, the contract's owner and value, and the words of the clause the date was read out of, and the calendar **shall** show only those dates.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as.
- Example chat-turn.build-a-calendar.x.the-job-opens-its-calendar: Given a lawyer may open four of the twelve contracts in the Repository. When she asks for a renewal calendar over the Repository. Then the reply has a card for the calendar, and the calendar opens beside the chat; it is handed the dates of her four contracts, each with its contract, its kind, the owner, the value and the clause words; it shows those dates and no others; read back: the agent's setup holds a way to open a calendar, and opening the card again shows the same dates.

#### chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date · The calendar shows what is urgent, a month at a time, and the clause behind any date
**The system shall** show, in the calendar, four tiles counting what falls due in thirty days, what falls in ninety, how many contracts renew themselves and how many notice windows have already been missed; a month grid whose marks are explained by a legend; an upcoming list; and, for any date, the contract's owner, its value, the words of the clause the date was read out of, and the ways on from there — opening the contract, drafting the notice, putting it in a calendar of one's own.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives, q.chat-thread-build-a-renewal-calendar-what-it-opens-on, q.chat-thread-build-a-renewal-calendar-what-the-tiles-count, q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list, q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file.
- Example chat-thread.build-a-renewal-calendar.x.a-calendar-is-built-over-the-repository: Given the Repository holds twelve contracts, of which a Junior on the Legal team may open four. When she asks for a renewal calendar over the Repository. Then the dates are read out of the term, renewal, notice and option clauses of her four, and of no others; the four tiles count what falls due in thirty days and ninety, how many renew themselves and how many notice windows have gone by - over her four; opening a date shows the contract's owner, its value, the words of the clause the date came from, and the ways on from there; read back: nothing in the calendar names a contract she may not open, and an Admin asking the same question gets a fuller calendar from the same Repository.
- Example chat-turn.build-a-calendar.x.the-tiles-and-the-grid: Given a calendar over three contracts, one with a notice deadline in twelve days and one whose notice window closed last week. When the calendar opens. Then the four tiles count what falls due in thirty days, in ninety, how many renew themselves, and the one notice window missed; the month grid marks each date, and its legend says what each mark means; picking the date in twelve days shows the contract's owner, its value, the words of its clause, and Open contract, Draft notice and Add to calendar; the upcoming list holds the dates still to come; read back: the missed tile says 1, and the date in twelve days is in the thirty-day tile.

#### chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar · Asking in the chat narrows the calendar, and the way back is on the panel
**When** a person narrows the calendar by asking in the chat, **the system shall** apply that to the grid itself rather than answering in words alone, and **shall** show on the panel the way back to everything.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means, q.chat-thread-build-a-renewal-calendar-asking-about-one-contract.
- Example chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat: Given a renewal calendar open, covering the contracts the person may read. When they ask which of them renew themselves, and then export what is left. Then the grid itself narrows to those contracts, and the panel offers the way back to all of them; the export carries what the grid is showing, as a calendar feed or as columns; the deadlines can be emailed to the people who own those contracts; read back: going back to all of them restores the rest, and the export of the narrowed view holds only what was shown.

#### chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners · A calendar leaves as a feed or a sheet, and its deadlines can be sent to the people who own the contracts
**The system shall** let a calendar leave as a calendar feed, as a spreadsheet or as plain columns, and **shall** let its deadlines be emailed to the people who own the contracts they belong to.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-build-a-renewal-calendar-what-the-feed-carries.
- Example chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat: Given a renewal calendar open, covering the contracts the person may read. When they ask which of them renew themselves, and then export what is left. Then the grid itself narrows to those contracts, and the panel offers the way back to all of them; the export carries what the grid is showing, as a calendar feed or as columns; the deadlines can be emailed to the people who own those contracts; read back: going back to all of them restores the rest, and the export of the narrowed view holds only what was shown.

#### chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table · A calendar's Excel or CSV is built as a table, one row for each date it shows
**When** a person exports the calendar as Excel or CSV, **the system shall** build the sheet with chat-turn.build-a-table, with one row for each date the calendar shows.
- Status: unknown; open: q.chat-turn-build-a-calendar-who-makes-the-sheet, q.chat-thread-build-a-renewal-calendar-what-the-feed-carries.
- Example chat-turn.build-a-calendar.x.the-sheet-holds-the-dates-shown: Given a calendar narrowed to the three contracts that renew themselves, which show six dates. When the lawyer exports it as Excel. Then the sheet has six rows, one for each date shown, and no made-up row; read back: the CSV export of the same view has the same six rows.

#### chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action · The deadlines to the owners are drafted as emails, and nothing goes until the person sends them
**When** a person asks to email the deadlines to the contract owners, **the system shall** draft them with chat-turn.draft-an-email, and **shall not** send any until the person presses Send.
- Status: unknown; open: q.chat-thread-build-a-renewal-calendar-email-to-owners, q.chat-thread-a-job-email-is-really-sent.
- Example chat-turn.build-a-calendar.x.the-deadlines-are-drafted-for-the-owners: Given a calendar open, with deadlines on contracts that two different owners look after. When the lawyer asks to email the deadlines to the owners. Then the deadlines are drafted with the same email action the deal review pack uses; nothing is sent before she presses Send; read back: no owner has had an email until she sends one.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- renewal dates read out of contracts (kind.panel-surface.calendar): the renewal dates read out of contracts kind on What the panel beside the chat can be. Home: [kind.panel-surface.calendar](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a calendar is never copied; a follow-up in the chat narrows the same one (chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar).
- **deleted-link**: [q.chat-turn-build-a-calendar-a-contract-is-gone](../part-1-chat/chat-turn/build-a-calendar.md). Open question: A calendar is built, and then one of its contracts is deleted, or the person may no longer open it. What does the calendar show for that contract's dates?
- **empty-input**: [q.chat-thread-build-a-renewal-calendar-no-dates](../part-1-chat/chat-thread/build-a-renewal-calendar.md). Open question: A calendar is asked for, and none of the contracts it reads (the Repository's that the person may open, or the bundle sent) has a term, renewal, notice or option date. What does the person see?
- **outside**: [chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action](../part-1-chat/chat-turn/build-a-calendar.md) · The deadlines to the owners are drafted as emails, and nothing goes until the person sends them (unknown; open: q.chat-thread-build-a-renewal-calendar-email-to-owners, q.chat-thread-a-job-email-is-really-sent).
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [q.chat-thread-build-a-renewal-calendar-drafting-a-notice](../part-1-chat/chat-thread/build-a-renewal-calendar.md). Open question: In the shared Chat prototype Draft non-renewal notice, or Draft extension notice for a contract with an option, drafts an email to the other side with the contract attached, saying by when it must reach them and to check the notices clause for the address. It refuses when the contract does not renew itself, has no option, or could not be read. A notice goes to a real person outside, so it waits for you. Who really sends an email is q.chat-thread-a-job-email-is-really-sent; this asks who the notice is addressed to. Who is it addressed to?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A typed message is refused while the reply is still running (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.build-a-calendar.x.the-tiles-and-the-grid](../part-1-chat/chat-turn/build-a-calendar.md). Given a calendar over three contracts, one with a notice deadline in twelve days and one whose notice window closed last week. When the calendar opens. Then the four tiles count what falls due in thirty days, in ninety, how many renew themselves, and the one notice window missed; the month grid marks each date, and its legend says what each mark means; picking the date in twelve days shows the contract's owner, its value, the words of its clause, and Open contract, Draft notice and Add to calendar; the upcoming list holds the dates still to come; read back: the missed tile says 1, and the date in twelve days is in the thirty-day tile.
- **who-may**: [chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause](../part-1-chat/chat-turn/build-a-calendar.md) · The calendar is given each date with its contract and its clause, and shows only those (unknown; open: q.chat-turn-calendar-and-inbox-are-built-as).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A typed message is refused while the reply is still running (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom? If no answer: wait.
- [q.chat-thread-build-a-renewal-calendar-drafting-a-notice](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (one-way door, open): In the shared Chat prototype Draft non-renewal notice, or Draft extension notice for a contract with an option, drafts an email to the other side with the contract attached, saying by when it must reach them and to check the notices clause for the address. It refuses when the contract does not renew itself, has no option, or could not be read. A notice goes to a real person outside, so it waits for you. Who really sends an email is q.chat-thread-a-job-email-is-really-sent; this asks who the notice is addressed to. Who is it addressed to? If no answer: wait.
- [q.chat-thread-build-a-renewal-calendar-email-to-owners](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (one-way door, open): R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype Add to calendar on a contract's detail saves one file of that contract's dates ("key dates.ics"), and says "Calendar file saved". It writes nothing into anyone's calendar. Is that what it does? If no answer: it saves a file the person opens in their own calendar, as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-asking-about-one-contract](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype a question about one contract picks it on the calendar and answers when it renews or ends, by when notice is due and how long is left, quoting the clause and naming its section. Asking about missed windows explains that the contract itself will not help and it would have to be negotiated. A general question gets an overview. Is that how it answers? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-no-dates](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): A calendar is asked for, and none of the contracts it reads (the Repository's that the person may open, or the bundle sent) has a term, renewal, notice or option date. What does the person see? If no answer: the reply says no dates were found and how many contracts were read, and the calendar opens with its tiles at 0 and an empty grid.
- [q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the month grid starts on Monday, marks today and past days, shows up to two dates a day by the contract's short name and "+N more". Pointing at one shows the contract and what the date is. The list, "Upcoming dates", has Date, What, Contract, Owner and When ("passed", "today", "tomorrow", "in N days", marked soon at 30 days or less), with missed ones kept in. An empty view says "Nothing in this view." Is that the grid and the list? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype "next N days" counts days and a month counts 30; this month is 31 days, a quarter 92, a year 365, and "soon" 90. It can filter to auto-renewing contracts, ones that expire, notice deadlines, or an owner by first name. The reply lists up to eight dates and "And N more". With no match it says "Nothing falls in that window" and to say "show all". "Show all" says "Showing every date again." What do the words mean? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-it-opens-on](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the calendar opens on the first urgent contract picked, at that month, or else on this month. Back, next and Today move between months. The title line says how many contracts, from where, and "as of" the date. Is that what it opens on? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-the-feed-carries](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the .ics feed puts a reminder 14 days before each notice, option and talks date. Excel and CSV have Date, Event, Contract, Type, Counterparty, Owner, Value, Detail and Clause. Each says it was saved. What does each export carry? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-the-tiles-count](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the 30-day tile counts notice, option and talks dates still to come. The 90-day tile counts every date still to come that is not missed. Neither follows a filter. The 30-day tile is shown as a warning, and the missed tile turns red above 0. Is that what the tiles count? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype a contract gives these dates: the last day to give notice; when a missed window has closed, plus the next notice deadline after it; the end or "Expired"; the last day of an extension option; and "Start renewal discussions" some days before the end. "Start talks" is not in the PRD's legend. Which dates does a contract give? If no answer: those, with Start talks as a date of its own, as the shared Chat prototype does.
- [q.chat-turn-build-a-calendar-a-contract-is-gone](../part-1-chat/chat-turn/build-a-calendar.md) (two-way door, open): A calendar is built, and then one of its contracts is deleted, or the person may no longer open it. What does the calendar show for that contract's dates? If no answer: its dates say the contract is gone or no longer theirs to open, show none of its clause words, and Open contract and Draft notice are off.
- [q.chat-turn-build-a-calendar-who-makes-the-sheet](../part-1-chat/chat-turn/build-a-calendar.md) (two-way door, open): R-9.5 exports the calendar as Excel or CSV. The agent's table tool (Create Excel) can build that sheet from the dates shown, as it builds the pack's issues table. Or the calendar can make its own file, which it can if it is a page of Legal Brain's own. Who makes the sheet? If no answer: the agent's table tool, one row for each date shown, as for the pack's issues table.
- [q.chat-turn-calendar-and-inbox-are-built-as](../part-1-chat/chat-turn/build-a-calendar.md) (two-way door, open): The renewal calendar (R-9.3) and the actionables inbox (R-10.3) are panels beside the chat. No platform artifact type is a calendar or an inbox: the types are HTML, Markdown, a sheet, PDF, Word, PowerPoint, an email, the document editor and a few others. The platform has an interactive HTML artifact the agent can build (Build_App), but it is switched off. Both panels need live actions: Open contract, Draft notice and Add to calendar on a date; Start review, Reply, Post reply and the done tick on an ask. A file the agent makes cannot run those. For v1, what are the calendar and the inbox built as? If no answer: a page of Legal Brain's own beside the chat, which the agent fills with what the job read.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
