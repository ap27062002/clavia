---
id: chat-thread.summarise-every-open-request
kind: action
thing: chat-thread
verb: domain
title: Summarise every open request, grouped by what somebody senior would act on
feature: feat.chat-from-a-request.scope.open-requests-summary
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

# Summarise every open request, grouped by what somebody senior would act on

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-summarise-every-open-request.md](../../answers/chat-thread-summarise-every-open-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person asks for a summary of all their open requests. Clavia reads every one of them and writes one
page, grouped by what somebody senior would act on, in four states, written to be read by somebody
who will not open any of them. It asks nothing and writes nothing to any request.

**What a request is and which of its statuses are open is part-4-requests**
([legal-request](../../part-4-requests/legal-request/00-about.md)). Its store declares eight
statuses; the four states Apoorva Ankit's summary groups by are not those eight, and which four they
are is a question below.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`.

## 2. Rules

#### chat-thread.summarise-every-open-request.r.reads-every-open-request · It reads every open request and asks nothing
**When** a person asks for a summary of their open requests, **the system shall** read every open request that is theirs and **shall** ask nothing.

```rule
id: chat-thread.summarise-every-open-request.r.reads-every-open-request
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-summarise-every-open-request-whose-requests]
examples: [chat-thread.summarise-every-open-request.x.the-summary-is-written]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Reads every open request and groups them by what somebody senior would act on."
  - pm:request-2026-12-02-chat-flows.md "Make a summary doc of all my open requests"
```

#### chat-thread.summarise-every-open-request.r.grouped-by-what-somebody-senior-would-act-on · The requests are grouped by what somebody senior would act on
**When** the summary is written, **the system shall** group the requests by what somebody senior would act on, rather than by counterparty, by date or by who holds each one.

```rule
id: chat-thread.summarise-every-open-request.r.grouped-by-what-somebody-senior-would-act-on
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.summarise-every-open-request.x.the-summary-is-written]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Summary of every open request: grouped by what somebody senior would act on, four states, and an offered note that sends it."
  - pm:request-2026-12-02-chat-flows.md "Reads every open request and groups them by what somebody senior would act on."
```

#### chat-thread.summarise-every-open-request.r.four-states · The requests are shown in four states
**When** the requests are grouped, **the system shall** put each one in one of four states, and **shall** use the same four every time, so two summaries a week apart can be read against each other.

```rule
id: chat-thread.summarise-every-open-request.r.four-states
ears: event
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-summarise-every-open-request-which-four-states]
examples: [chat-thread.summarise-every-open-request.x.the-summary-is-written]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "four states, written to be read by somebody who will not open any of them"
```

**Four is her number and the four are not named.** The request store holds eight statuses, and a
summary that invented four groupings of its own would be a second vocabulary for the same records.
Which four, and how the eight map onto them, is the question this rule names.

#### chat-thread.summarise-every-open-request.r.written-for-somebody-who-will-not-open-any-of-them · It is written to be read by somebody who will not open any of the requests
**When** the summary is written, **the system shall** write it so that it stands on its own: each request says what it is, where it stands and what is wanted, with no reader expected to open it.

```rule
id: chat-thread.summarise-every-open-request.r.written-for-somebody-who-will-not-open-any-of-them
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.summarise-every-open-request.x.the-summary-is-written]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "four states, written to be read by somebody who will not open any of them"
```

#### chat-thread.summarise-every-open-request.r.names-what-it-did-not-read · The summary ends by naming what it did not read
**When** the summary across every open request is written, **the system shall** end it by naming what went unread — anything said on a call, and anything in a system that is not connected — and **shall** name each request it could not read in full.

```rule
id: chat-thread.summarise-every-open-request.r.names-what-it-did-not-read
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.summarise-every-open-request.x.a-request-it-could-not-read-in-full]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
  - pm:request-2026-12-02-chat-flows.md "They read the record, say what it holds and what it did not read, and write nothing without a press (W)."
```

**It matters more here than on one status**, because this page is the one a senior reader is most
likely to act on without opening anything. A summary of thirty requests that read nine of them
through a connector that was not connected, and said nothing about it, is read as a summary of
thirty. The same rule in its own words is
chat-thread.say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read for one request and
chat-thread.plan-my-day.r.names-what-it-did-not-read for the day.

#### chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request · The summary writes nothing to any request
**While** the summary is being written, **the system shall** write nothing to any request it read: no field changed, nothing tagged, nothing filed and no line on any activity thread.

```rule
id: chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.summarise-every-open-request.x.the-summary-is-written]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "They read the record, say what it holds and what it did not read, and write nothing without a press (W)."
  - pm:request-2026-12-02-chat-flows.md "This includes saving a redline back to SharePoint or the repository, tagging a request, and updating a record."
```

#### chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent · A note is offered after the summary, drafted with nobody on it, and the person sends it themselves
**When** the summary is written, **the system shall** offer An email to send it with as a pill the person may press or ignore; **and if** it is pressed, the note it writes **shall** have no recipient and none of our playbook in it, **shall not** be sent, and **shall** be left for the person to send from their own mail.

```rule
id: chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.the-summary-note-is-drafted-and-never-sent
questions: []
examples: [chat-thread.summarise-every-open-request.x.the-note-is-offered-and-not-sent]
proofs: []
sources:
  - pm:answers.md "that is to explain the flow just that the user can ask this to request"
  - pm:request-2026-12-02-chat-flows.md "Never send a note. Never put a recipient on one."
  - pm:request-2026-12-02-chat-flows.md "It has no recipient and none of our playbook in it."
  - pm:request-2026-12-02-chat-flows.md "Summary of every open request: grouped by what somebody senior would act on, four states, and an offered note that sends it."
```

**Her PRD read two ways on this one pill, and she settled which reading was hers.** Her section W
described the summary as ending in "an offered note that sends it", while her section 6, the
never-list, says never send a note and never put a recipient on one, and her section 3 says the
covering note has no recipient; the sentence in section W was therefore ambiguous, and the book
carried this rule as a `conflict` until somebody said which half was the instruction. Asked on
2026-12-02, Apoorva Ankit answered that the section W phrase was there to explain the flow — that a
person may ask for the note — and not to ask the product to send one, which leaves her never-list
exactly as it was. The §W wording is kept above, in the sources and in this paragraph, because a
later reader who meets that sentence on its own should be able to find out that it was read two ways
and who decided between them. The decision is
dec.2026-12-02.the-summary-note-is-drafted-and-never-sent.

## 3. Examples

```example
id: chat-thread.summarise-every-open-request.x.the-summary-is-written
rules: [chat-thread.summarise-every-open-request.r.reads-every-open-request, chat-thread.summarise-every-open-request.r.grouped-by-what-somebody-senior-would-act-on, chat-thread.summarise-every-open-request.r.four-states, chat-thread.summarise-every-open-request.r.written-for-somebody-who-will-not-open-any-of-them, chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request]
case: outside
states: []
given:
  - a lawyer has nine open requests, of which two are waiting on somebody else, one is out for signature and one is overdue
when: she asks for a summary of all her open requests
then:
  - all nine are in the page, each in one of four states
  - the groups are what a senior reader would act on, not a list by counterparty or by date
  - each request says what it is, where it stands and what is wanted, with nothing to open
  - read back: no request changed, and no activity thread has a new line
proof: none
```

```example
id: chat-thread.summarise-every-open-request.x.a-request-it-could-not-read-in-full
rules: [chat-thread.summarise-every-open-request.r.names-what-it-did-not-read]
case: outside
states: []
given:
  - two of the nine requests have their mail in a mailbox whose connector is not connected
  - one of the nine was last moved on a call, which nothing in the app holds
when: she asks for a summary of all her open requests
then:
  - all nine are in the page
  - the two whose mail could not be read say so on their own rows
  - the page ends by naming the mailbox it did not read, and that anything said on a call is not held anywhere
  - read back: nothing was read from the mailbox, and no request changed
proof: none
```

```example
id: chat-thread.summarise-every-open-request.x.the-note-is-offered-and-not-sent
rules: [chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent]
case: outside
states: []
given:
  - the summary of the nine requests has been written
when: she presses An email to send it with
then:
  - a note is drafted carrying the summary
  - it has no recipient on it
  - nothing of our playbook is in it
  - nothing is sent
  - read back: the drafted note sits beside the conversation, and no mail has left the app
proof: none
```

## 4. Ripple
None: the flow sets no link row of this book. It reads requests and writes nothing, and no stored
thing of this book holds the summary's id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.summarise-every-open-request~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.summarise-every-open-request.k.same-time | same-time | chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request |
| chat-thread.summarise-every-open-request.k.copy | copy | n/a: a run of the flow is not a record, and a conversation is never copied |
| chat-thread.summarise-every-open-request.k.outside | outside | chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent |
| chat-thread.summarise-every-open-request.k.who-may | who-may | q.chat-thread-summarise-every-open-request-whose-requests |
| chat-thread.summarise-every-open-request.k.time | time | q.chat-thread-summarise-every-open-request-which-four-states |
| chat-thread.summarise-every-open-request.k.empty-input | empty-input | q.chat-thread-summarise-every-open-request-nothing-is-open |
| chat-thread.summarise-every-open-request.k.deleted-link | deleted-link | q.chat-thread-say-where-a-request-stands-the-request-is-gone |
| chat-thread.summarise-every-open-request.k.read-cap | read-cap | q.chat-thread-summarise-every-open-request-how-many-requests |
| chat-thread.summarise-every-open-request.k.server-check | server-check | q.chat-thread-from-a-request-the-server-checks-who-may-read |
| chat-thread.summarise-every-open-request.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.summarise-every-open-request.k.outside-value | outside-value | chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent |
| chat-thread.summarise-every-open-request.k.outside-must-not-hold | outside-must-not-hold | q.chat-thread-from-a-request-what-a-page-may-hold |
| chat-thread.summarise-every-open-request.k.who-receives | who-receives | chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent |

**The who-receives row is here because the pill drafts something that could be sent.** No check asks
it, and the answer is that nothing is sent and the note carries no recipient, so nobody receives
anything until a person puts an address on it themselves. That is now settled rather than assumed:
dec.2026-12-02.the-summary-note-is-drafted-and-never-sent says the note is drafted and never sent,
so this row needs no door of its own.

**Two runs at once.** Each run writes its own page into its own conversation and leaves every
request alone; the row names chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request
as the rule behind that.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.summarise-every-open-request.t.the-note-pill | the follow-on pill of chat-turn.offer-follow-on-actions; its control id is cf-front's to add on screens/part-1-chat.md | An email to send it with | the pill drafts a covering note carrying the summary, with no recipient on it and none of our playbook in it, and sends nothing; the words still read as though pressing it would send the summary, which is why the row does not match, and dec.2026-12-02.the-summary-note-is-drafted-and-never-sent settled that nothing is sent | chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent | no |

## 8. Open questions

```question
id: q.chat-thread-summarise-every-open-request-does-the-note-send
blocks: [chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent, chat-thread.summarise-every-open-request.t.the-note-pill, chat-thread.summarise-every-open-request.k.who-receives]
ask: Your section W describes the summary as ending in "an offered note that sends it". Your section 6 says never send a note and never put a recipient on one, and your section 3 says the covering note has no recipient and none of our playbook in it. Those cannot both hold. Does the pill on this summary send?
options: [it never sends: the pill drafts a note with no recipient, and a person sends it themselves from their own mail, as the never-list says (recommended); it sends, once, to recipients the person names and confirms on a card before anything leaves, which makes who receives it a decision a person takes every time]
recommended: it never sends: the pill drafts a note with no recipient, and a person sends it themselves from their own mail, as the never-list says
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Apoorva Ankit on 2026-12-02 - pm:answers.md "that is to explain the flow just that the user can ask this to request". Her section W phrase described the flow, not a send, so the note does not send and her never-list stands. Carried by dec.2026-12-02.the-summary-note-is-drafted-and-never-sent
```

```question
id: q.chat-thread-summarise-every-open-request-which-four-states
blocks: [chat-thread.summarise-every-open-request.r.four-states, chat-thread.summarise-every-open-request.k.time]
ask: You say the summary shows four states. The request store holds eight statuses (Draft, New, Drafting, Negotiation, Waiting, Out for signature, Signed, Cancelled), and the summary groups by what somebody senior would act on. Which four, and how do the eight fall into them?
options: [four groupings of the eight by what a senior reader would do about them: waiting on us, waiting on somebody else, out for signature, and nothing needed yet, with the open statuses mapped onto them and Signed and Cancelled left out as not open (recommended); the four most common of the eight statuses themselves, named as the store names them, with the rest grouped as other]
recommended: four groupings of the eight by what a senior reader would do about them: waiting on us, waiting on somebody else, out for signature, and nothing needed yet, with the open statuses mapped onto them and Signed and Cancelled left out as not open
default_if_no_answer: four groupings of the eight by what a senior reader would do about them: waiting on us, waiting on somebody else, out for signature, and nothing needed yet, with the open statuses mapped onto them and Signed and Cancelled left out as not open
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-summarise-every-open-request-whose-requests
blocks: [chat-thread.summarise-every-open-request.r.reads-every-open-request, chat-thread.summarise-every-open-request.k.who-may]
ask: Your flow 42 row says it reads every open request, and the prompt in it says "all my open requests". For a lawyer those are the ones assigned to them; for a legal admin or a head of legal, the whole of legal's work is theirs to see, and a summary for somebody senior is most useful over all of it. Whose open requests does it read?
options: [the person's own: the ones assigned to them, plus any they submitted, and the page says whose they are (recommended); every open request the person may read, so a legal admin gets the whole of legal and a lawyer gets their own; every open request in the business, whatever the person may read]
recommended: the person's own: the ones assigned to them, plus any they submitted, and the page says whose they are
default_if_no_answer: the person's own: the ones assigned to them, plus any they submitted, and the page says whose they are
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-summarise-every-open-request-how-many-requests
blocks: [chat-thread.summarise-every-open-request.k.read-cap]
ask: The summary reads every open request. In Slack a list of a person's requests already stops at ten and says how many there are (legal-request.answer-update-ask.r.the-list-is-sorted-and-capped). A legal admin with four hundred open requests would get a page nobody reads. Does this summary stop at a number?
options: [it reads every open request it is meant to read, however many, and the page groups them so the length is the reader's to skim (recommended); it reads every one but shows the first N in each group with a count of the rest, as the Slack list does]
recommended: it reads every open request it is meant to read, however many, and the page groups them so the length is the reader's to skim
default_if_no_answer: it reads every open request it is meant to read, however many, and the page groups them so the length is the reader's to skim
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-summarise-every-open-request-nothing-is-open
blocks: [chat-thread.summarise-every-open-request.k.empty-input]
ask: Nothing is open: everything the person had is signed or cancelled. What does the summary say?
options: [it says nothing is open, names the period it covered, and still names what it did not read (recommended); it shows what closed most recently, so the page is never empty]
recommended: it says nothing is open, names the period it covered, and still names what it did not read
default_if_no_answer: it says nothing is open, names the period it covered, and still names what it did not read
door: two-way
level: edge
who: [product]
status: open
answer: none
```
