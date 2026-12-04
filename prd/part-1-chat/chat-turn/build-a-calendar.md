---
id: chat-turn.build-a-calendar
kind: action
thing: chat-turn
verb: domain
title: Build the renewal calendar a chat job asks for, beside the chat
feature: feat.chat-flows.scope.output-calendar
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.build-a-renewal-calendar, chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: [chat-thread.build-a-renewal-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date -> chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date, chat-thread.build-a-renewal-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar -> chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, chat-thread.build-a-renewal-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners -> chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners, chat-thread.build-a-renewal-calendar.x.the-calendar-is-narrowed-from-the-chat -> chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat]
---

# Build the renewal calendar a chat job asks for, beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-build-a-calendar.md](../../answers/chat-turn-build-a-calendar.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat · The agent has a way to open a calendar beside the chat
**The system shall** give the Clavia agent a way to open a renewal calendar beside the chat, from the reply's card, built from the dates it hands over.

```rule
id: chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat
ears: ubiquitous
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.build-a-calendar.x.the-job-opens-its-calendar]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "R-9.3 Panel: four KPI tiles (deadlines in 30 days, dates in 90 days, auto-renewing contracts, notice windows missed), a month grid with a legend (notice deadline, option deadline, auto-renews, expires, notice missed), an event detail with owner, value, the quoted clause and actions (Open contract, Draft notice, Add to calendar), and an upcoming list."
```

**Today the agent has no such way, and this phase does not give it one.** Its saved setup has no tool for a
calendar: chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox. No platform artifact type
is a calendar either, so the surface would have had to be Legal Brain's own, and on 2026-12-04 Apoorva Ankit
took that work out of the phase (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase). A card
opens beside the chat today only for a playbook or a request (chat-turn.c.card-opens-beside-the-chat),
which is today's code against this target.

#### chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause · The calendar is given each date with its contract and its clause, and shows only those
**When** a calendar is built, **the system shall** hand it each date the job read, with its contract, what kind of date it is, the contract's owner and value, and the words of the clause the date was read out of, and the calendar **shall** show only those dates.

```rule
id: chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause
ears: event
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as]
examples: [chat-turn.build-a-calendar.x.the-job-opens-its-calendar]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.1 Read term, renewal, notice and option clauses across Vault (12 contracts) or an uploaded bundle (5)."
  - pm:request-2026-11-18-chat-prd.md "an event detail with owner, value, the quoted clause"
  - pm:request-2026-11-18-chat-prd.md "calendar covers only the Vault contracts they may open"
```

**This is what keeps the calendar to what the person may open.** A contract that is deleted, or that the
person may no longer open, after the calendar was built is q.chat-turn-build-a-calendar-a-contract-is-gone. The job reads only the contracts that
person may open (chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see).
The calendar shows what it is handed, so it can show no other contract.

#### chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date · The calendar shows what is urgent, a month at a time, and the clause behind any date
**The system shall** show, in the calendar, four tiles counting what falls due in thirty days, what falls in ninety, how many contracts renew themselves and how many notice windows have already been missed; a month grid whose marks are explained by a legend; an upcoming list; and, for any date, the contract's owner, its value, the words of the clause the date was read out of, and the ways on from there — opening the contract, drafting the notice, putting it in a calendar of one's own.

```rule
id: chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date
ears: ubiquitous
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives, q.chat-thread-build-a-renewal-calendar-what-it-opens-on, q.chat-thread-build-a-renewal-calendar-what-the-tiles-count, q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list, q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file]
examples: [chat-thread.build-a-renewal-calendar.x.a-calendar-is-built-over-the-repository, chat-turn.build-a-calendar.x.the-tiles-and-the-grid]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.3 Panel: four KPI tiles (deadlines in 30 days, dates in 90 days, auto-renewing contracts, notice windows missed), a month grid with a legend (notice deadline, option deadline, auto-renews, expires, notice missed), an event detail with owner, value, the quoted clause and actions (Open contract, Draft notice, Add to calendar), and an upcoming list."
```

**The quoted clause is the point of the whole surface.** A date on a grid is a claim; the clause
beside it is why anybody should act on it. It is the first cross-cutting requirement of her PRD
read onto the calendar: every claim cites the clause behind it.

#### chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar · Asking in the chat narrows the calendar, and the way back is on the panel
**When** a person narrows the calendar by asking in the chat, **the system shall** apply that to the grid itself rather than answering in words alone, and **shall** show on the panel the way back to everything.

```rule
id: chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means, q.chat-thread-build-a-renewal-calendar-asking-about-one-contract]
examples: [chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.4 Chat filters drive the panel"
```

#### chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners · A calendar leaves as a feed or a sheet, and its deadlines can be sent to the people who own the contracts
**The system shall** let a calendar leave as a calendar feed, as a spreadsheet or as plain columns, and **shall** let its deadlines be emailed to the people who own the contracts they belong to.

```rule
id: chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners
ears: ubiquitous
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-build-a-renewal-calendar-what-the-feed-carries]
examples: [chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.5 Export as .ics, Excel or CSV; email deadlines to contract owners."
```

Who sends the deadline email, and to whom, is open: it goes to real people, so it waits on the
one-way question q.chat-thread-build-a-renewal-calendar-email-to-owners.

#### chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table · A calendar's Excel or CSV is built as a table, one row for each date it shows
**When** a person exports the calendar as Excel or CSV, **the system shall** build the sheet with chat-turn.build-a-table, with one row for each date the calendar shows.

```rule
id: chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-build-a-calendar-who-makes-the-sheet, q.chat-thread-build-a-renewal-calendar-what-the-feed-carries]
examples: [chat-turn.build-a-calendar.x.the-sheet-holds-the-dates-shown]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.5 Export as .ics, Excel or CSV; email deadlines to contract owners."
```

**Why it waits.** The calendar could make its own sheet instead, and that is
q.chat-turn-build-a-calendar-who-makes-the-sheet. So chat-turn.build-a-table does not name this action in
its `started_by` yet. The .ics feed has no platform type either; what it carries is
q.chat-thread-build-a-renewal-calendar-what-the-feed-carries.

#### chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action · The deadlines to the owners are drafted as emails, and nothing goes until the person sends them
**When** a person asks to email the deadlines to the contract owners, **the system shall** draft them with chat-turn.draft-an-email, and **shall not** send any until the person presses Send.

```rule
id: chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action
ears: event
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: []
examples: [chat-turn.build-a-calendar.x.the-deadlines-are-drafted-for-the-owners]
proofs: []
sources:
  - pm:answers.md "the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there"
  - pm:answers.md "the person presses Send on the platform's draft, and it goes through a mailbox connected for them"
  - pm:request-2026-11-18-chat-prd.md "R-9.5 Export as .ics, Excel or CSV; email deadlines to contract owners."
```

**One email action for every job.** The deal review pack's email and these deadlines are both
chat-turn.draft-an-email, so the same rules about who sends it hold for both. The pack drafts one email;
the deadlines would be one draft for each owner, which is the recommended option of the question below. Who gets the deadlines is
the one-way question q.chat-thread-build-a-renewal-calendar-email-to-owners. Draft notice on a date is an
email too, and who it is addressed to is q.chat-thread-build-a-renewal-calendar-drafting-a-notice.

## 3. Examples

```example
id: chat-turn.build-a-calendar.x.the-job-opens-its-calendar
rules: [chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause]
case: who-may
states: []
given:
  - a lawyer may open four of the twelve contracts in the Repository
when: she asks for a renewal calendar over the Repository
then:
  - the reply has a card for the calendar, and the calendar opens beside the chat
  - it is handed the dates of her four contracts, each with its contract, its kind, the owner, the value and the clause words
  - it shows those dates and no others
  - read back: the agent's setup holds a way to open a calendar, and opening the card again shows the same dates
proof: none
```

```example
id: chat-turn.build-a-calendar.x.the-tiles-and-the-grid
rules: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
case: time
states: []
given:
  - a calendar over three contracts, one with a notice deadline in twelve days and one whose notice window closed last week
when: the calendar opens
then:
  - the four tiles count what falls due in thirty days, in ninety, how many renew themselves, and the one notice window missed
  - the month grid marks each date, and its legend says what each mark means
  - picking the date in twelve days shows the contract's owner, its value, the words of its clause, and Open contract, Draft notice and Add to calendar
  - the upcoming list holds the dates still to come
  - read back: the missed tile says 1, and the date in twelve days is in the thirty-day tile
proof: none
```

```example
id: chat-turn.build-a-calendar.x.the-deadlines-are-drafted-for-the-owners
rules: [chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action]
case: outside
states: []
given:
  - a calendar open, with deadlines on contracts that two different owners look after
when: the lawyer asks to email the deadlines to the owners
then:
  - the deadlines are drafted with the same email action the deal review pack uses
  - nothing is sent before she presses Send
  - read back: no owner has had an email until she sends one
proof: none
```

```example
id: chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat
rules: [chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners]
case: outside
states: []
given:
  - a renewal calendar open, covering the contracts the person may read
when: they ask which of them renew themselves, and then export what is left
then:
  - the grid itself narrows to those contracts, and the panel offers the way back to all of them
  - the export carries what the grid is showing, as a calendar feed or as columns
  - the deadlines can be emailed to the people who own those contracts
  - read back: going back to all of them restores the rest, and the export of the narrowed view holds only what was shown
proof: none
```

```example
id: chat-turn.build-a-calendar.x.the-sheet-holds-the-dates-shown
rules: [chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table]
case: outside
states: []
given:
  - a calendar narrowed to the three contracts that renew themselves, which show six dates
when: the lawyer exports it as Excel
then:
  - the sheet has six rows, one for each date shown, and no made-up row
  - read back: the CSV export of the same view has the same six rows
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The card that opens the calendar is the reply's own
(chat-turn.f.artifact); where the calendar and its card's id are kept waits on
q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The job that starts this has that row
(chat-thread.build-a-renewal-calendar~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.build-a-calendar.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.build-a-calendar.k.copy | copy | n/a: a calendar is never copied; a follow-up in the chat narrows the same one (chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar) |
| chat-turn.build-a-calendar.k.outside | outside | chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action |
| chat-turn.build-a-calendar.k.who-may | who-may | chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause |
| chat-turn.build-a-calendar.k.time | time | chat-turn.build-a-calendar.x.the-tiles-and-the-grid |
| chat-turn.build-a-calendar.k.empty-input | empty-input | q.chat-thread-build-a-renewal-calendar-no-dates |
| chat-turn.build-a-calendar.k.deleted-link | deleted-link | q.chat-turn-build-a-calendar-a-contract-is-gone |
| chat-turn.build-a-calendar.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.build-a-calendar.k.outside-value | outside-value | n/a: settled by dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause, which answered q.chat-thread-build-a-renewal-calendar-drafting-a-notice: To is pre-filled from the contract's own notices clause, with that clause shown beside the draft; with no clause found, or none Clavia can parse, To is blank and the draft says why |
| chat-turn.build-a-calendar.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: the calendar's words are its dates and clauses, which the rules above say. What its tiles, grid and
list say is asked in the questions on chat-thread.build-a-renewal-calendar.

## 8. Open questions

```question
id: q.chat-turn-calendar-and-inbox-are-built-as
blocks: [chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date, chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause, chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners, chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from, chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask]
ask: The renewal calendar (R-9.3) and the actionables inbox (R-10.3) are panels beside the chat. No platform artifact type is a calendar or an inbox: the types are HTML, Markdown, a sheet, PDF, Word, PowerPoint, an email, the document editor and a few others. The platform has an interactive HTML artifact the agent can build (Build_App), but it is switched off. Both panels need live actions: Open contract, Draft notice and Add to calendar on a date; Start review, Reply, Post reply and the done tick on an ask. A file the agent makes cannot run those. For v1, what are the calendar and the inbox built as?
options: [a page of Legal Brain's own beside the chat, which the agent fills with what the job read | an interactive HTML artifact the agent builds with Build_App, once it is switched on | a sheet artifact, view only, with no live actions | neither: the renewal calendar and the actionables inbox are out of scope for this phase]
recommended: a page of Legal Brain's own beside the chat, which the agent fills with what the job read
default_if_no_answer: a page of Legal Brain's own beside the chat, which the agent fills with what the job read
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the fourth option, which she gave herself and which was added to this question, Apoorva Ankit on 2026-12-04 - pm:answers.md "the renewal calendar and the actionables inbox are out of scope for this phase". Carried by dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
```

```question
id: q.chat-turn-build-a-calendar-who-makes-the-sheet
blocks: [chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table]
ask: R-9.5 exports the calendar as Excel or CSV. The agent's table tool (Create Excel) can build that sheet from the dates shown, as it builds the pack's issues table. Or the calendar can make its own file, which it can if it is a page of Legal Brain's own. Who makes the sheet?
options: [the agent's table tool, one row for each date shown, as for the pack's issues table | the calendar makes its own file, with no call to the agent]
recommended: the agent's table tool, one row for each date shown, as for the pack's issues table
default_if_no_answer: the agent's table tool, one row for each date shown, as for the pack's issues table
door: two-way
level: edge
who: the developers, Saumya Pandey
status: open
answer: none
```

```question
id: q.chat-turn-build-a-calendar-a-contract-is-gone
blocks: [chat-turn.build-a-calendar.k.deleted-link]
ask: A calendar is built, and then one of its contracts is deleted, or the person may no longer open it. What does the calendar show for that contract's dates?
options: [its dates say the contract is gone or no longer theirs to open, show none of its clause words, and Open contract and Draft notice are off | its dates stay as they were built until the calendar is built again]
recommended: its dates say the contract is gone or no longer theirs to open, show none of its clause words, and Open contract and Draft notice are off
default_if_no_answer: its dates say the contract is gone or no longer theirs to open, show none of its clause words, and Open contract and Draft notice are off
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
