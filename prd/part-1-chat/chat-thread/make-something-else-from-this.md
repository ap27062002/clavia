---
id: chat-thread.make-something-else-from-this
kind: action
thing: chat-thread
verb: domain
title: Make something else from this: the eleven outputs behind the pill, each one a button
feature: feat.chat-outputs-from-one-analysis.scope.the-chooser
who_may: [actor.lawyer]
started_from: [screen.bot-turn.follow-up, screen.composer.send]
started_by: [chat-turn.press-a-suggestion, chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: []
---

# Make something else from this: the eleven outputs behind the pill, each one a button

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-make-something-else-from-this.md](../../answers/chat-thread-make-something-else-from-this.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

**The way in is gone this phase, and no other is invented here.** This page's `started_from` names
screen.bot-turn.follow-up, which is the follow-on pill row, and
dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase settles that no follow-on
pill is this phase's product. So the chooser has no pill to open it, every rule below is kept with
`status: removed`, and nothing on this page proposes a second door: inventing one would be a product
decision nobody has taken. A typed message asking for one of the eleven reaches the same action
(screen.composer.send) and finds the same removed rules, so it is the eleven that wait, not the words.

After a redline, the follow-on pill **Make something else from this** opens eleven outputs. Each one is a
different reader of the same analysis, and each one is a button the person presses. This page is the
chooser: what the pill offers, what happens when one is picked, and what is left standing afterwards.
What each output holds is on the action that builds it.

**Eight of the eleven are built by builders this book already has.** This page names them and writes
nothing of what they hold:

- 48, an issues list from the analysis — chat-turn.build-a-table
- 49, a memo from the analysis — chat-turn.write-a-document
- 50, a deck from the analysis — chat-turn.build-a-deck
- 51, an email to send the redline with, for the counterparty — chat-turn.draft-an-email
- 53, an email written from the last three rounds, for the counterparty — chat-turn.draft-an-email
- 55, what has to happen next, the route to a signature — chat-turn.write-a-document
- 57 and 58, the memo as a PDF and as Markdown — chat-turn.export-the-memo, which carries the same
  words into another file and leans on the formats the platform's own editor already exports
  (chat-turn.write-a-document)

Three are new work, and have pages of their own:

- 52, a negotiation map from the analysis, and 54, that map as an email to our own deal team —
  chat-turn.build-a-negotiation-map
- 56, the findings as JSON, for a system rather than a person — chat-turn.write-findings-as-json

**Where an output goes decides what may be in it.** An outward-facing one carries none of our playbook
and an internal one may say our positions; that rule, with both of its sides, is
chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook, because the map is the
one output that is written both ways. Of the eleven, 51 and 53 go to the counterparty and 54 goes to our
own team.

What an output is shown as, and where it is kept, is the same for all of them
(chat-turn.show-an-output-beside-the-chat, q.chat-turn-where-an-output-is-kept). Nothing of the redline
itself is here: that is chat-thread.redline-against-a-playbook. A suggestion is only ever offered when
the brain can carry it out here, which is chat-turn.offer-follow-on-actions.

## 2. Rules

#### chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them · The pill offers eleven outputs, and not one of them runs until it is pressed
**When** a person presses Make something else from this under a redline, **the system shall** offer the eleven outputs of the last group of her flows, each one a button the person presses, and **shall** run none of them until one is pressed.

```rule
id: chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-make-something-else-from-this-how-the-eleven-are-shown]
examples: [chat-thread.make-something-else-from-this.x.the-pill-opens-the-eleven]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Opens the eleven outputs in the last group of section 5."
  - pm:request-2026-12-02-chat-flows.md "Every one is a button the person presses; none runs on its own (D4)."
```

**Removed this phase.** dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase takes the chooser out, because Make something else from this is a pill. This rule is the record of what the prototype offered behind that pill.

#### chat-thread.make-something-else-from-this.r.the-chosen-output-is-built-from-the-analysis-already-made · The one output chosen is built from the analysis the redline already made
**When** one of the eleven is chosen, **the system shall** build that one output from the analysis the redline already made, as another reader of the same analysis, and **shall** build none of the other ten.

```rule
id: chat-thread.make-something-else-from-this.r.the-chosen-output-is-built-from-the-analysis-already-made
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.make-something-else-from-this.x.one-of-the-eleven-is-picked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "each a different reader of the same analysis"
  - pm:request-2026-12-02-chat-flows.md "each is a different reader of one analysis, and each is a button the person presses"
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Nothing can be chosen, because the way in was the pill, so what a chosen output would have been built from is written down and not built.

#### chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place · Making one of the eleven leaves the redlined agreement and the pills where they were
**When** one of the eleven has been made, **the system shall** leave the redlined agreement and the follow-on pills in place, so another of the eleven can be made from the same analysis without redoing anything.

```rule
id: chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.make-something-else-from-this.x.two-of-the-eleven-from-one-analysis]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "All eleven leave the redlined agreement and the follow-on pills in place."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Her own line that all eleven leave the redline and the pills in place stays here as the record of it, and the rows above that leaned on this rule name the decision too.

**How an output is kept is a door of its own.** q.chat-turn-where-an-output-is-kept has left the
`questions:` key above. It picks who may open an output's record, how long that record lives, and
whether erasing the conversation erases it too. None of that reaches what she said here, which is a
flat statement about the chooser and holds however an output is kept. The door is asked on
chat-turn.write-a-document, where it lists eight rules under `blocks:`, and this one has never been
among them.

#### chat-thread.make-something-else-from-this.r.an-output-runs-no-redline-of-its-own · An output of the eleven runs no redline of its own and asks none of the redline's questions
**While** the eleven are offered after a redline, **when** one of them is chosen, **the system shall** run no redline of its own and **shall** ask none of the redline's own setup, reading, doubt or ripple questions, because the analysis they read is already made.

```rule
id: chat-thread.make-something-else-from-this.r.an-output-runs-no-redline-of-its-own
ears: complex
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
questions: [q.chat-thread-make-something-else-from-this-the-eleven-are-only-pills]
examples: [chat-thread.make-something-else-from-this.x.nothing-is-asked-again]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "In the product they are only pills after a redline."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. The question below stays open all the same: it is the one worth answering first whenever the eleven are taken up, because the prototype's menu answers it wrongly.

**The prototype's menu is the target this misses, and she names it a defect herself.** In the demo menu
"every one of them first re-runs flow 2's complete redline" and only then produces its output, so
"The questions are therefore the same for all eleven, and only the output differs." That is why the
question lists of her last group are an artefact of the demo menu and are no part of what the product
asks: her own open decision reads "The eleven outputs re-run the full redline in the demo menu." with
the recommendation "In the product they are only pills after a redline." Not one question is written
here as a rule.

## 3. Examples

```example
id: chat-thread.make-something-else-from-this.x.the-pill-opens-the-eleven
rules: [chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them]
case: outside
states: []
given:
  - a redlined agreement and its issues list, made in this conversation
  - the reply under them carries the pill Make something else from this
when: Ana presses that pill and reads what it offers
then:
  - eleven outputs are offered, among them a memo, a deck, a covering email, a negotiation map and the findings as JSON
  - nothing has been built, written, saved or sent by the press itself
  - read back: the conversation shows the eleven still offered and no new output card under the reply
proof: none
```

```example
id: chat-thread.make-something-else-from-this.x.one-of-the-eleven-is-picked
rules: [chat-thread.make-something-else-from-this.r.the-chosen-output-is-built-from-the-analysis-already-made]
case: outside
states: []
given:
  - the eleven outputs offered after a redline whose analysis found nine departures, two of them serious
when: Ana picks the memo
then:
  - one output is built, the memo, from the nine departures the analysis already holds
  - no deck, no table, no email and no JSON is built
  - read back: opening the memo's card shows the same nine departures the redline found
proof: none
```

```example
id: chat-thread.make-something-else-from-this.x.two-of-the-eleven-from-one-analysis
rules: [chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place]
case: outside
states: []
given:
  - a redlined agreement whose memo has just been made from the eleven
when: Ana goes back to the same reply and picks the deck as well
then:
  - the redlined agreement is still there, untouched by the memo
  - the follow-on pills are still under the reply, Make something else from this among them
  - the deck is built from the same analysis, and the memo is still there too
  - read back: the conversation holds both the memo and the deck, and the redlined agreement as it was
proof: none
```

```example
id: chat-thread.make-something-else-from-this.x.nothing-is-asked-again
rules: [chat-thread.make-something-else-from-this.r.an-output-runs-no-redline-of-its-own]
case: outside
states: []
given:
  - a redline already run, in which Ana answered whose paper it is, which side we are, which position to draft to and three clause doubts
when: she picks the negotiation map from the eleven
then:
  - she is asked nothing: not whose paper, not which side, not which position, and no doubt or ripple card
  - the map is built from the answers she already gave
  - read back: the conversation holds no second set of setup receipts for the same redline
proof: none
```

## 4. Ripple
None: the chooser sets no link row of this book. What each output is kept as is a platform record, and
no stored thing of this book holds its id (q.chat-turn-where-an-output-is-kept).

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.make-something-else-from-this~chat-turn.s.running | chat-turn.s.running | block | while a reply in this conversation is still running, the person cannot start one of the eleven in it: the press is refused and the words are kept. A reply running in another conversation is untouched. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.make-something-else-from-this.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.make-something-else-from-this.k.copy | copy | n/a: a press of the pill is not a record, and a conversation is never copied. Picking a second output from the same analysis is not a copy either: it is chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place |
| chat-thread.make-something-else-from-this.k.outside | outside | n/a: the chooser sends nothing and changes nothing outside the app. Two of the eleven are notes to the counterparty and one is a note to our own team, and every one of them is a draft only the person sends (chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, q.chat-thread-a-job-email-is-really-sent) |
| chat-thread.make-something-else-from-this.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.make-something-else-from-this.k.time | time | n/a: nothing in the chooser turns on a date or a timer. The analysis an output reads is the one the redline made, whenever that was (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-thread.make-something-else-from-this.k.changed-while-open | changed-while-open | chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place |
| chat-thread.make-something-else-from-this.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.make-something-else-from-this.k.empty-input | empty-input | n/a: the pill is put up by chat-turn.offer-follow-on-actions after a redline, so there is nothing to pick it with when no analysis has been made; reached by typed words instead of the pill, dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs holds, and the reply names what is missing and runs nothing |
| chat-thread.make-something-else-from-this.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. An output already made is untouched by it (chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place) |
| chat-thread.make-something-else-from-this.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

**Two of the rows above, said out loud.** The `changed-while-open` row rests on
chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place: a later reply in
the same conversation leaves the redline and its pills where they were, and the chooser itself holds
no unsaved edit that a later write could lose.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.make-something-else-from-this.t.the-pill | screen.bot-turn.follow-up | Make something else from this | the pill opens a chooser of eleven outputs and makes nothing by itself; each of the eleven is its own button, and the redline and the pills stay where they are. dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase settles that no such pill is drawn this phase, so these words are nowhere in the product | chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them | yes |

## 8. Open questions

```question
id: q.chat-thread-make-something-else-from-this-the-eleven-are-only-pills
blocks: [chat-thread.make-something-else-from-this.r.an-output-runs-no-redline-of-its-own]
ask: In the prototype's menu every one of the eleven outputs first re-runs the complete redline, seven cards of setup, reading, doubts and ripples, and only then produces its output, so the questions are the same for all eleven and only the output differs. Her open decision 14 says that in the product they are only pills after a redline. Does an output of the eleven run no redline of its own, asking nothing again?
options: [in the product they are only pills after a redline: the output is built from the analysis already made and nothing is asked again | each output runs its own redline first, as the prototype's menu does]
recommended: in the product they are only pills after a redline: the output is built from the analysis already made and nothing is asked again
default_if_no_answer: in the product they are only pills after a redline: the output is built from the analysis already made and nothing is asked again
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-make-something-else-from-this-how-the-eleven-are-shown
blocks: [chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them]
ask: Her PRD says the pill opens the eleven outputs and that each is a button the person presses. It does not say what they are shown in. A question card asks one thing whose answer changes what happens next, and a list card settles many small independent rows at once; the chooser asks nothing, it offers eleven ways to go. Is the chooser the pill's own menu, or a card docked above the composer?
options: [the pill's own menu, listing the eleven, because nothing is being asked and no answer is being recorded | a question card docked above the composer, with the eleven as its option rows]
recommended: the pill's own menu, listing the eleven, because nothing is being asked and no answer is being recorded
default_if_no_answer: the pill's own menu, listing the eleven, because nothing is being asked and no answer is being recorded
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
