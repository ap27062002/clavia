---
id: chat-thread.settle-a-ripple
kind: action
thing: chat-thread
verb: domain
title: Settle what a change moves, and the doubts a clause raises, before drafting
feature: feat.chat-redline-journeys.scope.the-ripples
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Settle what a change moves, and the doubts a clause raises, before drafting

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-settle-a-ripple.md](../../answers/chat-thread-settle-a-ripple.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Once the reading is agreed (chat-thread.settle-a-clause-reading), two kinds of consequence are
left, and both are settled before a word is drafted. A doubt is a clause that stops the reading
being enough on its own: two clauses govern one thing, the definitions narrow a term the rungs turn
on, a clause defers to a document we do not have. A ripple is a clause that moves because another
clause moved: clause 10 written subject to clause 9, when 9 is being changed. Each gets its own
card, and nothing is applied until it is answered.

These are steps 7 and 8 of the one redline journey, split out of
chat-thread.redline-against-a-playbook because the consequences only exist once it is settled what
is changing, and because the journey cannot hold them inside one ticket (R39).

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample clause numbers are never rules. The question card itself is
chat-turn.ask-one-question's.

## 2. Rules

#### chat-thread.settle-a-ripple.r.a-change-is-not-finished-until-what-it-touches-is-named · A change is not finished until what it moves with it is named and asked about
**When** a change Clavia means to draft would move another clause with it, because that clause is written subject to the one being changed, **the system shall** name that other clause and ask about it before anything is drafted.

```rule
id: chat-thread.settle-a-ripple.r.a-change-is-not-finished-until-what-it-touches-is-named
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A change is not finished until what it touches is named. If clause 10 is written subject to clause 9 and 9 changes, that is asked before drafting."
```

#### chat-thread.settle-a-ripple.r.one-card-per-ripple-with-two-ways-out · Each ripple is one card, offering to conform the clause or to leave it and flag it
**When** a ripple is raised, **the system shall** put it on a card of its own, saying which clause moves and why, and **shall** offer two ways out: conform that clause to the change, or leave it and flag it.

```rule
id: chat-thread.settle-a-ripple.r.one-card-per-ripple-with-two-ways-out
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "because it is written subject to clauses being changed: Conform it to the change or Leave it and flag it."
```

#### chat-thread.settle-a-ripple.r.nothing-is-applied-until-the-card-is-answered · Nothing is drafted or applied until the ripple or doubt card is answered
**While** a ripple or a doubt card is open, **the system shall** draft and apply nothing for the clauses it is about, and **shall** apply the answer once it is given.

```rule
id: chat-thread.settle-a-ripple.r.nothing-is-applied-until-the-card-is-answered
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change, chat-thread.settle-a-ripple.x.two-clauses-govern-fees]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "One card per collision or ripple, before anything is drafted, and the answer is applied."
```

#### chat-thread.settle-a-ripple.r.two-clauses-over-one-position-is-one-card · Where two clauses govern one position, one card asks which governs, or to read them together
**If** two clauses of the document both govern one position, **then the system shall** ask on a card of its own which of them governs, with one option per clause in the clause's own words, and an option to read them together.

```rule
id: chat-thread.settle-a-ripple.r.two-clauses-over-one-position-is-one-card
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-ripple.x.two-clauses-govern-fees, chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "when two clauses answer one position: one option per clause"
```

#### chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card · A definition that narrows a term, or a clause that defers to a document we do not have, is its own card
**If** the document's definitions narrow a term the playbook's rungs turn on, **then the system shall** ask on a card of its own whether to read the definitions first or carry on without them; and **if** a clause defers to a document we do not have, **then the system shall** ask whether to wait for that document or carry on without it.

```rule
id: chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-ripple.x.the-definitions-narrow-a-term, chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "when the definitions narrow a term the rungs turn on: Read them first or Carry on without it."
  - pm:request-2026-12-02-chat-flows.md "when a clause defers to another document: Wait for the SOW or Carry on without it."
```

#### chat-thread.settle-a-ripple.r.a-consequence-card-carries-no-pager · A doubt or ripple card carries no pager, because how many there are depends on the answers
**While** doubts and ripples are being asked, **the system shall** show no n of m pager on their cards, because how many of them there are is not known in advance.

```rule
id: chat-thread.settle-a-ripple.r.a-consequence-card-carries-no-pager
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-ripple.x.the-definitions-narrow-a-term]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "It is absent when the count depends on the answers: source confirmations, ripples, per-field questions."
```

**A reading card does carry the pager.** The difference is deliberate and is written once, on
chat-thread.settle-a-clause-reading.r.the-pager-and-the-way-back-once-the-count-is-known: by the
time the doubts of the reading are asked, the reading is finished and the count is known, where a
ripple is raised as the drafting works out what moves.

## 3. Examples

```example
id: chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change
rules: [chat-thread.settle-a-ripple.r.a-change-is-not-finished-until-what-it-touches-is-named, chat-thread.settle-a-ripple.r.one-card-per-ripple-with-two-ways-out, chat-thread.settle-a-ripple.r.nothing-is-applied-until-the-card-is-answered]
case: outside
states: []
given:
  - a document whose indemnity clause is written subject to the liability clause
  - the reading is agreed, and the liability clause is one Clavia means to change
when: the drafting reaches that change
then:
  - one card says the indemnity clause moves with this change, and why it does
  - it offers two ways out: conform the indemnity clause to the change, or leave it and flag it
  - neither clause is drafted while the card is open
  - read back: the answer is applied, so the redline either carries a conformed indemnity clause or carries it untouched with a flag in the issues list, and never both
proof: none
```

```example
id: chat-thread.settle-a-ripple.x.two-clauses-govern-fees
rules: [chat-thread.settle-a-ripple.r.two-clauses-over-one-position-is-one-card, chat-thread.settle-a-ripple.r.nothing-is-applied-until-the-card-is-answered]
case: bad-input
states: []
given:
  - a document whose fees clause and whose most favoured customer clause both govern what we are charged
  - a playbook with one position on fees and payment
when: the consequences are worked out
then:
  - one card asks which of the two governs, with each clause as an option in its own words, and an option to read them together
  - nothing is drafted into either clause while the card is open
  - read back: the change lands in the clause she picked, or in both where she read them together, and the issues list says which governs
proof: none
```

```example
id: chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked
rules: [chat-thread.settle-a-ripple.r.two-clauses-over-one-position-is-one-card, chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card]
case: outside
states: []
given:
  - a document whose fees clause is the only clause that governs what we are charged, whose definitions leave every term the rungs turn on alone, and no clause of which defers to another document
when: the consequences are worked out
then:
  - no doubt card is asked at all: the drafting carries straight on
  - the change is drafted into the fees clause
  - read back: the conversation holds no doubt receipt for this run, and the redline reads as the reading said it would
proof: none
```

```example
id: chat-thread.settle-a-ripple.x.the-definitions-narrow-a-term
rules: [chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card, chat-thread.settle-a-ripple.r.a-consequence-card-carries-no-pager]
case: bad-input
states: []
given:
  - a document whose definitions narrow confidential information to what is marked confidential, which the playbook's confidentiality rungs turn on
  - the same document's liability clause defers a cap to a statement of work nobody has attached
when: the consequences are worked out
then:
  - one card asks whether to read the definitions first or carry on without them
  - a second card asks whether to wait for the statement of work or carry on without it
  - neither card shows a pager, because how many such cards there will be is not known when the first is asked
  - read back: each answer shows as its own receipt in the conversation, and the redline says which it was built on
proof: none
```

## 4. Ripple
None: this page sets no link row of this book, and no stored thing of it holds a ripple's id.
The word here means a clause that moves with another clause, not a ripple row of this book.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.settle-a-ripple~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.settle-a-ripple.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.settle-a-ripple.k.copy | copy | n/a: a doubt or a ripple is settled inside one run of a job and is not a record, and a conversation is never copied |
| chat-thread.settle-a-ripple.k.outside | outside | n/a: it sends nothing out of the app; it asks and is answered inside the conversation |
| chat-thread.settle-a-ripple.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.settle-a-ripple.k.time | time | n/a: nothing in a doubt or a ripple turns on a date or a timer |
| chat-thread.settle-a-ripple.k.empty-input | empty-input | n/a: it takes no input of its own; it works on the reading already agreed, and a document with nothing in doubt and nothing moving is chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked |
| chat-thread.settle-a-ripple.k.deleted-link | deleted-link | chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card |
| chat-thread.settle-a-ripple.k.read-cap | read-cap | q.chat-thread-settle-a-ripple-how-many-ripples |
| chat-thread.settle-a-ripple.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

**A document we do not have** is asked about rather than assumed. An input gone before Send is
settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs.

## 7. Screen text that must match
None: every word of a doubt or ripple card is a rule above, and the card itself is
chat-turn.ask-one-question's.
The controls it needs are listed in `prd-work/notes/cf-redline.md` for cf-front.

## 8. Open questions

```question
id: q.chat-thread-settle-a-ripple-how-many-ripples
blocks: [chat-thread.settle-a-ripple.k.read-cap]
ask: Doubts and ripples are asked one card at a time with no pager, so a person cannot see how many are coming. A long document could raise a dozen. Does the run stop at some number, and what happens to the rest?
options: [every doubt and every ripple is asked, with no cap, as her PRD has it; the thread shows them one at a time until they are done (recommended) | past a set number the rest are left as they are and flagged in the issues list, which the person reads instead of answering cards]
recommended: every doubt and every ripple is asked, with no cap, as her PRD has it; the thread shows them one at a time until they are done
default_if_no_answer: every doubt and every ripple is asked, with no cap, as her PRD has it; the thread shows them one at a time until they are done
door: two-way
level: edge
who: [product]
status: open
answer: none
```
