---
id: chat-turn.leave-a-receipt
kind: action
thing: chat-turn
verb: domain
title: Keep an answered card in the conversation as a one-line receipt
feature: feat.chat-how-it-asks.scope.the-receipt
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
old_ids: [chat-turn.keep-the-receipt -> chat-turn.leave-a-receipt]
---

# Keep an answered card in the conversation as a one-line receipt

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-leave-a-receipt.md](../../answers/chat-turn-leave-a-receipt.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When a card is answered it stops being a card: it becomes one line — a tick, the question, then the
answer — and stays in the conversation as the record of what was decided. The question card, the
list card and the connector gate all end this way, so a person reading the thread afterwards can
see every decision that the work rests on without opening anything.

**Nothing of this is built**, and the wordings in her PRD are sample data. Nothing is written,
saved or sent by a receipt: it is the record of a press, not a record kept anywhere outside the
conversation. How long the conversation itself holds it is
chat-turn.keep.with-its-conversation on [00-about.md](00-about.md).

## 2. Rules

#### chat-turn.leave-a-receipt.r.an-answered-card-becomes-one-line · An answered card becomes one line: a tick, the question, the answer
**When** a card is answered, **the system shall** replace it with one line holding a tick, the question and the answer, with the answer in bold.

```rule
id: chat-turn.leave-a-receipt.r.an-answered-card-becomes-one-line
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt]
sources:
  - pm:request-2026-12-02-chat-flows.md "For: the permanent record of a decision. One line: a tick, the question, then the answer in bold."
  - pm:request-2026-12-02-chat-flows.md "Receipt: answered, the card becomes one line, a tick then the question then the answer."
```

#### chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided · The receipt stays in the conversation as the record of what was decided
**The system shall** leave every receipt in the conversation for as long as the conversation lasts, as the record of what was decided.

```rule
id: chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt, chat-turn.leave-a-receipt.x.the-receipts-of-a-run-stack-up]
sources:
  - pm:request-2026-12-02-chat-flows.md "It stays in the conversation as the record of what was decided."
  - pm:request-2026-12-02-chat-flows.md "Several answers from one set stack as lines. Stays in the conversation."
```

#### chat-turn.leave-a-receipt.r.several-answers-from-one-set-stack-as-lines · Several answers from one run stack as lines, in the order they were answered
**When** a run asks more than one question, **the system shall** stack their receipts as lines, in the order the questions were answered.

```rule
id: chat-turn.leave-a-receipt.r.several-answers-from-one-set-stack-as-lines
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.leave-a-receipt.x.the-receipts-of-a-run-stack-up]
sources:
  - pm:request-2026-12-02-chat-flows.md "Several answers from one set stack as lines. Stays in the conversation."
```

#### chat-turn.leave-a-receipt.r.the-three-surfaces-that-end-in-a-receipt · The question card, the list card and the gate all end in the same receipt
**The system shall** end a question card, a list card and an answered connector gate in this same one-line receipt, and **shall** use no other shape for any of them.

```rule
id: chat-turn.leave-a-receipt.r.the-three-surfaces-that-end-in-a-receipt
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.leave-a-receipt.x.the-list-card-and-the-gate-end-the-same-way]
sources:
  - pm:request-2026-12-02-chat-flows.md "Used by: question card, list card, connector gate"
  - pm:request-2026-12-02-chat-flows.md "the same one-line receipt as a question"
```

The gate's own receipt reads Connected and is never shown again for that provider, which is
chat-turn.gate-a-source.r.the-answered-gate-is-a-receipt-and-is-never-shown-again.

#### chat-turn.leave-a-receipt.r.a-list-cards-receipt-names-the-card-and-counts-what-was-applied · A list card's receipt names the card and counts what was applied
**When** a list card is applied, **the system shall** write its receipt as the card's own title and the count of what was applied.

```rule
id: chat-turn.leave-a-receipt.r.a-list-cards-receipt-names-the-card-and-counts-what-was-applied
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.leave-a-receipt.x.the-list-card-and-the-gate-end-the-same-way]
sources:
  - pm:request-2026-12-02-chat-flows.md "Answered, it becomes the same one-line receipt as a question"
```

#### chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret · A receipt says what was achieved and never what was typed, on every surface and for every secret
**If** the answer a person typed was a secret of any kind, **then the system shall** say in the receipt only what was achieved with it and **shall not** put the value in it, on every surface a card is shown on.

```rule
id: chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret
ears: unwanted
uses: []
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-02.a-receipt-says-what-was-achieved-and-never-what-was-typed
level: main
questions: []
examples: [chat-turn.leave-a-receipt.x.an-unlocked-file-reads-unlocked-not-the-password, chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt]
sources:
  - pm:answers.md "everywhere, and for every secret: a receipt says what was achieved and never what was typed"
  - pm:request-2026-12-02-chat-flows.md "unlocked, never the password."
  - pm:request-2026-12-02-chat-flows.md "It never enters the conversation. The field is masked and sits outside the message list."
```

**It is written about secrets and not about passwords, because that is what she answered.** The only
secret her PRD names is the password of the unlock card, and the rule as it first stood said so.
Asked whether it holds on every surface the card reaches and for any other secret a card may one day
ask for, she said
`pm:answers.md "everywhere, and for every secret: a receipt says what was achieved and never what was typed"`,
which is the recommended option. So the rule names no kind of secret: a card nobody has designed
yet, asking for something nobody has thought of, is already covered by it, and whoever designs that
card has no new question to ask about what its receipt may hold. The unlock card's own rules are
chat-thread.unlock-a-locked-file, and that a locked file is asked for its password at all is
dec.2026-12-02.a-locked-file-is-asked-for-its-password.

## 3. Examples

```example
id: chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt
rules: [chat-turn.leave-a-receipt.r.an-answered-card-becomes-one-line, chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided, chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret]
case: time
states: []
given:
  - a question card asking which position to draft to, with three options
when: the person answers it
then:
  - the card is replaced by one line: a tick, the question, and the answer in bold
  - the line stays in the conversation as the run goes on
  - it holds no secret, because the answer was an option and not a typed value
proof: none
```

```example
id: chat-turn.leave-a-receipt.x.the-receipts-of-a-run-stack-up
rules: [chat-turn.leave-a-receipt.r.several-answers-from-one-set-stack-as-lines, chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided]
case: time
states: []
given:
  - a setup run of three questions, answered one after another
when: the third is answered
then:
  - three lines stand in the conversation, in the order they were answered
  - each holds its own question and its own answer
  - a person scrolling back later reads what the draft rests on without opening anything
proof: none
```

```example
id: chat-turn.leave-a-receipt.x.the-list-card-and-the-gate-end-the-same-way
rules: [chat-turn.leave-a-receipt.r.the-three-surfaces-that-end-in-a-receipt, chat-turn.leave-a-receipt.r.a-list-cards-receipt-names-the-card-and-counts-what-was-applied]
case: copy
states: []
given:
  - a list card pairing a sheet of values to a template, and a connector gate for the drive the sheet sits on
when: the gate is connected and the card is applied
then:
  - the gate becomes a one-line receipt saying the provider is connected
  - the card becomes a one-line receipt holding its own title and the count of what was applied
  - both are the same shape as an answered question's line
proof: none
```

```example
id: chat-turn.leave-a-receipt.x.an-unlocked-file-reads-unlocked-not-the-password
rules: [chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret]
case: who-may
states: []
given:
  - a locked file whose password the person typed into the unlock card's masked field
when: the file opens
then:
  - the receipt says that file is unlocked
  - the password is nowhere in the line, the thread or the work log
proof: none
```

## 4. Ripple
None: it sets no link row of this book. A receipt is drawn in the conversation that holds the turn,
and no link of chat-turn is touched.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. A receipt is written as the person
leaves a question rather than while they are inside one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.leave-a-receipt.k.same-time | same-time | chat-turn.ask-one-question.r.never-two-cards-open-at-once |
| chat-turn.leave-a-receipt.k.copy | copy | n/a: a receipt is never copied as a record; the clipboard copy of a reply is screen.bot-turn.copy and makes nothing |
| chat-turn.leave-a-receipt.k.outside | outside | n/a: a receipt is a line in the conversation and goes nowhere outside the app |
| chat-turn.leave-a-receipt.k.who-may | who-may | q.chat-asks-who-may-answer-a-card |
| chat-turn.leave-a-receipt.k.time | time | chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided |
| chat-turn.leave-a-receipt.k.empty-input | empty-input | n/a: a receipt takes no input of its own; it is written from the answer the card was given, and a card cannot be answered with nothing (chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero) |
| chat-turn.leave-a-receipt.k.deleted-link | deleted-link | q.chat-asks-receipt-when-what-it-named-is-gone |
| chat-turn.leave-a-receipt.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.leave-a-receipt.k.outside-value | outside-value | n/a: nothing goes out of the app from a receipt |
| chat-turn.leave-a-receipt.k.outside-must-not-hold | outside-must-not-hold | chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.leave-a-receipt.t.the-receipt-line | screen.receipt-line | a tick, the question, then the answer in bold | the decision the rest of the work rests on, kept where it was taken so the thread reads as the record of what was decided | chat-turn.leave-a-receipt.r.an-answered-card-becomes-one-line | yes |
| chat-turn.leave-a-receipt.t.a-list-cards-receipt | screen.receipt-line | the card's own title and a count of what was applied | which pairings the work used, and how many, so a wrong pairing can be found afterwards without reopening the card | chat-turn.leave-a-receipt.r.a-list-cards-receipt-names-the-card-and-counts-what-was-applied | yes |

## 8. Open questions

```question
id: q.chat-asks-receipt-never-carries-a-secret
blocks: [chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret]
ask: The unlock card of flow 59 is the one place a person types a secret, and her PRD says the receipt reads unlocked and never the value. Flow 59 is specified and not built, and her open decision 2 reverses her earlier never-ask rule. Does this rule hold for every surface the unlock card reaches, and for any other secret a card may one day ask for?
options: [yes, on every surface and for every secret: a receipt says what was achieved and never what was typed | only for the chat flows, and the templates upload keeps its own way out (remove the password and add it again) | the receipt may name the file and nothing else, with no line at all where a secret was used]
recommended: yes, on every surface and for every secret: a receipt says what was achieved and never what was typed
default_if_no_answer: wait
door: one-way
level: main
who: [product, legal]
status: answered
answer: yes, on every surface and for every secret: a receipt says what was achieved and never what was typed — pm:answers.md "everywhere, and for every secret: a receipt says what was achieved and never what was typed". Apoorva Ankit on 2026-12-02, the recommended option in her own words, carried by dec.2026-12-02.a-receipt-says-what-was-achieved-and-never-what-was-typed. The rule it settles is written about secrets rather than about passwords, so a card nobody has designed yet is already covered
```

```question
id: q.chat-asks-receipt-when-what-it-named-is-gone
blocks: [chat-turn.leave-a-receipt.k.deleted-link]
ask: A receipt names a document, a playbook or a request. That thing is deleted, or stops being one the reader may open, while the conversation is still on screen. What does the receipt line show then?
options: [the line stands as written, because it is the record of what was decided at the time, and the name in it is not a link into the thing | the line keeps the decision and drops the name | the line says the thing is gone]
recommended: the line stands as written, because it is the record of what was decided at the time, and the name in it is not a link into the thing
default_if_no_answer: the line stands as written, because it is the record of what was decided at the time, and the name in it is not a link into the thing
door: two-way
level: edge
who: [product]
status: open
answer: none
```
