---
id: chat-turn.build-an-actionables-inbox
kind: action
thing: chat-turn
verb: domain
title: Build the actionables inbox a chat job asks for, beside the chat
feature: feat.chat-flows.scope.output-inbox
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.gather-my-actionables, chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: [chat-thread.gather-my-actionables.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from -> chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, chat-thread.gather-my-actionables.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask -> chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask, chat-thread.gather-my-actionables.r.post-reply-posts-once-in-the-thread-it-came-from -> chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from, chat-thread.gather-my-actionables.x.a-reply-is-posted-once -> chat-turn.build-an-actionables-inbox.x.a-reply-is-posted-once, chat-thread.gather-my-actionables.x.an-ask-is-answered-from-the-inbox -> chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox]
---

# Build the actionables inbox a chat job asks for, beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-build-an-actionables-inbox.md](../../answers/chat-turn-build-an-actionables-inbox.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia lays out the actionables inbox inside a chat reply, when the actionables job asks for one. It takes
the asks the job gathered, and opens them beside the chat: tiles, a chip for each source, and the asks
grouped by when they are due. Each ask has a quick action, Reply and a done tick. A follow-up in the chat
narrows it or replies to one ask, so chat-thread.ask starts it too.

**No other output is an inbox.** None of chat-turn.build-a-table,
chat-turn.build-a-deck, chat-turn.write-a-document or chat-turn.draft-an-email is an inbox: none groups
asks by when they are due, or has a done tick. What it is built as is the PM's question
q.chat-turn-calendar-and-inbox-are-built-as, asked once for the calendar and the inbox on
chat-turn.build-a-calendar.

What the whole job does stays on chat-thread.gather-my-actionables: which asks are gathered, from where,
and what the reply counts. A reply drafted from the inbox cites its clause too:
canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on asks it of every output.

## 2. Rules

#### chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat · The agent has a way to open an inbox beside the chat
**The system shall** give the Clavia agent a way to open the actionables inbox beside the chat, from the reply's card, built from the asks it hands over.

```rule
id: chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat
ears: ubiquitous
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.build-an-actionables-inbox.x.the-job-opens-its-inbox]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "R-10.3 Panel: KPI tiles, source filter chips with counts, groups by due (Overdue, Due today, This week, Later, FYI), each item with source badge, sender, channel, matter, quote, a quick action (Start review, Summarise, Check dates, Draft NDA), Reply and a done tick."
```

**Today the agent has no such way**, as for the calendar:
chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox. A card opens beside the chat
today only for a playbook or a request (chat-turn.c.card-opens-beside-the-chat). What a reload keeps of
the done ticks is q.canvas-what-a-reload-keeps.

#### chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from · The inbox is given each ask with where it came from, and shows only those
**When** an inbox is built, **the system shall** hand it each ask the job gathered, with its source, who sent it, the channel, the matter, the words they used and when it is due, and the inbox **shall** show only those asks.

```rule
id: chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from
ears: event
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as]
examples: [chat-turn.build-an-actionables-inbox.x.the-job-opens-its-inbox]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "each item with source badge, sender, channel, matter, quote"
  - pm:request-2026-11-18-chat-prd.md "groups by due (Overdue, Due today, This week, Later, FYI)"
  - pm:request-2026-11-18-chat-prd.md "Actionables can never show anyone a message that was not theirs"
```

**This is what keeps the inbox to what the person could read.** The job gathers only what that person
could already read in each place
(chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read).
Because the inbox holds only the asks it was handed, a message that was not hers cannot reach it.

#### chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from · The inbox groups asks by when they are due, and every one says where it came from and what it says
**The system shall** show, in the actionables inbox, tiles counting what is there, a chip per source with its count, and the asks grouped by when they fall due — overdue, today, this week, later, and the ones that are only for information; and **shall** give every ask its source, who sent it, where they sent it, what matter it is about, the words they used, one action that starts the work, a way to reply and a way to mark it done.

```rule
id: chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from
ears: ubiquitous
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-what-each-due-group-holds, q.chat-thread-gather-my-actionables-what-the-tiles-count, q.chat-thread-gather-my-actionables-what-a-quick-action-starts, q.chat-thread-gather-my-actionables-undoing-a-done-tick, q.chat-thread-gather-my-actionables-narrowing-it-in-words, q.chat-thread-gather-my-actionables-snooze]
examples: [chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-10.3 Panel: KPI tiles, source filter chips with counts, groups by due (Overdue, Due today, This week, Later, FYI), each item with source badge, sender, channel, matter, quote, a quick action (Start review, Summarise, Check dates, Draft NDA), Reply and a done tick."
```

#### chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask · A reply drafted from the inbox is grounded in the contract, and posting it marks the ask done
**When** a person replies to an ask from the inbox, **the system shall** draft the answer out of the contract it is about, naming the dates and the clause it rests on, **shall** let them copy it or post it where the ask came from, and **shall** mark the ask done once it is posted.

```rule
id: chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: [q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask]
examples: [chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "drafts an answer grounded in the contract (dates and clause), with Copy and Post reply. Posting marks the item done."
```

**Posting is not built for v1 and the rule says what that costs.** Her own non-goal keeps Slack and
email outside: the reply is copied and the person pastes it. So the ask is marked done by the
posting that the product cannot yet do, and until it can, marking done and actually answering are
two separate acts by the same person.

How a real post would work, and whether v1 has one, is open: it is
chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from and its one-way
question, q.chat-thread-gather-my-actionables-post-reply-as-the-person.

#### chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from · Post reply posts once, as the person, where the ask came from
**When** a person presses Post reply on an ask, **the system shall** post the drafted reply as it stands on the panel, once, in the thread or conversation the ask came from, under that person's own name and through their own account, and **shall** send nothing more on a second press.

```rule
id: chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from
ears: event
uses: []
cases: [outside, same-time]
states: []
status: removed
decision: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
questions: []
examples: [chat-turn.build-an-actionables-inbox.x.a-reply-is-posted-once]
proofs: []
sources:
  - pm:answers.md "it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it"
  - pm:request-2026-11-18-chat-prd.md "drafts an answer grounded in the contract (dates and clause), with Copy and Post reply. Posting marks the item done."
  - pm:request-2026-11-18-chat-prd.md "Sending email, posting to Slack or writing to Intake directly."
  - pm:request-2026-11-18-chat-prd.md "v1 needs real send, post and tag, or clear labels."
```

**Why this is its own rule, and open.** That the reply can be posted, and that posting marks the ask
done, is decided: chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask.
How it is posted is not. Posting to Slack or Gmail sends words to real people under the lawyer's
name, and the PRD both keeps posting out of v1 and says v1 needs a real post or a clear label. So
this one waits for the PM.

## 3. Examples

```example
id: chat-turn.build-an-actionables-inbox.x.the-job-opens-its-inbox
rules: [chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from]
case: who-may
states: []
given:
  - the job gathered eleven asks for a lawyer: some from Slack, some from Gmail, one from Intake
when: the reply comes back
then:
  - the reply has a card for the inbox, and the inbox opens beside the chat
  - it is handed the eleven asks, each with its source, sender, channel, matter, words and due date
  - it shows those eleven and no others
  - read back: the agent's setup holds a way to open an inbox, and opening the card again shows the same eleven asks
proof: none
```

```example
id: chat-turn.build-an-actionables-inbox.x.a-reply-is-posted-once
rules: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from]
case: outside
states: []
given:
  - an ask came from a Slack thread, and a reply grounded in its contract is drafted on the panel
when: the lawyer presses Post reply, and then presses it again
then:
  - the reply goes to that Slack thread once, under her own name, as it stood on the panel
  - the second press sends nothing more
  - read back: the Slack thread shows one reply from her, and the ask reads as done in the inbox
proof: none
```

```example
id: chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox
rules: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask]
case: outside
states: []
given:
  - the inbox holds asks gathered from the places the person is reachable, one of them a question about a contract
when: they open that ask and reply to it
then:
  - the ask sits in the group for when it is due, saying where it came from, who sent it, where, what matter, and the words they used
  - the draft answers out of that contract, naming the dates and the clause it rests on
  - copying it or posting it are both offered, and posting marks the ask done
  - read back: the ask reads as done afterwards, and the quote on it still matches the message it was gathered from
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The card that opens the inbox is the reply's own
(chat-turn.f.artifact); where the inbox and its card's id are kept waits on
q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The job that starts this has that row
(chat-thread.gather-my-actionables~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.build-an-actionables-inbox.k.same-time | same-time | chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from |
| chat-turn.build-an-actionables-inbox.k.copy | copy | n/a: an inbox is never copied; asking again gathers it again (q.chat-thread-gather-my-actionables-refreshing-the-inbox) |
| chat-turn.build-an-actionables-inbox.k.outside | outside | chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from |
| chat-turn.build-an-actionables-inbox.k.who-may | who-may | chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from |
| chat-turn.build-an-actionables-inbox.k.time | time | chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from |
| chat-turn.build-an-actionables-inbox.k.empty-input | empty-input | q.chat-thread-gather-my-actionables-nothing-waiting |
| chat-turn.build-an-actionables-inbox.k.deleted-link | deleted-link | q.chat-thread-gather-my-actionables-the-ask-is-gone |
| chat-turn.build-an-actionables-inbox.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.build-an-actionables-inbox.k.outside-value | outside-value | chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from |
| chat-turn.build-an-actionables-inbox.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words with dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app and q.chat-thread-what-a-job-sends-out-must-not-hold: everything leaves, the words of the messages included, as the shared Chat prototype does |

## 7. Screen text that must match
None: the inbox's words are its asks, which the rules above say. What its tiles, groups and chips say is
asked in the questions on chat-thread.gather-my-actionables.

## 8. Open questions
None of its own. What it is built as is q.chat-turn-calendar-and-inbox-are-built-as, on
chat-turn.build-a-calendar. Whether Post reply really posts is
q.chat-thread-gather-my-actionables-post-reply-as-the-person, and what may leave the app is
q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app, both on chat-thread.gather-my-actionables.
