---
id: chat-thread.build-a-renewal-calendar
kind: action
thing: chat-thread
verb: domain
title: Build a renewal calendar from the term, renewal, notice and option clauses
feature: feat.chat-flows.scope.job-renewal-calendar
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: removed
old_ids: [canvas.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see -> chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, canvas.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date -> chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date, canvas.r.a-filter-asked-for-in-the-chat-drives-the-calendar -> chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, canvas.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners -> chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners, chat-turn.r.a-calendar-reply-leads-with-what-is-about-to-bite -> chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite, canvas.x.a-calendar-is-built-over-the-repository -> chat-thread.build-a-renewal-calendar.x.a-calendar-is-built-over-the-repository, canvas.x.the-calendar-is-narrowed-from-the-chat -> chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat, chat-turn.x.a-calendar-reply-and-an-inbox-reply -> chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply]
---

# Build a renewal calendar from the term, renewal, notice and option clauses

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-build-a-renewal-calendar.md](../../answers/chat-thread-build-a-renewal-calendar.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer asks for a renewal calendar, over the Repository or over a bundle of contracts they send. Clavia reads the dates out of the term, renewal, notice and option clauses, opens them in the calendar, and leads the reply with what is about to fall due. This is the job kind.chat-job.renewal-calendar.

Every date names the clause it was read from (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on), and what leaves the calendar is what it shows (canvas.r.what-the-panel-shows-is-what-leaves). Both are pointed at, not repeated: the first is on its own action page, the second stays on the canvas page.

The calendar itself is its own action of the reply, with its own rules: chat-turn.build-a-calendar. Its
tiles, its month grid, the chat filter and what leaves it are rules there. This page keeps only what is
about the job as a whole: which contracts are read, and what the reply says.

## 2. Rules

#### chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see · A renewal calendar is read out of the clauses, over the contracts the person may already open
**When** a renewal calendar is asked for, **the system shall** read the term, renewal, notice and option clauses of the contracts it is given — the Repository's, or a bundle the person brought — and **shall** cover only the contracts that person may already open, so a calendar is never a way to see a contract they could not have read.

```rule
id: chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see
ears: event
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-thread-build-a-renewal-calendar-a-bundle-of-files]
examples: [chat-thread.build-a-renewal-calendar.x.a-calendar-is-built-over-the-repository]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.1 Read term, renewal, notice and option clauses across Vault (12 contracts) or an uploaded bundle (5)."
  - pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"
```

**So the numbers in her PRD are one person's, not the product's.** It describes a calendar of
twenty-two dates across twelve contracts; that is what somebody who may open all twelve sees. A
Junior who may open four gets four contracts' dates and no sign that the others exist. She settled
this on 2026-11-18, choosing the signed-in person's own permissions everywhere over a team-wide
read.

#### chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite · A calendar's reply leads with what is about to bite, and what has already gone by
**When** a renewal calendar comes back, **the system shall** say how many of the contracts renew themselves, what falls due within thirty days, the first few dates with how long is left on each, and which notice windows have already been missed.

```rule
id: chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read, q.chat-thread-build-a-renewal-calendar-the-follow-ups]
examples: [chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.2 Reply: how many auto-renew, what is due in 30 days, the first three dates with days remaining, and notice windows already missed."
```

**A missed notice window is the one thing the calendar exists to prevent**, so it is said in the
reply rather than left to be found on the grid: by the time it is a mark on a month it is already
too late to act on.

## 3. Examples

```example
id: chat-thread.build-a-renewal-calendar.x.a-calendar-is-built-over-the-repository
rules: [chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
case: who-may
states: []
given:
  - the Repository holds twelve contracts, of which a Junior on the Legal team may open four
when: she asks for a renewal calendar over the Repository
then:
  - the dates are read out of the term, renewal, notice and option clauses of her four, and of no others
  - the four tiles count what falls due in thirty days and ninety, how many renew themselves and how many notice windows have gone by - over her four
  - opening a date shows the contract's owner, its value, the words of the clause the date came from, and the ways on from there
  - read back: nothing in the calendar names a contract she may not open, and an Admin asking the same question gets a fuller calendar from the same Repository
proof: none
```

```example
id: chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply
rules: [chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite, chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start]
case: outside
states: []
given:
  - a person asks for a renewal calendar, and then for their actionables
  - one contract's notice window closed last week, and the same review has been asked for in two places
when: each reply comes back
then:
  - the calendar's reply says how many renew themselves, what is due inside thirty days, the first few dates with the days left, and that one notice window has already gone
  - the inbox's reply counts what is to do, what is for information, what is overdue and what falls today
  - the review asked for twice is counted once, and the reply says one answer clears both
  - the reply names the few to start with
  - read back: the counts in each reply match what the panel shows when it opens
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.build-a-renewal-calendar~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.build-a-renewal-calendar.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-renewal-calendar.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.build-a-renewal-calendar.k.outside | outside | n/a: settled by dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause, which answered q.chat-thread-build-a-renewal-calendar-drafting-a-notice: To is pre-filled from the contract's own notices clause, with that clause shown beside the draft; with no clause found, or none Clavia can parse, To is blank and the draft says why |
| chat-thread.build-a-renewal-calendar.k.who-may | who-may | chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see |
| chat-thread.build-a-renewal-calendar.k.time | time | n/a: settled by dec.2026-12-04.a-renewal-with-no-period-is-checked-by-hand, which answered q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated: a contract that renews with no period stated is shown with Check it by hand and no worked-out dates, and nothing of it goes into the .ics feed |
| chat-thread.build-a-renewal-calendar.k.empty-input | empty-input | q.chat-thread-build-a-renewal-calendar-no-dates |
| chat-thread.build-a-renewal-calendar.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.build-a-renewal-calendar.k.read-cap | read-cap | q.chat-thread-build-a-renewal-calendar-how-many-contracts |
| chat-thread.build-a-renewal-calendar.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-renewal-calendar.k.outside-value | outside-value | q.chat-thread-build-a-renewal-calendar-email-to-owners |
| chat-thread.build-a-renewal-calendar.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |
| chat-thread.build-a-renewal-calendar.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions
```question
id: q.chat-thread-build-a-renewal-calendar-email-to-owners
blocks: [chat-thread.build-a-renewal-calendar.k.outside, chat-thread.build-a-renewal-calendar.k.outside-value, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action]
ask: R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it?
options: [the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there (recommended); the app sends the emails itself, one per owner, as the person]
recommended: the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner
```

```question
id: q.chat-thread-build-a-renewal-calendar-no-dates
blocks: [chat-thread.build-a-renewal-calendar.k.empty-input, chat-turn.build-a-calendar.k.empty-input]
ask: A calendar is asked for, and none of the contracts it reads (the Repository's that the person may open, or the bundle sent) has a term, renewal, notice or option date. What does the person see?
options: [the reply says no dates were found and how many contracts were read, and the calendar opens with its tiles at 0 and an empty grid (recommended); no calendar opens, and the reply says why]
recommended: the reply says no dates were found and how many contracts were read, and the calendar opens with its tiles at 0 and an empty grid
default_if_no_answer: the reply says no dates were found and how many contracts were read, and the calendar opens with its tiles at 0 and an empty grid
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-how-many-contracts
blocks: [chat-thread.build-a-renewal-calendar.k.read-cap]
ask: The calendar over the Repository reads every contract the person may open. Does it stop at some number, and what does the person see past it?
options: [it reads every contract the person may open, however many, and the reply says how many it read (recommended); it reads up to a fixed number, and says "N+" when there are more]
recommended: it reads every contract the person may open, however many, and the reply says how many it read
default_if_no_answer: it reads every contract the person may open, however many, and the reply says how many it read
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-a-bundle-of-files
blocks: [chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see]
ask: In the shared Chat prototype dropping three to twenty files at once makes them one bundle chip, "N contracts", listing the names, and a bundle always runs the calendar. A 21st file and any after it are dropped with no message. How many files make a bundle, and does a bundle always mean a calendar?
options: [three to twenty files make a bundle, a bundle runs the calendar, and files past twenty are dropped, as the shared Chat prototype does | two or more files make a bundle, and the person's words decide the job]
recommended: three to twenty files make a bundle, a bundle runs the calendar, and files past twenty are dropped, as the shared Chat prototype does
default_if_no_answer: three to twenty files make a bundle, a bundle runs the calendar, and files past twenty are dropped, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated
blocks: [chat-thread.build-a-renewal-calendar.k.time]
ask: In the shared Chat prototype a contract that renews itself but states no renewal period is taken to renew for 12 months, and its dates are worked out from that. A wrong guess can make a lawyer miss a notice deadline. That is law, so it waits for you, and it is main. What does the calendar do with no period stated?
options: [it shows the contract with "Check it by hand" and no worked-out dates | it takes 12 months, as the shared Chat prototype does, and says so on the date]
recommended: it shows the contract with "Check it by hand" and no worked-out dates
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, and the recommended one, Apoorva Ankit on 2026-12-04 - pm:answers.md "the contract is shown with Check it by hand and no worked-out dates". Carried by dec.2026-12-04.a-renewal-with-no-period-is-checked-by-hand
```

```question
id: q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives
blocks: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
ask: In the shared Chat prototype a contract gives these dates: the last day to give notice; when a missed window has closed, plus the next notice deadline after it; the end or "Expired"; the last day of an extension option; and "Start renewal discussions" some days before the end. "Start talks" is not in the PRD's legend. Which dates does a contract give?
options: [those, with Start talks as a date of its own, as the shared Chat prototype does | the five the PRD's legend names, with no Start talks]
recommended: those, with Start talks as a date of its own, as the shared Chat prototype does
default_if_no_answer: those, with Start talks as a date of its own, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read
blocks: [chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite]
ask: In the shared Chat prototype a contract with no term or renewal clause, or no start date, is listed at the foot of the calendar with "No term or renewal clause found. Check it by hand." or "Couldn't read the start date or term. Check it by hand." The reply names them, and the contract's detail shows the note instead of dates. Is that what happens?
options: [as the shared Chat prototype does | the contract is left out, and the reply says how many were left out]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-the-follow-ups
blocks: [chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite]
ask: In the shared Chat prototype the calendar's reply offers: which contracts auto-renew, what is due in 90 days, draft a non-renewal notice for the first contract (or which windows were missed), email the deadlines to the owners, and add the dates to my calendar. Are those the follow-ups?
options: [as the shared Chat prototype does | two follow-ups only: filter, and export]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-what-it-opens-on
blocks: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
ask: In the shared Chat prototype the calendar opens on the first urgent contract picked, at that month, or else on this month. Back, next and Today move between months. The title line says how many contracts, from where, and "as of" the date. Is that what it opens on?
options: [as the shared Chat prototype does | it opens on this month with nothing picked]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-what-the-tiles-count
blocks: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
ask: In the shared Chat prototype the 30-day tile counts notice, option and talks dates still to come. The 90-day tile counts every date still to come that is not missed. Neither follows a filter. The 30-day tile is shown as a warning, and the missed tile turns red above 0. Is that what the tiles count?
options: [as the shared Chat prototype does | the tiles follow the filter, like the grid]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list
blocks: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
ask: In the shared Chat prototype the month grid starts on Monday, marks today and past days, shows up to two dates a day by the contract's short name and "+N more". Pointing at one shows the contract and what the date is. The list, "Upcoming dates", has Date, What, Contract, Owner and When ("passed", "today", "tomorrow", "in N days", marked soon at 30 days or less), with missed ones kept in. An empty view says "Nothing in this view." Is that the grid and the list?
options: [as the shared Chat prototype does | the grid shows every date a day holds, and the list leaves missed dates out]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-drafting-a-notice
blocks: [chat-thread.build-a-renewal-calendar.k.outside, chat-turn.build-a-calendar.k.outside-value]
ask: In the shared Chat prototype Draft non-renewal notice, or Draft extension notice for a contract with an option, drafts an email to the other side with the contract attached, saying by when it must reach them and to check the notices clause for the address. It refuses when the contract does not renew itself, has no option, or could not be read. A notice goes to a real person outside, so it waits for you. Who really sends an email is q.chat-thread-a-job-email-is-really-sent; this asks who the notice is addressed to. Who is it addressed to?
options: [To is left for the person to fill from the notices clause | the other side's contact, as the shared Chat prototype does | Clavia reads the contract's notices clause and pre-fills To from it, showing the clause it used beside the draft so the person can check it]
recommended: To is left for the person to fill from the notices clause
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the third option, which she gave herself and which was added to this question rather than bent into one of the two the book offered, Apoorva Ankit on 2026-12-04 - pm:answers.md "Clavia reads the contract's notices clause and pre-fills To from it, showing the clause it used beside the draft so the person can check it". Carried by dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause
```

```question
id: q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file
blocks: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
ask: In the shared Chat prototype Add to calendar on a contract's detail saves one file of that contract's dates ("key dates.ics"), and says "Calendar file saved". It writes nothing into anyone's calendar. Is that what it does?
options: [it saves a file the person opens in their own calendar, as the shared Chat prototype does | it adds the dates to the person's connected calendar]
recommended: it saves a file the person opens in their own calendar, as the shared Chat prototype does
default_if_no_answer: it saves a file the person opens in their own calendar, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-what-the-feed-carries
blocks: [chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners]
ask: In the shared Chat prototype the .ics feed puts a reminder 14 days before each notice, option and talks date. Excel and CSV have Date, Event, Contract, Type, Counterparty, Owner, Value, Detail and Clause. Each says it was saved. What does each export carry?
options: [as the shared Chat prototype does | no reminders, and the sheet has date, event and contract only]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means
blocks: [chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar]
ask: In the shared Chat prototype "next N days" counts days and a month counts 30; this month is 31 days, a quarter 92, a year 365, and "soon" 90. It can filter to auto-renewing contracts, ones that expire, notice deadlines, or an owner by first name. The reply lists up to eight dates and "And N more". With no match it says "Nothing falls in that window" and to say "show all". "Show all" says "Showing every date again." What do the words mean?
options: [as the shared Chat prototype does | a month and a quarter are counted to the end of the month or quarter]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-renewal-calendar-asking-about-one-contract
blocks: [chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar]
ask: In the shared Chat prototype a question about one contract picks it on the calendar and answers when it renews or ends, by when notice is due and how long is left, quoting the clause and naming its section. Asking about missed windows explains that the contract itself will not help and it would have to be negotiated. A general question gets an overview. Is that how it answers?
options: [as the shared Chat prototype does | it answers in words only and leaves the calendar as it is]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
