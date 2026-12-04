---
id: chat-thread.say-where-a-request-stands
kind: action
thing: chat-thread
verb: domain
title: Say where a request stands, and what it did not read
feature: feat.chat-from-a-request.scope.status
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

# Say where a request stands, and what it did not read

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-say-where-a-request-stands.md](../../answers/chat-thread-say-where-a-request-stands.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person asks what the latest is on a request. Clavia reads the request and everything it touches,
sorts what the request's state is from what has merely been happening on it, and writes a short
summary for somebody senior. It asks nothing, and it writes nothing to the request. It ends by
naming what it did not read.

This is the first of the six flows of Apoorva Ankit's section W, which start from a piece of work
rather than from a document, and which share one spine:
`pm:request-2026-12-02-chat-flows.md "read the record, say what it holds, and never write to it without a press"`.

**What a request's fields and states are, and what their rules are, is part-4-requests.** The
request thing is [legal-request](../../part-4-requests/legal-request/00-about.md); its eight
statuses, its due date, its assignee, its activity thread and its waits are written there and are
not written again here. This page holds only what the chat does with them: what it reads, how it
sorts them, what it says it did not read, and that it changes nothing.

**Where it says where a value came from, that is chat-turn.cite-a-source**, which holds the chip and
its tooltip. The rule below says only which source said what, which is Apoorva Ankit's own addition
for this group.

**Nothing on this page is built.** Her PRD records the flow as the prototype ran it on sample data
on 2026-12-02 and says it is not the product book, so no rule here has status `today`. RQ-1047 is
sample data and is not a rule.

## 2. Rules

#### chat-thread.say-where-a-request-stands.r.reads-the-request-and-everything-it-touches · It reads the request and everything it touches, and asks nothing
**When** a person asks where a request stands, **the system shall** read that request and everything it touches — its documents, its mail, its channel thread — and **shall** ask no question, because the record is read first and only what the record cannot settle is ever asked.

```rule
id: chat-thread.say-where-a-request-stands.r.reads-the-request-and-everything-it-touches
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "reads the request and everything it touches, sorts state from activity"
  - pm:request-2026-12-02-chat-flows.md "Read the file before asking. The record is read first, out loud"
```

#### chat-thread.say-where-a-request-stands.r.sorts-state-from-activity · It sorts what the request's state is from what has merely been happening on it
**When** the reading is done, **the system shall** say what the state of the request is apart from the activity on it, so a request that has been busy and has not moved does not read as one that has moved, and **shall** say which source said what.

```rule
id: chat-thread.say-where-a-request-stands.r.sorts-state-from-activity
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "reads the request and everything it touches, sorts state from activity"
  - pm:request-2026-12-02-chat-flows.md "what the agent adds is reading all of them at once and saying which said what"
```

#### chat-thread.say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read · It ends by naming what it did not read, and that is a rule and not a courtesy
**When** one request's summary is written, **the system shall** close it by naming what it could not read of that request — anything said on a call, and anything in a system that is not connected — so the edge of the reading sits on the page and nobody reads the summary as the whole of what is known.

```rule
id: chat-thread.say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.say-where-a-request-stands.x.a-call-and-an-unconnected-system-are-named]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
  - pm:request-2026-12-02-chat-flows.md "ends with what this does not know (anything said on a call, anything in a system not connected)"
```

**This is the rule the whole group turns on.** A status that leaves out what it did not read is read
as complete, and the one thing a request's state is most likely to live in — what somebody said on a
call — is the thing no system holds. Her principle 16 makes saying so a rule of every status and
every plan, which is why it is written again, in its own words, on
chat-thread.plan-my-day.r.names-what-it-did-not-read and
chat-thread.summarise-every-open-request.r.names-what-it-did-not-read: each is a different reading
with a different edge, and a reader of one must not have to find the other.

#### chat-thread.say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named · A source it cannot reach is gated, and then named among what it did not read
**Where** the reading would reach a source behind a connector, **the system shall** gate that source as chat-turn.gate-a-source says, and **shall** name a source it still could not read among what it did not read.

```rule
id: chat-thread.say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named
ears: optional
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.say-where-a-request-stands.x.a-call-and-an-unconnected-system-are-named]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "before every read the agent checks the live connection for that provider"
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
```

What a gate says, when it shows, and that one connection holds for the whole workspace, is
chat-turn.gate-a-source and is not written again here.

#### chat-thread.say-where-a-request-stands.r.it-is-written-for-somebody-senior · The summary is written for somebody senior
**When** the summary is written, **the system shall** write it for somebody senior: what the state is, what is waiting on whom, and what would go wrong, rather than a list of everything that has happened.

```rule
id: chat-thread.say-where-a-request-stands.r.it-is-written-for-somebody-senior
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-say-where-a-request-stands-what-the-summary-holds]
examples: [chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A summary written for somebody senior; pill As a document"
```

#### chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request · Reading where a request stands writes nothing to it
**While** a person is only asking where a request stands, **the system shall** write nothing to the request: no field changed, no tag, no line on its activity thread, nothing filed and nothing sent.

```rule
id: chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.say-where-a-request-stands.x.nothing-is-written-by-the-reading]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "They read the record, say what it holds and what it did not read, and write nothing without a press (W)."
  - pm:request-2026-12-02-chat-flows.md "This includes saving a redline back to SharePoint or the repository, tagging a request, and updating a record."
```

The one flow of this group that does write is
[update-a-request-from-chat.md](update-a-request-from-chat.md), and it writes only after a press.

#### chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done · As a document is offered after the summary and never done on its own
**When** a request's summary is written, **the system shall** offer As a document as a pill the person may press or ignore, and **shall** write that one summary out as a document when that pill is pressed, and not before.

```rule
id: chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.say-where-a-request-stands.x.as-a-document-is-offered]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Offered As a document."
  - pm:request-2026-12-02-chat-flows.md "Turns the answer into a page."
  - pm:request-2026-12-02-chat-flows.md "Follow-on actions are suggestions, never something the agent does on its own."
```

Which pills are offered at all, and that none is offered for something the brain cannot carry out
here, is chat-turn.offer-follow-on-actions.

#### chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only · A page made from one of these readings carries state and short source names only
**When** a reading is turned into something that can leave the chat — a page, a dashboard or a note to send — **the system shall** carry into it the state, the dates, the people inside our business and each source's short name, and **shall not** carry an internal address, a file path, a channel name or the words of somebody else's message.

```rule
id: chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only
ears: event
uses: []
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-02.a-page-that-leaves-the-chat-carries-short-names-only
level: main
questions: []
examples: [chat-thread.say-where-a-request-stands.x.a-page-carries-short-names-only]
proofs: []
sources:
  - pm:answers.md "state and short source names only: the state, the dates, the people inside our business and each source's short name, never an internal address, a file path, a channel name or the words of somebody else's message"
```

**It sits beside her citations answer rather than against it, and the line between them is where the
thing is.** On 2026-12-02 she also freed a citation of the reader's permissions
(dec.2026-12-02.a-citation-is-free-of-the-readers-permissions): inside the chat a chip may name a
record and quote the words read from it, whoever is looking. Here she is answering about something
built to leave the chat, and there she is answering about what is shown inside it. So the two are one
position held in two places: a reader of the conversation gets the source and its words, and a page
that can be forwarded gets the short name and nothing that would locate the source or repeat anybody
else's wording. Neither answer narrows the other.

**What the rule covers.** All three pills that turn a reading into something forwardable — As a
document here, As a dashboard on chat-thread.plan-my-day, and the note on
chat-thread.summarise-every-open-request — and only what a page may hold. Who may read the reading in
the first place is chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read,
and sending the note is its own rule on its own page.

#### chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked · The request is read from the sentence, and asked for only when the sentence does not say
**If** the person's message names no request and no counterparty with one open request, **then the system shall** ask which request they mean before it reads anything, and **shall** never pick one for them.

```rule
id: chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: unknown
decision: none
questions: [q.chat-thread-say-where-a-request-stands-no-request-named]
examples: [chat-thread.say-where-a-request-stands.x.no-request-is-named, chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Counterparty and request named in the sentence; what the record filled; the person's habits; what a translation leaves alone"
```

Her section N settles this for the note, where a request that is not named is asked for; her
section W does not say it for the status, so it is a question here and not a rule.

#### chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read · It reads only what that person could already read
**When** the request and the things it touches are read, **the system shall** read them as the signed-in person, so the summary holds nothing that person could not have opened themselves.

```rule
id: chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [chat-thread.say-where-a-request-stands.x.it-reads-as-the-person]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"
```

Who may read which request, and what a requester sees of one, is part-4-requests:
legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request holds it for Slack,
Teams and mail, and chat-thread.r.the-screens-follow-the-persons-own-access holds it for every screen
of this app. Whether the chat's status answer is held to the same requester-view limit is
q.chat-thread-say-where-a-request-stands-the-requester-view-limit.

## 3. Examples

```example
id: chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked
rules: [chat-thread.say-where-a-request-stands.r.reads-the-request-and-everything-it-touches, chat-thread.say-where-a-request-stands.r.sorts-state-from-activity, chat-thread.say-where-a-request-stands.r.it-is-written-for-somebody-senior, chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked]
case: empty-input
states: []
given:
  - a request R1 is Waiting on the other side, has three documents, and had four comments yesterday
  - R1 is named in the person's message
when: a lawyer asks what the latest is on R1
then:
  - R1, its documents, its mail and its channel thread are read
  - the summary says the state is Waiting on the other side, and says the four comments are activity and not a move
  - each thing it says names the source it came from
  - no question card opens
  - read back: nothing on R1 changed; its activity thread has no new line from the reading
proof: none
```

```example
id: chat-thread.say-where-a-request-stands.x.a-call-and-an-unconnected-system-are-named
rules: [chat-thread.say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read, chat-thread.say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named]
case: outside
states: []
given:
  - R1's deal was last discussed on a call, which nothing in the app holds
  - R1's mail is in a mailbox whose connector is not connected
when: a lawyer asks what the latest is on R1
then:
  - the gate for that provider is raised once, with no reading done and nothing assumed
  - the summary ends by naming the call, and the mailbox it could not read
  - read back: nothing on R1 changed
proof: none
```

```example
id: chat-thread.say-where-a-request-stands.x.nothing-is-written-by-the-reading
rules: [chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request]
case: who-may
states: []
given:
  - a lawyer who is not R1's assignee, and is not a legal admin, may read R1
when: she asks what the latest is on R1
then:
  - the summary is written
  - no field of R1 is changed, and no activity line is written
  - read back: R1's activity thread, reopened, has no line for the reading
proof: none
```

```example
id: chat-thread.say-where-a-request-stands.x.as-a-document-is-offered
rules: [chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done]
case: outside
states: []
given:
  - the summary of R1 has been written
when: the lawyer reads it and presses nothing
then:
  - the pill As a document sits under the answer
  - no document is made
  - read back: nothing new is in History until the pill is pressed
proof: none
```

```example
id: chat-thread.say-where-a-request-stands.x.no-request-is-named
rules: [chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked]
case: empty-input
states: []
given:
  - a lawyer has four open requests and names none of them
when: she asks what the latest is
then:
  - a question card asks which request she means
  - nothing is read until she answers
proof: none
```

```example
id: chat-thread.say-where-a-request-stands.x.it-reads-as-the-person
rules: [chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read]
case: who-may
states: []
given:
  - R1 has a document in a folder the person may open and a mail thread they may not
when: the person asks what the latest is on R1
then:
  - the document is read
  - nothing from the mail thread is in the summary, and the thread is named among what it did not read
  - read back: every line of the summary can be traced to something that person could have opened
proof: none
```

```example
id: chat-thread.say-where-a-request-stands.x.a-page-carries-short-names-only
rules: [chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only]
case: outside-must-not-hold
states: []
given:
  - a summary read from a request whose sources were a mail thread in a named internal mailbox, a file on a drive path, and a message somebody wrote in a deal channel
when: the person presses As a document
then:
  - the page holds the request's state, its dates, the people inside our business by name, and each source under its own short name
  - the mailbox address, the drive path and the channel's name are nowhere on the page
  - no words of the message somebody else wrote are on the page
  - read back: the page as a file, opened outside the app, still holds none of the four
proof: none
```

## 4. Ripple
None: the flow sets no link row of this book. It reads a request and writes nothing, and no stored
thing of this book holds the summary's id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.say-where-a-request-stands~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.say-where-a-request-stands.k.same-time | same-time | chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request |
| chat-thread.say-where-a-request-stands.k.copy | copy | n/a: a run of the flow is not a record, and a conversation is never copied |
| chat-thread.say-where-a-request-stands.k.outside | outside | chat-thread.say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named |
| chat-thread.say-where-a-request-stands.k.who-may | who-may | chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read |
| chat-thread.say-where-a-request-stands.k.time | time | q.chat-thread-say-where-a-request-stands-how-fresh-the-reading-is |
| chat-thread.say-where-a-request-stands.k.empty-input | empty-input | chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked |
| chat-thread.say-where-a-request-stands.k.deleted-link | deleted-link | q.chat-thread-say-where-a-request-stands-the-request-is-gone |
| chat-thread.say-where-a-request-stands.k.read-cap | read-cap | q.chat-thread-say-where-a-request-stands-how-much-it-reads |
| chat-thread.say-where-a-request-stands.k.server-check | server-check | q.chat-thread-from-a-request-the-server-checks-who-may-read |
| chat-thread.say-where-a-request-stands.k.outside-value | outside-value | n/a: the flow sends nothing out; the summary is written in the thread, and As a document is made only when the pill is pressed (chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done) |
| chat-thread.say-where-a-request-stands.k.outside-must-not-hold | outside-must-not-hold | chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only |
| chat-thread.say-where-a-request-stands.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |

**Two readings at once.** Two people reading one request at the same moment each get their own
summary in their own conversation and neither touches the request; the row names
chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request, which is the rule that keeps
the request out of both runs.

## 7. Screen text that must match
None: the words a person sees before Send are their own message, and the words of the answer are the
rules above. The pill's own words, As a document, are
chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done.

## 8. Open questions

```question
id: q.chat-thread-say-where-a-request-stands-no-request-named
blocks: [chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked, chat-thread.say-where-a-request-stands.k.empty-input]
ask: Your section W says a status reads the request, and your flow 38 names RQ-1047 in the sentence. It does not say what happens when somebody asks what the latest is and names no request. Your section N does say it for a note: a request that is not named is asked for, with up to four requests offered. Does the status ask the same way?
options: [it asks which request, the same way the note does, offering up to four, each with its counterparty and type, and reads nothing until it is answered (recommended); it reads the request the person touched most recently and says which one it picked, with one tap to change it]
recommended: it asks which request, the same way the note does, offering up to four, each with its counterparty and type, and reads nothing until it is answered
default_if_no_answer: it asks which request, the same way the note does, offering up to four, each with its counterparty and type, and reads nothing until it is answered
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-say-where-a-request-stands-what-the-summary-holds
blocks: [chat-thread.say-where-a-request-stands.r.it-is-written-for-somebody-senior]
ask: You say the status is a summary written for somebody senior, and that it sorts state from activity. What must it hold, so that two runs of it can be compared and a proof row can read it? A senior reader needs the state, who it is waiting on, what is due and what would go wrong if nobody moved it.
options: [the state, who it is waiting on, the due date and what would go wrong if nobody moves it, then the documents and the last activity, then what it did not read (recommended); the state and what it did not read only, with everything else left to the reading]
recommended: the state, who it is waiting on, the due date and what would go wrong if nobody moves it, then the documents and the last activity, then what it did not read
default_if_no_answer: the state, who it is waiting on, the due date and what would go wrong if nobody moves it, then the documents and the last activity, then what it did not read
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-say-where-a-request-stands-the-requester-view-limit
blocks: [chat-thread.say-where-a-request-stands.k.who-may]
ask: In Slack, Teams and mail the book already holds that Clavia says about a request only what its requester view shows (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request), and points a person at Clavia for anything more. Your flow 38 is in the chat, where the asker is usually a lawyer. Is the chat's status answer held to the same requester-view limit, or to the person's own access to the request?
options: [to the person's own access: a lawyer or a legal admin who may open the request is told everything the request page would show them, and a requester gets what their requester view shows (recommended); to the requester view for everybody, so the chat and Slack say the same thing to the same person]
recommended: to the person's own access: a lawyer or a legal admin who may open the request is told everything the request page would show them, and a requester gets what their requester view shows
default_if_no_answer: to the person's own access: a lawyer or a legal admin who may open the request is told everything the request page would show them, and a requester gets what their requester view shows
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-say-where-a-request-stands-the-request-is-gone
blocks: [chat-thread.say-where-a-request-stands.k.deleted-link, chat-thread.summarise-every-open-request.k.deleted-link]
ask: A request named in a chat message is deleted, or the person may no longer read it, by the time the reading runs. A delete of a request is for good (dec.2026-10-28.delete-is-a-hard-delete). What does the thread say?
options: [it says that request is gone, or is no longer theirs to read, shows nothing of it, and offers nothing (recommended); it shows the last summary it wrote of that request, marked as out of date]
recommended: it says that request is gone, or is no longer theirs to read, shows nothing of it, and offers nothing
default_if_no_answer: it says that request is gone, or is no longer theirs to read, shows nothing of it, and offers nothing
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-say-where-a-request-stands-how-much-it-reads
blocks: [chat-thread.say-where-a-request-stands.k.read-cap]
ask: The status reads the request and everything it touches: its documents, its comments, its mail and its channel thread. A request with two hundred activity lines and forty documents is not unusual. Does the reading stop at some number, and does the summary say so?
options: [it reads every document and every line, however many, and the summary says what it covered (recommended); it reads the most recent N of each, says so in the summary, and offers to read further]
recommended: it reads every document and every line, however many, and the summary says what it covered
default_if_no_answer: it reads every document and every line, however many, and the summary says what it covered
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-say-where-a-request-stands-how-fresh-the-reading-is
blocks: [chat-thread.say-where-a-request-stands.k.time]
ask: The summary is written at a moment, and the request moves afterwards. Does the summary say when it was read, and does asking again read again?
options: [it says when it was read, and asking again reads again (recommended); it says only the state, and a reader is expected to ask again when they want it fresh]
recommended: it says when it was read, and asking again reads again
default_if_no_answer: it says when it was read, and asking again reads again
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-from-a-request-the-server-checks-who-may-read
blocks: [chat-thread.say-where-a-request-stands.k.server-check, chat-thread.plan-my-day.k.server-check, chat-thread.summarise-every-open-request.k.server-check, chat-thread.help-me-negotiate.k.server-check]
ask: The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked?
options: [every read the flow makes is made with the signed-in person's own identity and refused by the store or the connector itself, so a request number typed into the chat returns nothing the person could not open (recommended); the chat reads as the app and filters the result to what the person may see]
recommended: every read the flow makes is made with the signed-in person's own identity and refused by the store or the connector itself, so a request number typed into the chat returns nothing the person could not open
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.chat-thread-from-a-request-what-a-page-may-hold
blocks: [chat-thread.say-where-a-request-stands.k.outside-must-not-hold, chat-thread.plan-my-day.k.outside-must-not-hold, chat-thread.summarise-every-open-request.k.outside-must-not-hold]
ask: As a document, As a dashboard and An email to send it with each turn one of these readings into something that leaves the chat and can be forwarded. Your principle 15 wants every claim cited; a citation to an internal mailbox, a channel name or a file path is also a thing somebody outside may read. What may a page made from one of these readings hold?
options: [the state, the dates, the people inside our business and the short name of each source, but never an internal address, a file path, a channel name or the words of somebody else's message (recommended); everything the reading held, including each source's full address, because the page is internal until a person sends it]
recommended: the state, the dates, the people inside our business and the short name of each source, but never an internal address, a file path, a channel name or the words of somebody else's message
default_if_no_answer: wait
door: one-way
level: main
who: [product, legal]
status: answered
answer: the state, the dates, the people inside our business and the short name of each source, but never an internal address, a file path, a channel name or the words of somebody else's message — pm:answers.md "state and short source names only: the state, the dates, the people inside our business and each source's short name, never an internal address, a file path, a channel name or the words of somebody else's message". Apoorva Ankit on 2026-12-02, the recommended option in her own words, carried by dec.2026-12-02.a-page-that-leaves-the-chat-carries-short-names-only. It sits beside her citations answer of the same day rather than against it: a citation inside the chat is free of the reader's permissions, and a page made to leave the chat carries short names only
```
