---
id: book.answer-chat-thread-build-a-renewal-calendar
kind: generated
title: What happens when someone does this: Build a renewal calendar from the term, renewal, notice and option clauses
status: generated
---

# What happens when: Build a renewal calendar from the term, renewal, notice and option clauses

Action `chat-thread.build-a-renewal-calendar`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/build-a-renewal-calendar.md](../part-1-chat/chat-thread/build-a-renewal-calendar.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the read term, renewal, notice and option clauses and lay the dates out — the calendar kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer asks for a renewal calendar, over the Repository or over a bundle of contracts they send. Clavia reads the dates out of the term, renewal, notice and option clauses, opens them in the calendar, and leads the reply with what is about to fall due. This is the job kind.chat-job.renewal-calendar.

Every date names the clause it was read from (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on), and what leaves the calendar is what it shows (canvas.r.what-the-panel-shows-is-what-leaves). Both are pointed at, not repeated: the first is on its own action page, the second stays on the canvas page.

The calendar itself is its own action of the reply, with its own rules: chat-turn.build-a-calendar. Its
tiles, its month grid, the chat filter and what leaves it are rules there. This page keeps only what is
about the job as a whole: which contracts are read, and what the reply says.

(from [part-1-chat/chat-thread/build-a-renewal-calendar.md](../part-1-chat/chat-thread/build-a-renewal-calendar.md))

## 2. Rules it follows

#### chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see · A renewal calendar is read out of the clauses, over the contracts the person may already open
**When** a renewal calendar is asked for, **the system shall** read the term, renewal, notice and option clauses of the contracts it is given — the Repository's, or a bundle the person brought — and **shall** cover only the contracts that person may already open, so a calendar is never a way to see a contract they could not have read.
- Status: decided; open: q.chat-thread-build-a-renewal-calendar-a-bundle-of-files.
- Example chat-thread.build-a-renewal-calendar.x.a-calendar-is-built-over-the-repository: Given the Repository holds twelve contracts, of which a Junior on the Legal team may open four. When she asks for a renewal calendar over the Repository. Then the dates are read out of the term, renewal, notice and option clauses of her four, and of no others; the four tiles count what falls due in thirty days and ninety, how many renew themselves and how many notice windows have gone by - over her four; opening a date shows the contract's owner, its value, the words of the clause the date came from, and the ways on from there; read back: nothing in the calendar names a contract she may not open, and an Admin asking the same question gets a fuller calendar from the same Repository.

#### chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite · A calendar's reply leads with what is about to bite, and what has already gone by
**When** a renewal calendar comes back, **the system shall** say how many of the contracts renew themselves, what falls due within thirty days, the first few dates with how long is left on each, and which notice windows have already been missed.
- Status: decided; open: q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read, q.chat-thread-build-a-renewal-calendar-the-follow-ups.
- Example chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply: Given a person asks for a renewal calendar, and then for their actionables; one contract's notice window closed last week, and the same review has been asked for in two places. When each reply comes back. Then the calendar's reply says how many renew themselves, what is due inside thirty days, the first few dates with the days left, and that one notice window has already gone; the inbox's reply counts what is to do, what is for information, what is overdue and what falls today; the review asked for twice is counted once, and the reply says one answer clears both; the reply names the few to start with; read back: the counts in each reply match what the panel shows when it opens.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- read term, renewal, notice and option clauses and lay the dates out — the calendar (kind.chat-job.renewal-calendar): the read term, renewal, notice and option clauses and lay the dates out — the calendar kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.renewal-calendar](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md). Open question: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
- **empty-input**: [q.chat-thread-build-a-renewal-calendar-no-dates](../part-1-chat/chat-thread/build-a-renewal-calendar.md). Open question: A calendar is asked for, and none of the contracts it reads (the Repository's that the person may open, or the bundle sent) has a term, renewal, notice or option date. What does the person see?
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **outside**: [q.chat-thread-build-a-renewal-calendar-email-to-owners](../part-1-chat/chat-thread/build-a-renewal-calendar.md). Open question: R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it?
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [q.chat-thread-build-a-renewal-calendar-email-to-owners](../part-1-chat/chat-thread/build-a-renewal-calendar.md). Open question: R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it?
- **read-cap**: [q.chat-thread-build-a-renewal-calendar-how-many-contracts](../part-1-chat/chat-thread/build-a-renewal-calendar.md). Open question: The calendar over the Repository reads every contract the person may open. Does it stop at some number, and what does the person see past it?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite](../part-1-chat/chat-thread/build-a-renewal-calendar.md) · A calendar's reply leads with what is about to bite, and what has already gone by (decided; open: q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read, q.chat-thread-build-a-renewal-calendar-the-follow-ups).
- **who-may**: [chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see](../part-1-chat/chat-thread/build-a-renewal-calendar.md) · A renewal calendar is read out of the clauses, over the contracts the person may already open (decided; open: q.chat-thread-build-a-renewal-calendar-a-bundle-of-files).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (one-way door, open): In the shared Chat prototype a contract that renews itself but states no renewal period is taken to renew for 12 months, and its dates are worked out from that. A wrong guess can make a lawyer miss a notice deadline. That is law, so it waits for you, and it is main. What does the calendar do with no period stated? If no answer: wait.
- [q.chat-thread-build-a-renewal-calendar-drafting-a-notice](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (one-way door, open): In the shared Chat prototype Draft non-renewal notice, or Draft extension notice for a contract with an option, drafts an email to the other side with the contract attached, saying by when it must reach them and to check the notices clause for the address. It refuses when the contract does not renew itself, has no option, or could not be read. A notice goes to a real person outside, so it waits for you. Who really sends an email is q.chat-thread-a-job-email-is-really-sent; this asks who the notice is addressed to. Who is it addressed to? If no answer: wait.
- [q.chat-thread-build-a-renewal-calendar-email-to-owners](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (one-way door, open): R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-build-a-renewal-calendar-a-bundle-of-files](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype dropping three to twenty files at once makes them one bundle chip, "N contracts", listing the names, and a bundle always runs the calendar. A 21st file and any after it are dropped with no message. How many files make a bundle, and does a bundle always mean a calendar? If no answer: three to twenty files make a bundle, a bundle runs the calendar, and files past twenty are dropped, as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype a contract with no term or renewal clause, or no start date, is listed at the foot of the calendar with "No term or renewal clause found. Check it by hand." or "Couldn't read the start date or term. Check it by hand." The reply names them, and the contract's detail shows the note instead of dates. Is that what happens? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype Add to calendar on a contract's detail saves one file of that contract's dates ("key dates.ics"), and says "Calendar file saved". It writes nothing into anyone's calendar. Is that what it does? If no answer: it saves a file the person opens in their own calendar, as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-asking-about-one-contract](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype a question about one contract picks it on the calendar and answers when it renews or ends, by when notice is due and how long is left, quoting the clause and naming its section. Asking about missed windows explains that the contract itself will not help and it would have to be negotiated. A general question gets an overview. Is that how it answers? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-how-many-contracts](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): The calendar over the Repository reads every contract the person may open. Does it stop at some number, and what does the person see past it? If no answer: it reads every contract the person may open, however many, and the reply says how many it read.
- [q.chat-thread-build-a-renewal-calendar-no-dates](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): A calendar is asked for, and none of the contracts it reads (the Repository's that the person may open, or the bundle sent) has a term, renewal, notice or option date. What does the person see? If no answer: the reply says no dates were found and how many contracts were read, and the calendar opens with its tiles at 0 and an empty grid.
- [q.chat-thread-build-a-renewal-calendar-the-follow-ups](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the calendar's reply offers: which contracts auto-renew, what is due in 90 days, draft a non-renewal notice for the first contract (or which windows were missed), email the deadlines to the owners, and add the dates to my calendar. Are those the follow-ups? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the month grid starts on Monday, marks today and past days, shows up to two dates a day by the contract's short name and "+N more". Pointing at one shows the contract and what the date is. The list, "Upcoming dates", has Date, What, Contract, Owner and When ("passed", "today", "tomorrow", "in N days", marked soon at 30 days or less), with missed ones kept in. An empty view says "Nothing in this view." Is that the grid and the list? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype "next N days" counts days and a month counts 30; this month is 31 days, a quarter 92, a year 365, and "soon" 90. It can filter to auto-renewing contracts, ones that expire, notice deadlines, or an owner by first name. The reply lists up to eight dates and "And N more". With no match it says "Nothing falls in that window" and to say "show all". "Show all" says "Showing every date again." What do the words mean? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-it-opens-on](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the calendar opens on the first urgent contract picked, at that month, or else on this month. Back, next and Today move between months. The title line says how many contracts, from where, and "as of" the date. Is that what it opens on? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-the-feed-carries](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the .ics feed puts a reminder 14 days before each notice, option and talks date. Excel and CSV have Date, Event, Contract, Type, Counterparty, Owner, Value, Detail and Clause. Each says it was saved. What does each export carry? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-what-the-tiles-count](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype the 30-day tile counts notice, option and talks dates still to come. The 90-day tile counts every date still to come that is not missed. Neither follows a filter. The 30-day tile is shown as a warning, and the missed tile turns red above 0. Is that what the tiles count? If no answer: as the shared Chat prototype does.
- [q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives](../part-1-chat/chat-thread/build-a-renewal-calendar.md) (two-way door, open): In the shared Chat prototype a contract gives these dates: the last day to give notice; when a missed window has closed, plus the next notice deadline after it; the end or "Expired"; the last day of an extension option; and "Start renewal discussions" some days before the end. "Start talks" is not in the PRD's legend. Which dates does a contract give? If no answer: those, with Start talks as a date of its own, as the shared Chat prototype does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
