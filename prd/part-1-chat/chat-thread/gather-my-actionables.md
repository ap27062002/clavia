---
id: chat-thread.gather-my-actionables
kind: action
thing: chat-thread
verb: domain
title: Gather the asks that mention me, wherever they came from
feature: feat.chat-flows.scope.job-my-actionables
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: removed
old_ids: [canvas.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from -> chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, canvas.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask -> chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask, chat-turn.r.an-inbox-reply-counts-merges-and-names-where-to-start -> chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start, chat-thread.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read -> chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read, canvas.x.an-ask-is-answered-from-the-inbox -> chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox, chat-thread.x.the-inbox-gathers-only-what-was-theirs -> chat-thread.gather-my-actionables.x.the-inbox-gathers-only-what-was-theirs]
---

# Gather the asks that mention me, wherever they came from

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-gather-my-actionables.md](../../answers/chat-thread-gather-my-actionables.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer asks what their actionables are. Clavia gathers the asks that mention them, from the places they can already read, and opens them in the actionables inbox, grouped by when they fall due. This is the job kind.chat-job.my-actionables. It takes no input: its pill stages nothing.

Every claim in a drafted reply names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on), and it is on its own action page.

Clavia lays out the inbox with chat-turn.build-an-actionables-inbox, which holds the inbox's own rules.
Its tiles, its source chips, its groups by due, Reply and Post reply are rules there. This page keeps only
what is about the job as a whole: which asks are gathered, from where, and what the reply counts.

## 2. Rules

#### chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start · The inbox's reply counts what is waiting, merges the same ask twice, and names where to start
**When** the asks are gathered, **the system shall** say how many are to do, how many are only for information, how many are overdue and how many fall today; **shall** merge asks that are the same thing arriving twice and say that one answer clears both; and **shall** name the few to start with.

```rule
id: chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-thread-gather-my-actionables-the-follow-ups, q.chat-thread-gather-my-actionables-refreshing-the-inbox, q.chat-thread-gather-my-actionables-an-ask-that-became-a-request]
examples: [chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-10.2 Reply: counts (to do, FYI, overdue, due today), duplicates merged"
```

#### chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read · The asks gathered are only the ones that person could already read, wherever they came from
**When** a person asks what is waiting for them, **the system shall** gather the asks that name them from the places they are reachable — the chat tool, their mail, the signing service, the front door and this app — and **shall** gather only what that person could already have read in each, so the inbox never shows anybody a message that was not theirs.

```rule
id: chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read
ears: event
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: []
examples: [chat-thread.gather-my-actionables.x.the-inbox-gathers-only-what-was-theirs]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-10.1 Gather asks that mention the user across Slack, Gmail, DocuSign, Intake and Clavia."
  - pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"
```

**This is the rule that keeps a convenience from becoming a leak.** Gathering asks across five
places is the most tempting place in the product to read widely and sort later; the PM settled on
2026-11-18 that the reads use the signed-in person's own permissions everywhere, so Clavia may
surface a message only where that person could have opened it themselves. What a team-wide inbox
would look like is not written, because she did not choose one.

#### chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection · Each outside place is read only through a connection to it, and a place with none is said
**When** the asks are gathered, **the system shall** read Slack, Gmail and DocuSign only through a connection to each, and Intake and Clavia inside the app; **when** a place has no connection, it **shall** gather from the others and say which place was not read.

```rule
id: chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection
ears: event
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-thread-gather-my-actionables-a-place-not-connected]
examples: [chat-thread.gather-my-actionables.x.a-place-is-not-connected]
proofs: []
sources:
  - pm:answers.md "Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on"
  - pm:request-2026-11-18-chat-prd.md "R-10.1 Gather asks that mention the user across Slack, Gmail, DocuSign, Intake and Clavia."
  - pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"
```

**Whose connection each one is, the book says in part only.** DocuSign is the organization's
connection (dec.2026-11-16.connector-levels). The PM kept only SharePoint, Outlook and DocuSign on
Connectors (q.settings-app-the-other-eight-connectors), so a Slack or Gmail connection reopens that
answer. Whose connection does the reading, and how a shared one is kept to one person, is the one-way
question q.chat-thread-gather-my-actionables-whose-connection-reads. Today the agent has no tool that reads any of the three:
chat-thread.conflict.the-agent-reads-none-of-the-outside-places.

**Intake part 2 listens to some of the same places, and this is not that.** feat.intake-channels has
the app watch Slack, Teams, Outlook and Gmail for asks to legal, and make them requests (see
feat.intake-channels.work.listening). This job reads, as the person, the asks that name them. What the
listening does is written once, there. When an ask in Slack has also become a request in Intake, both may
reach this job: q.chat-thread-gather-my-actionables-an-ask-that-became-a-request.

## 3. Examples

```example
id: chat-thread.gather-my-actionables.x.the-inbox-gathers-only-what-was-theirs
rules: [chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read]
case: who-may
states: []
given:
  - a lawyer is named in a message in a channel she is in, and in another in a channel she is not
  - a request in the front door is assigned to somebody else and names her nowhere
when: she asks what her actionables are
then:
  - the message from her own channel is gathered
  - the one from the channel she is not in is not, and nothing says it exists
  - the request that is not hers and does not name her is not gathered either
  - read back: every ask in the inbox can be traced to something she could have opened herself, in the place it came from
proof: none
```

```example
id: chat-thread.gather-my-actionables.x.a-place-is-not-connected
rules: [chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection]
case: outside
states: []
given:
  - a lawyer has asks waiting in Slack and in Gmail, and there is no Gmail connection
when: she asks what her actionables are
then:
  - nothing is read from Gmail
  - no ask in the inbox came from Gmail
  - read back: every ask in the inbox came from a place that has a connection
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.gather-my-actionables~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.gather-my-actionables.k.same-time | same-time | chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from |
| chat-thread.gather-my-actionables.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.gather-my-actionables.k.outside | outside | chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection |
| chat-thread.gather-my-actionables.k.who-may | who-may | chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read |
| chat-thread.gather-my-actionables.k.time | time | chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from |
| chat-thread.gather-my-actionables.k.empty-input | empty-input | n/a: the job takes no input. Its pill stages nothing, and the prompt names no file |
| chat-thread.gather-my-actionables.k.deleted-link | deleted-link | q.chat-thread-gather-my-actionables-the-ask-is-gone |
| chat-thread.gather-my-actionables.k.read-cap | read-cap | q.chat-thread-gather-my-actionables-how-many-asks |
| chat-thread.gather-my-actionables.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.gather-my-actionables.k.outside-value | outside-value | chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from |
| chat-thread.gather-my-actionables.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words with dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app and q.chat-thread-what-a-job-sends-out-must-not-hold: everything leaves, the words of the messages included, as the shared Chat prototype does |
| chat-thread.gather-my-actionables.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions
```question
id: q.chat-thread-gather-my-actionables-post-reply-as-the-person
blocks: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from, chat-turn.build-an-actionables-inbox.k.outside, chat-turn.build-an-actionables-inbox.k.outside-value]
ask: Post reply sends words to real people in Slack or Gmail, under the lawyer's name. The PRD keeps "posting to Slack" out of v1, and also says "v1 needs real send, post and tag, or clear labels". For v1, does Post reply really post, as the person, in the thread the ask came from?
options: [it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it (recommended); for v1 it copies the reply only, and the button says Copy reply, so nothing claims to post]
recommended: it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.post-reply-really-posts-once-as-the-person
```

```question
id: q.chat-thread-gather-my-actionables-the-ask-is-gone
blocks: [chat-thread.gather-my-actionables.k.deleted-link, chat-turn.build-an-actionables-inbox.k.deleted-link]
ask: An ask is in the inbox, and the message or the contract behind it is deleted, or the person may no longer read it, before they reply or press Post reply. What does the inbox do?
options: [the ask says its source is gone or no longer theirs to read, shows none of its words, and Post reply is off (recommended); the ask stays as it was gathered until the next time the inbox is built]
recommended: the ask says its source is gone or no longer theirs to read, shows none of its words, and Post reply is off
default_if_no_answer: the ask says its source is gone or no longer theirs to read, shows none of its words, and Post reply is off
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-how-many-asks
blocks: [chat-thread.gather-my-actionables.k.read-cap]
ask: The job reads the asks that mention the person across five places. Does it stop at some number, and what does the person see past it?
options: [it reads every open ask that mentions the person, however many, and the counts in the reply cover all of them (recommended); it reads up to a fixed number from each place, and a count past it reads "N+"]
recommended: it reads every open ask that mentions the person, however many, and the counts in the reply cover all of them
default_if_no_answer: it reads every open ask that mentions the person, however many, and the counts in the reply cover all of them
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-the-follow-ups
blocks: [chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start]
ask: In the shared Chat prototype the inbox's reply offers: reply to one ask, start one review, show only one source, what is due today, and email me a digest. Are those the follow-ups?
options: [as the shared Chat prototype does | filters only]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-what-each-due-group-holds
blocks: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from]
ask: In the shared Chat prototype "This week" means due within seven days, an ask with no due date goes in Later, each group heading shows its count, an empty group is hidden, and a Done group comes last. Due shows as "Overdue · was due", "Due today", "Due tomorrow" or the day. Is that how the groups work?
options: [as the shared Chat prototype does | This week means up to Sunday, and an ask with no date has a group of its own]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-what-the-tiles-count
blocks: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from]
ask: In the shared Chat prototype the tiles are Overdue, Due today, Due this week and "Tagged and waiting on you", counting open asks only. The last counts asks that tag the person. Overdue turns red above 0. Each source chip counts its open asks. Is that what the tiles count?
options: [as the shared Chat prototype does | the tiles count every ask, done ones too]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-refreshing-the-inbox
blocks: [chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start]
ask: In the shared Chat prototype the inbox says "updated" with the time it was gathered, and asking "what are my actionables" or "refresh" again gathers it again. Is that how it stays fresh?
options: [it is gathered when asked, and says when, as the shared Chat prototype does | it gathers again by itself every few minutes]
recommended: it is gathered when asked, and says when, as the shared Chat prototype does
default_if_no_answer: it is gathered when asked, and says when, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-what-a-quick-action-starts
blocks: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from]
ask: In the shared Chat prototype an ask's quick action depends on its kind: Start review stages the contract with the playbook and sends it, Summarise, Check dates and Draft NDA send the matching job, and Open in DocuSign says it opens once DocuSign is connected. Saying "start the next one" starts the most urgent. Is that what a quick action starts?
options: [it starts the matching job in the chat, as the shared Chat prototype does | it fills the composer and waits for the person to press Send]
recommended: it starts the matching job in the chat, as the shared Chat prototype does
default_if_no_answer: it starts the matching job in the chat, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-undoing-a-done-tick
blocks: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from]
ask: In the shared Chat prototype the tick marks an ask done and says "Marked done". A done ask shows "Done" with Undo, which opens it again. When every ask is done, only the Done group shows. Saying "mark … done" does the same. Is that how done works?
options: [as the shared Chat prototype does | a done ask leaves the inbox, with no Undo]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-narrowing-it-in-words
blocks: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from]
ask: In the shared Chat prototype the inbox can be narrowed in words: by source (emails means Gmail, comments means Clavia), by overdue, today or this week, by sender, or to where the person is tagged. The panel then says "showing" the filter with Show all. The reply lists what is left, or "Nothing open for" the filter. An empty view says "Nothing in this view." Is that how it narrows?
options: [as the shared Chat prototype does | only by the source chips on the panel]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask
blocks: [chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask]
ask: In the shared Chat prototype a reply to a Gmail ask opens as an email in the panel ("Re:" and the matter). A reply to a Slack, Clavia or Intake ask is a card with the words, Copy and Post reply. Asking to reply to all of them drafts the Slack, Clavia and Intake ones and leaves Gmail to ask for one by one. No match says "Which one? Name the person or the matter". Is that how replies are drafted?
options: [as the shared Chat prototype does | every reply is the same card, whatever the source]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-snooze
blocks: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from]
ask: In the shared Chat prototype an ask can be snoozed in words, to Monday, tomorrow or seven days on, and the reply says "Snoozed until" the day. Snoozing writes over the ask's due date. The PRD does not name snooze. Is it offered?
options: [yes, as the shared Chat prototype does | no, not in v1]
recommended: yes, as the shared Chat prototype does
default_if_no_answer: yes, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app
blocks: [chat-thread.gather-my-actionables.k.outside-must-not-hold, chat-turn.build-an-actionables-inbox.k.outside-must-not-hold]
ask: In the shared Chat prototype the inbox exports as CSV, whose Message column holds each sender's own words, or as a Markdown checklist, and "email me a digest" drafts an email to the person. The checklist and the digest hold Clavia's one-line ask, its source, the sender and the due date, not the message. All three take what other people asked out of the app. That is privacy, so it waits for you, and it is main. What may leave?
options: [the asks, who sent them and when they are due, but not the words of the messages | everything, the words included, as the shared Chat prototype does]
recommended: the asks, who sent them and when they are due, but not the words of the messages
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, against the recommendation, Apoorva Ankit on 2026-12-04 - pm:answers.md "everything, the words included, as the shared Chat prototype does". Carried by dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words
```

```question
id: q.chat-thread-gather-my-actionables-a-place-not-connected
blocks: [chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection]
ask: The job reads Slack, Gmail and DocuSign through a connection to each. The book makes DocuSign the organization's connection. You kept only SharePoint, Outlook and DocuSign on Connectors, so a Slack or Gmail connection means reopening that answer. When one of the three has no connection, what does the person see?
options: [the inbox gathers from the places that are connected, and the reply and that place's chip say it is not connected | the job does not run until all three are connected, and the reply says which are missing]
recommended: the inbox gathers from the places that are connected, and the reply and that place's chip say it is not connected
default_if_no_answer: the inbox gathers from the places that are connected, and the reply and that place's chip say it is not connected
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-nothing-waiting
blocks: [chat-turn.build-an-actionables-inbox.k.empty-input]
ask: The job gathers no ask at all: nothing names the person in any place it reads. What does the person see?
options: [the reply says nothing is waiting for them, and the inbox opens with its tiles at 0 | no inbox opens, and the reply says why]
recommended: the reply says nothing is waiting for them, and the inbox opens with its tiles at 0
default_if_no_answer: the reply says nothing is waiting for them, and the inbox opens with its tiles at 0
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-an-ask-that-became-a-request
blocks: [chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start]
ask: Intake part 2 turns an ask in Slack or Gmail into a request in Intake. When one ask makes two requests there, you said legal joins or cancels one by hand (q.intake-channels-the-same-ask-twice). This job reads both Slack or Gmail and Intake, so the same ask can reach it twice: as the message and as the request made from it. The reply merges "duplicates". Is a message and the request made from it one ask?
options: [yes: they are one ask, counted once, and it opens the request | no: they are two asks, one in each place]
recommended: yes: they are one ask, counted once, and it opens the request
default_if_no_answer: yes: they are one ask, counted once, and it opens the request
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-gather-my-actionables-whose-connection-reads
blocks: [chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection]
ask: The job may show only what the person could read in each place. DocuSign is the organization's connection, and Intake part 2 reads Slack across every channel the business talks in. A shared connection reads more than one person may see. Whose connection reads each place, and how is a shared one kept to what this person may read? That is privacy, so it waits for you, and it is main.
options: [Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on | every place is read through the organization's connection, and the app keeps only what names the person]
recommended: Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection
```
