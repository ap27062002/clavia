---
id: chat-thread.plan-my-day
kind: action
thing: chat-thread
verb: domain
title: Lay out the day by what goes wrong if nobody touches it
feature: feat.chat-from-a-request.scope.the-day
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: draft
old_ids: []
---

# Lay out the day by what goes wrong if nobody touches it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-plan-my-day.md](../../answers/chat-thread-plan-my-day.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person asks what they should be doing today. Clavia reads their open requests, the channels and
chats for anything being asked of them, and what they sent that nobody answered, and lays the day out
in the order of what goes wrong if nobody touches it today. It asks nothing, writes nothing, and ends
by naming what it did not read.

**It is the one flow of this group that reads outside the app.** Open requests are this app's; the
channels, the chats and the mail the person sent are not. So the connector rules of Apoorva Ankit's
section 2 hold on every read it makes, and they are written once, as
chat-turn.gate-a-source: the live check before every read, one gate per provider per request,
connected but not shared, expired, and the Connected receipt shown once. This page names that page
and stops.

**What a request is, and which of them are open, is part-4-requests**
([legal-request](../../part-4-requests/legal-request/00-about.md)). Its statuses are written there
and not written again here.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`.

## 2. Rules

#### chat-thread.plan-my-day.r.reads-three-things · It reads the person's open requests, what is being asked of them, and what they sent that nobody answered
**When** a person asks what they should be doing today, **the system shall** read their open requests, the channels and chats for anything being asked of them, and what they sent that nobody answered, and **shall** ask nothing.

```rule
id: chat-thread.plan-my-day.r.reads-three-things
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.plan-my-day.x.the-day-is-laid-out]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "reads open requests, channels and chats for anything being asked of you like mentions, wherever the user is an admin, what you sent that nobody answered"
```

**The third of the three is the one nothing else in the product does.** An open request and a mention
are both somebody asking; a message the person sent that nobody answered is the person's own ask
going cold, and no list in the app holds it.

#### chat-thread.plan-my-day.r.ordered-by-what-goes-wrong-today · The day is ordered by what goes wrong if nobody touches it today, and never by date
**When** the day is laid out, **the system shall** order it by what goes wrong if nobody touches each thing today, and **shall not** order it by date; and **shall** say, for each thing near the top, what goes wrong.

```rule
id: chat-thread.plan-my-day.r.ordered-by-what-goes-wrong-today
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-plan-my-day-what-goes-wrong-is-worked-out-from]
examples: [chat-thread.plan-my-day.x.the-day-is-laid-out]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "orders them by what goes wrong if nobody touches it today, not by date"
```

**This is the whole of why the flow exists, and it is the hardest sentence in her section W.** A list
by date is a list anybody can build; a list by consequence needs the app to know what each thing is
and what happens if it waits, and two runs on the same day must put the same thing first or the order
is taste. What the order is worked out from is the question this rule names.

#### chat-thread.plan-my-day.r.names-what-it-did-not-read · The day ends by naming what it did not read
**When** the day is laid out, **the system shall** end it by naming what it did not read: anything said on a call, and any place it could not reach, so a day that looks complete is not read as one.

```rule
id: chat-thread.plan-my-day.r.names-what-it-did-not-read
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.plan-my-day.x.a-place-is-not-connected]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
```

**Her principle 16 names the plan as well as the status**, and for the day it costs more: a day built
from two of three places, with the third silently missing, moves the wrong thing to the top. The
status's own form of this rule is
chat-thread.say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read, and the summary's is
chat-thread.summarise-every-open-request.r.names-what-it-did-not-read.

#### chat-thread.plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named · A place it cannot reach is gated once per provider, and then named among what it did not read
**Where** the day would read a place behind a connector, **the system shall** gate that provider as chat-turn.gate-a-source says, **shall** lay the day out from the places it could read, and **shall** name each place it could not read among what it did not read.

```rule
id: chat-thread.plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named
ears: optional
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.plan-my-day.x.a-place-is-not-connected]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "before every read the agent checks the live connection for that provider"
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
```

#### chat-thread.plan-my-day.r.which-places-it-may-read · Which channels and chats it reads is the ones the person is an admin of, as well as their own
**When** the channels and chats are read, **the system shall** read them wherever the person is an admin as well as wherever they are a member, and **shall** read in each only what that person could already have read there.

```rule
id: chat-thread.plan-my-day.r.which-places-it-may-read
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.plan-my-day.x.it-reads-as-the-person]
proofs: []
sources:
  - pm:answers.md "admin of the channel"
  - pm:request-2026-12-02-chat-flows.md "reads open requests, channels and chats for anything being asked of you like mentions, wherever the user is an admin, what you sent that nobody answered"
```

**Two halves of this rule, and they come from two different places.** "Wherever the user is an admin"
could have meant that being an admin is what lets the app search at all, which would have put a
mention from a channel the person is not in into their day. Asked which she meant, Apoorva Ankit
answered on 2026-12-02 in three words, `pm:answers.md "admin of the channel"`, and that settles the
admin half and only that half: a channel the person administers is searched, alongside the ones they
are in. She did not say that the search stops at those, and nothing here reads her as having said it.

The second half of the sentence — that in each place only what that person could already have read
there is surfaced — is not hers. It comes from the rule the book already had,
chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read,
the standing answer for the actionables inbox over these same places, which still holds and which an
admin satisfies for a channel they administer. So a reader can tell which came from where: the admin
half is her answer, the could-already-read half is the existing rule.

#### chat-thread.plan-my-day.r.writes-nothing · Laying out the day writes nothing anywhere
**While** the day is being laid out, **the system shall** write nothing: no request changed, nothing tagged, nothing filed, nothing sent and nothing posted back into a channel or a chat it read.

```rule
id: chat-thread.plan-my-day.r.writes-nothing
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.plan-my-day.x.the-day-is-laid-out]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "They read the record, say what it holds and what it did not read, and write nothing without a press (W)."
  - pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something."
```

#### chat-thread.plan-my-day.r.as-a-dashboard-is-offered-and-never-done · As a dashboard is offered after the day, and is pressed
**When** the day is laid out, **the system shall** offer As a dashboard as a pill the person may press or ignore, and **shall** lay the day out as a dashboard page when that pill is pressed, and not before.

```rule
id: chat-thread.plan-my-day.r.as-a-dashboard-is-offered-and-never-done
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.plan-my-day.x.the-day-is-laid-out]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "The day as a page; pill As a dashboard"
  - pm:request-2026-12-02-chat-flows.md "Follow-on actions are suggestions, never something the agent does on its own."
```

## 3. Examples

```example
id: chat-thread.plan-my-day.x.the-day-is-laid-out
rules: [chat-thread.plan-my-day.r.reads-three-things, chat-thread.plan-my-day.r.ordered-by-what-goes-wrong-today, chat-thread.plan-my-day.r.writes-nothing, chat-thread.plan-my-day.r.as-a-dashboard-is-offered-and-never-done]
case: outside
states: []
given:
  - a lawyer has an open request due in three days whose counterparty is waiting on a signature today
  - another open request is due tomorrow and is waiting on somebody else
  - she is mentioned in a channel she is in, asking for an answer before a call this afternoon
  - a message she sent four days ago has had no reply
when: she asks what she should be doing today
then:
  - all four are in the day
  - the signature and the channel question are above the request due tomorrow, because that one is waiting on somebody else
  - each thing near the top says what goes wrong if nobody touches it
  - the message nobody answered is in the day as her own ask going cold
  - the pill As a dashboard sits under the answer, and no page is made
  - read back: nothing changed in either request, in the channel or in the mail; their activity and threads have no new line
proof: none
```

```example
id: chat-thread.plan-my-day.x.a-place-is-not-connected
rules: [chat-thread.plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named, chat-thread.plan-my-day.r.names-what-it-did-not-read]
case: outside
states: []
given:
  - the chat tool is connected and the mailbox is not
  - the person is mentioned twice in the chat tool and once in a mail they cannot see
when: she asks what she should be doing today
then:
  - one gate is raised for the mailbox provider, not one per message
  - the day holds the two mentions from the chat tool
  - the day ends by naming the mailbox as a place it did not read, and anything said on a call
  - read back: nothing was read from the mailbox, and nothing in it was marked as seen
proof: none
```

```example
id: chat-thread.plan-my-day.x.it-reads-as-the-person
rules: [chat-thread.plan-my-day.r.which-places-it-may-read]
case: who-may
states: []
given:
  - a lawyer is a member of one channel and an admin of a second, and is in neither a third
  - she is mentioned in all three
when: she asks what she should be doing today
then:
  - the mention in the channel she is in is in the day
  - the mention in the channel she administers is in the day
  - the mention in the channel she is in neither of is not, and nothing says it exists
  - read back: every line of the day can be traced to something she could have opened herself
proof: none
```

## 4. Ripple
None: the flow sets no link row of this book. It reads and writes nothing, and no stored thing of this
book holds the day's id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.plan-my-day~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.plan-my-day.k.same-time | same-time | chat-thread.plan-my-day.r.writes-nothing |
| chat-thread.plan-my-day.k.copy | copy | n/a: a run of the flow is not a record, and a conversation is never copied |
| chat-thread.plan-my-day.k.outside | outside | chat-thread.plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named |
| chat-thread.plan-my-day.k.who-may | who-may | chat-thread.plan-my-day.r.which-places-it-may-read |
| chat-thread.plan-my-day.k.time | time | q.chat-thread-plan-my-day-whose-today |
| chat-thread.plan-my-day.k.empty-input | empty-input | q.chat-thread-plan-my-day-nothing-needs-doing |
| chat-thread.plan-my-day.k.deleted-link | deleted-link | q.chat-thread-plan-my-day-a-thing-in-the-day-is-gone |
| chat-thread.plan-my-day.k.read-cap | read-cap | q.chat-thread-plan-my-day-how-much-it-reads |
| chat-thread.plan-my-day.k.server-check | server-check | q.chat-thread-from-a-request-the-server-checks-who-may-read |
| chat-thread.plan-my-day.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.plan-my-day.k.outside-value | outside-value | n/a: the flow sends no value out; it reads the outside places and writes nothing back into them (chat-thread.plan-my-day.r.writes-nothing) |
| chat-thread.plan-my-day.k.outside-must-not-hold | outside-must-not-hold | chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only |

**Two runs at once.** Each run lays out a day into the conversation it was asked in, so no second
run can overtake the first; the row names chat-thread.plan-my-day.r.writes-nothing because it is that
rule which leaves nothing shared for the two runs to fight over.

**Which day is today.** The ordering of the day is
chat-thread.plan-my-day.r.ordered-by-what-goes-wrong-today; which day counts as today, and in whose
zone, is open and waits on q.chat-thread-plan-my-day-whose-today, which the row names.

## 7. Screen text that must match
None: the words a person sees before Send are their own message, and the words of the answer are the
rules above. The pill's own words, As a dashboard, are
chat-thread.plan-my-day.r.as-a-dashboard-is-offered-and-never-done.

## 8. Open questions

```question
id: q.chat-thread-plan-my-day-what-goes-wrong-is-worked-out-from
blocks: [chat-thread.plan-my-day.r.ordered-by-what-goes-wrong-today]
ask: The day is ordered by what goes wrong if nobody touches it today, not by date. Two runs on the same day must put the same thing first, so the order has to be worked out from something the app holds. What is it worked out from?
options: [a named set of facts the app holds, in a fixed order of weight: a deadline that passes today, somebody else blocked on us, a signature or notice window closing, an overdue reply, then the due date as the tie-breaker, and the day says which of them put each thing where it is (recommended); the agent's own judgement each time, with its reason said for each thing]
recommended: a named set of facts the app holds, in a fixed order of weight: a deadline that passes today, somebody else blocked on us, a signature or notice window closing, an overdue reply, then the due date as the tie-breaker, and the day says which of them put each thing where it is
default_if_no_answer: a named set of facts the app holds, in a fixed order of weight: a deadline that passes today, somebody else blocked on us, a signature or notice window closing, an overdue reply, then the due date as the tie-breaker, and the day says which of them put each thing where it is
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-plan-my-day-wherever-the-user-is-an-admin
blocks: [chat-thread.plan-my-day.r.which-places-it-may-read, chat-thread.plan-my-day.k.who-may]
ask: Your section W says the day reads the channels and chats for anything being asked of the person, "wherever the user is an admin". That reads two ways: the places they administer are searched as well as the ones they are in, or being an admin is what lets the app search at all. The second would put a mention from a channel the person is not in into their day, which the book's actionables rule does not allow over the same places. Which did you mean?
options: [the places the person is in and the places they administer are both searched, and in each only what they could already have read there (recommended); only the places the person is in are searched, so administering a channel changes nothing; every place the app can reach is searched, and the day holds any mention of the person wherever it is]
recommended: the places the person is in and the places they administer are both searched, and in each only what they could already have read there
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the places the person is in and the places they administer are both searched, and in each only what they could already have read there — pm:answers.md "admin of the channel". Apoorva Ankit on 2026-12-02. Her three words settle the admin half of the recommended option: a channel the person administers is searched as well as the ones they are in. They do not say the search stops at those, and the other half of the option, that only what the person could already have read there is surfaced, comes from chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read and not from her. The rule's prose says which came from where
```

```question
id: q.chat-thread-plan-my-day-whose-today
blocks: [chat-thread.plan-my-day.k.time]
ask: Today decides what is in the day and what order it is in. A lawyer in one place, a counterparty in another and a workspace setting can disagree about when today ends. Whose day is it?
options: [the signed-in person's own zone, and the day says the date it was laid out for (recommended); the workspace's zone, set once in settings]
recommended: the signed-in person's own zone, and the day says the date it was laid out for
default_if_no_answer: the signed-in person's own zone, and the day says the date it was laid out for
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-plan-my-day-nothing-needs-doing
blocks: [chat-thread.plan-my-day.k.empty-input]
ask: Nothing is open, nothing is being asked of the person, and everything they sent has been answered. What does the day say?
options: [it says nothing needs touching today, and still names what it did not read, so an empty day is not read as an unread one (recommended); it lists what is open further out, so the answer is never empty]
recommended: it says nothing needs touching today, and still names what it did not read, so an empty day is not read as an unread one
default_if_no_answer: it says nothing needs touching today, and still names what it did not read, so an empty day is not read as an unread one
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-plan-my-day-a-thing-in-the-day-is-gone
blocks: [chat-thread.plan-my-day.k.deleted-link]
ask: A request in the day is deleted, or a message it names is deleted, or the person loses their access to the channel it came from, between the day being laid out and the person acting on it. A delete of a request is for good. What does the day row do?
options: [the row says its request or its message is gone, or is no longer theirs to read, shows nothing of its words, and offers nothing (recommended); the row stays as it was laid out until the day is asked for again]
recommended: the row says its request or its message is gone, or is no longer theirs to read, shows nothing of its words, and offers nothing
default_if_no_answer: the row says its request or its message is gone, or is no longer theirs to read, shows nothing of its words, and offers nothing
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-plan-my-day-how-much-it-reads
blocks: [chat-thread.plan-my-day.k.read-cap]
ask: The day reads open requests, every channel and chat the person may be asked in, and what they sent that nobody answered. A person with forty open requests and a hundred channels is ordinary. Does the reading stop at some number, and does the day say so?
options: [it reads every open request, and the channels and chats back to a stated window of days, and the day says the window it read (recommended); it reads the most recent N of each place and the day says a count past it reads N plus]
recommended: it reads every open request, and the channels and chats back to a stated window of days, and the day says the window it read
default_if_no_answer: it reads every open request, and the channels and chats back to a stated window of days, and the day says the window it read
door: two-way
level: edge
who: [product]
status: open
answer: none
```
