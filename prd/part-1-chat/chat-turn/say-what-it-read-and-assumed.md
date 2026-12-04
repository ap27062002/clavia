---
id: chat-turn.say-what-it-read-and-assumed
kind: action
thing: chat-turn
verb: domain
title: Say what it read and what it assumed, in one sentence, before any question
feature: feat.chat-how-it-asks.scope.what-it-read-and-assumed
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Say what it read and what it assumed, in one sentence, before any question

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-say-what-it-read-and-assumed.md](../../answers/chat-turn-say-what-it-read-and-assumed.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Before Clavia asks anything, it restates the job in one sentence in the thread: what it read, what
it took that to mean, and what it is about to do. A wrong pairing — the wrong document, the wrong
counterparty, the wrong playbook — is caught there, before a single question has been answered and
before anything has been drafted.

The same sentence is how an answer that could be looked up is given rather than asked. That is
kind.asking-mode.said-not-asked ([kinds-asking-mode.md](../kinds-asking-mode.md)): the record or
the sentence already answers it, so it is stated with where it came from, made correctable, and
never asked again.

**Nothing of this is built**, and the counterparties and documents in her PRD are sample data. What
each flow says in its sentence is the flow's own; this page is the sentence.

## 2. Rules

#### chat-turn.say-what-it-read-and-assumed.r.one-sentence-before-any-question · One sentence in the thread, before any question, restating the job
**When** a turn has read what it was given, **the system shall** say in one sentence in the thread what it read and what it took the job to be, before it asks anything.

```rule
id: chat-turn.say-what-it-read-and-assumed.r.one-sentence-before-any-question
ears: event
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card]
sources:
  - pm:request-2026-12-02-chat-flows.md "One sentence in the thread, before any question: the job, restated. A wrong pairing is caught here, for free."
```

#### chat-turn.say-what-it-read-and-assumed.r.the-record-is-read-before-anything-is-asked · The record is read before anything is asked, and only what it could not settle is asked
**When** a turn starts, **the system shall** read what it was given first and say so, and **shall** ask only the questions that reading could not settle.

```rule
id: chat-turn.say-what-it-read-and-assumed.r.the-record-is-read-before-anything-is-asked
ears: event
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-read-and-assumed.x.the-reading-comes-first-and-the-questions-are-what-is-left, chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card]
sources:
  - pm:request-2026-12-02-chat-flows.md "Read the file before asking. The record is read first, out loud; the questions that follow are the ones it could not settle."
  - pm:request-2026-12-02-chat-flows.md "One informed question beats five blank ones."
```

#### chat-turn.say-what-it-read-and-assumed.r.what-is-read-is-said-with-where-it-came-from · What is read rather than asked is said with where it came from, and never asked again
**Where** the record or the person's own sentence answers a question, **the system shall** state that answer in the thread with where it came from, so a wrong inference can be caught, and **shall not** ask it again.

```rule
id: chat-turn.say-what-it-read-and-assumed.r.what-is-read-is-said-with-where-it-came-from
ears: optional
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-read-and-assumed.x.what-was-read-is-stated-not-asked, chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card]
sources:
  - pm:request-2026-12-02-chat-flows.md "Stated in the thread with where it came from, so a wrong inference can be caught. Never asked again."
  - pm:request-2026-12-02-chat-flows.md "Never silently choose a playbook, a side, or whose paper it is. Say it and make it correctable."
```

The citation that carries the where is chat-turn.cite-a-source.r.the-chip-carries-a-short-name-and-a-glyph.

#### chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap · Anything stated rather than asked can be corrected in one tap
**While** an answer has been stated rather than asked, **the system shall** offer one tap to correct it.

```rule
id: chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: [q.chat-asks-said-not-asked-how-a-correction-is-made]
examples: [chat-turn.say-what-it-read-and-assumed.x.what-was-read-is-stated-not-asked]
sources:
  - pm:request-2026-12-02-chat-flows.md "it is read from the ticket, the sender or the document and said in the work log, one tap to correct, and asked only when none of those tell it"
```

**One tap, and she does not say what the tap is.** Her wording is about whose paper a document is,
and it is the only place she gives the correction a shape, so how a stated answer is corrected
everywhere else is q.chat-asks-said-not-asked-how-a-correction-is-made.

#### chat-turn.say-what-it-read-and-assumed.r.it-says-what-it-did-not-read · It says what it did not read
**When** Clavia states what it read, **the system shall** also say what it did not read, naming the kinds of thing that are outside its reach.

```rule
id: chat-turn.say-what-it-read-and-assumed.r.it-says-what-it-did-not-read
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.say-what-it-read-and-assumed.x.it-names-what-it-could-not-read]
sources:
  - pm:request-2026-12-02-chat-flows.md "Say what you do not know."
  - pm:request-2026-12-02-chat-flows.md "Every status and every plan names what it did not read (a call, a system not connected)."
```

What a status and a plan say at their end is chat-thread.say-where-a-request-stands and
chat-thread.plan-my-day; this rule is why the sentence at the front says it too.

## 3. Examples

```example
id: chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card
rules: [chat-turn.say-what-it-read-and-assumed.r.one-sentence-before-any-question, chat-turn.say-what-it-read-and-assumed.r.the-record-is-read-before-anything-is-asked, chat-turn.say-what-it-read-and-assumed.r.what-is-read-is-said-with-where-it-came-from]
case: time
states: [chat-turn.s.running]
given:
  - a message naming a document and a playbook, and a flow that will ask three questions
when: the work log finishes
then:
  - one sentence in the thread says which document it read, which playbook it will read it against, and what it is about to do
  - each of those carries where it was read from
  - only then does the first question card open
proof: none
```

```example
id: chat-turn.say-what-it-read-and-assumed.x.the-reading-comes-first-and-the-questions-are-what-is-left
rules: [chat-turn.say-what-it-read-and-assumed.r.the-record-is-read-before-anything-is-asked]
case: empty-input
states: [chat-turn.s.running]
given:
  - a request whose record holds the counterparty, the type of agreement and the side we are on
when: the flow runs
then:
  - none of those three is asked
  - the questions that are asked are the ones the record could not settle
  - a person who answers nothing has still been told what was read
proof: none
```

```example
id: chat-turn.say-what-it-read-and-assumed.x.what-was-read-is-stated-not-asked
rules: [chat-turn.say-what-it-read-and-assumed.r.what-is-read-is-said-with-where-it-came-from, chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap]
case: who-may
states: []
given:
  - a document whose sender and ticket both say whose paper it is
when: the flow reaches the point where it would ask
then:
  - it says whose paper it is and where that was read from
  - one tap corrects it
  - the question is not asked, then or later in the run
proof: none
```

```example
id: chat-turn.say-what-it-read-and-assumed.x.it-names-what-it-could-not-read
rules: [chat-turn.say-what-it-read-and-assumed.r.it-says-what-it-did-not-read]
case: deleted-link
states: []
given:
  - a request whose history includes a call nobody wrote down, and a system that is not connected
when: the sentence is written
then:
  - it says what it read
  - it says that anything said on a call and anything in the system that is not connected is outside what it read
  - nothing in the sentence stands in for what it did not read
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The sentence is words in the conversation.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. The sentence is written inside that
state, between the work log and the first question.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.say-what-it-read-and-assumed.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.say-what-it-read-and-assumed.k.copy | copy | n/a: the sentence is never copied as a record; each turn writes its own |
| chat-turn.say-what-it-read-and-assumed.k.outside | outside | n/a: it states what was read and sends nothing. The reads themselves are the flow's |
| chat-turn.say-what-it-read-and-assumed.k.who-may | who-may | q.chat-asks-work-log-what-a-step-may-name |
| chat-turn.say-what-it-read-and-assumed.k.time | time | chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card |
| chat-turn.say-what-it-read-and-assumed.k.empty-input | empty-input | chat-turn.say-what-it-read-and-assumed.x.the-reading-comes-first-and-the-questions-are-what-is-left |
| chat-turn.say-what-it-read-and-assumed.k.deleted-link | deleted-link | chat-turn.say-what-it-read-and-assumed.r.it-says-what-it-did-not-read |
| chat-turn.say-what-it-read-and-assumed.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.say-what-it-read-and-assumed.k.outside-value | outside-value | n/a: nothing goes out of the app from the sentence |
| chat-turn.say-what-it-read-and-assumed.k.outside-must-not-hold | outside-must-not-hold | q.chat-asks-work-log-what-a-step-may-name |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.say-what-it-read-and-assumed.t.the-restated-job | screen.bot-turn | one sentence restating the job | what Clavia read and what it took the job to be, put where it can be contradicted before any question is answered and before anything is drafted | chat-turn.say-what-it-read-and-assumed.r.one-sentence-before-any-question | yes |
| chat-turn.say-what-it-read-and-assumed.t.a-stated-answer-and-its-correction | screen.bot-turn | what was read rather than asked, with the way to correct it | the answer Clavia has taken for itself, and the one tap that takes it back, which is the only thing standing between a wrong inference and a draft built on it; which control that tap is has still to be settled | chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap | no |

## 8. Open questions

```question
id: q.chat-asks-said-not-asked-how-a-correction-is-made
blocks: [chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap, chat-turn.say-what-it-read-and-assumed.t.a-stated-answer-and-its-correction]
ask: Anything Clavia states rather than asks has to be correctable in one tap. Her PRD gives the tap a shape once, for whose paper a document is, said in the work log. What is the tap, for every stated answer: whose paper, the counterparty, the request, the playbook, what a translation leaves alone?
options: [a small correct control beside the stated line, which opens the question card that would have been asked | typing the correction in the composer, which the next turn reads | the stated line is a receipt like an answered question, and pressing it reopens its card]
recommended: a small correct control beside the stated line, which opens the question card that would have been asked
default_if_no_answer: a small correct control beside the stated line, which opens the question card that would have been asked
door: two-way
level: main
who: [product]
status: open
answer: none
```
