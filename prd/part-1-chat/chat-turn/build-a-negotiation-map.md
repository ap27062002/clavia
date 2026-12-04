---
id: chat-turn.build-a-negotiation-map
kind: action
thing: chat-turn
verb: domain
title: Build the negotiation map from an analysis: what to hold, what to trade, what moves with what
feature: feat.chat-outputs-from-one-analysis.scope.output-negotiation-map
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.make-something-else-from-this]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: []
---

# Build the negotiation map from an analysis: what to hold, what to trade, what moves with what

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-build-a-negotiation-map.md](../../answers/chat-turn-build-a-negotiation-map.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

**Its way in is gone this phase.** The map and its internal email are two of the eleven outputs, and
the only thing that started them was the chooser behind a follow-on pill
(chat-thread.make-something-else-from-this, `started_by` above).
dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase settles that no follow-on
pill is this phase's product, so every rule below is kept with `status: removed` and no second way in
is written here, because choosing one would be a product decision nobody has taken.

Two of the eleven outputs behind Make something else from this are the same map read two ways: the
negotiation map for our side, and that map as an email to our own deal team before the call. Both are
built here, because they hold the same thing and differ only in where they go.

What the chooser does, and that the redline and its pills stay where they were, is
chat-thread.make-something-else-from-this. The map is shown as the platform's own document and the
email as the platform's own draft, which only the person sends: those surfaces are
chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor and
chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, and neither is repeated here. Every
claim in the map names its clause
(canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

**This is the page where the inward and outward split is written**, because the map is the one output
that is written both ways: the map itself and its internal email are ours to read, while two of the
other eleven (the covering email, and the email written from the last three rounds) go to the
counterparty. The rule below has both sides, and every output that goes either way points at it.

## 2. Rules

#### chat-turn.build-a-negotiation-map.r.a-map-is-what-to-hold-what-to-trade-and-what-moves-with-what · A negotiation map says what to hold, what to trade, and what moves with what
**When** a negotiation map is built from an analysis, **the system shall** write it as three things for our own side: what to hold, what to trade, and what moves with what.

```rule
id: chat-turn.build-a-negotiation-map.r.a-map-is-what-to-hold-what-to-trade-and-what-moves-with-what
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-build-a-negotiation-map-a-map-with-nothing-in-it]
examples: [chat-turn.build-a-negotiation-map.x.a-map-is-built-for-our-side]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "What to hold, what to trade, what moves with what"
```

**Removed this phase.** dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase takes every follow-on pill out, and the map is reached only through the chooser pill. What a map says is kept here as what is wanted whenever it is built.

#### chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook · What an output may say depends on who reads it: nothing of our playbook outward, our positions inward
**While** an output of one analysis is written for someone outside our side, **when** it is written, **the system shall** put none of our playbook in it; **while** it is written for our own side, **the system shall** be free to say our positions in it.

```rule
id: chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook
ears: complex
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.build-a-negotiation-map.x.the-same-analysis-read-two-ways, chat-turn.build-a-negotiation-map.x.a-map-is-built-for-our-side]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Outward-facing notes contain none of our playbook; internal ones may say our positions."
  - pm:request-2026-12-02-chat-flows.md "Never put our playbook in a note that goes to the other side. Internal notes may."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase, with the outputs it governed. The inward and outward split it draws is the part of this page most worth keeping readable, because every later output will need it.

**Which of the eleven is which.** The covering email and the email written from the last three rounds go
to the counterparty, so neither may carry our playbook, and her own line for the covering email is "A
draft with none of our playbook in it; no recipient; not sent"; both are drafted by
chat-turn.draft-an-email. The map and the map as an email to the deal team are ours, so both may say
our positions. The issues list, the memo, the deck, what has to happen next and the two memo files are
not written here, so where each of them goes is the chooser's list,
chat-thread.make-something-else-from-this.

#### chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal · The map written as an email to the deal team is an internal note, and may say our positions
**When** the map is asked for as an email to our own deal team, before the call, **the system shall** write the same three things as an internal note, which may say our positions, and **shall not** make it read as a note that could be forwarded to the other side.

```rule
id: chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal
ears: event
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.build-a-negotiation-map.x.the-same-analysis-read-two-ways]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Internal, so this one may say our positions"
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. The map as an email was one of the eleven, so it has no way in now.

#### chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so · Nobody is on the internal email until the person says who
**When** the map is drafted as an email to our own deal team, **the system shall** put no recipient on the draft and **shall** leave the person to name who on our side gets it, because the draft says our positions and an address the agent filled in would decide who sees them.

```rule
id: chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so
ears: event
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
questions: [q.chat-turn-build-a-negotiation-map-who-the-internal-email-goes-to, q.chat-thread-a-job-email-is-really-sent]
examples: [chat-turn.build-a-negotiation-map.x.the-internal-email-has-nobody-on-it]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Who the internal email reaches is still an open one-way door below, and it has to be settled before anybody writes this draft, whichever phase that falls in.

## 3. Examples

```example
id: chat-turn.build-a-negotiation-map.x.a-map-is-built-for-our-side
rules: [chat-turn.build-a-negotiation-map.r.a-map-is-what-to-hold-what-to-trade-and-what-moves-with-what, chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook]
case: outside
states: []
given:
  - an analysis of a marked-up agreement in which the liability cap sits below our position, the notice period is above it, and the indemnity is written subject to the liability clause
when: Ana picks the negotiation map from the eleven outputs
then:
  - the map says which points to hold, the liability cap among them, with our position on each
  - it says which points to trade, the notice period among them
  - it says what moves with what, so the indemnity is named as moving with the liability clause
  - it is ours to read, so our positions are in it in so many words
  - read back: opening the map's card later shows the same three parts, with the same points under each
proof: none
```

```example
id: chat-turn.build-a-negotiation-map.x.the-same-analysis-read-two-ways
rules: [chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal, chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook]
case: outside
states: []
given:
  - the analysis above, whose map names our fallback on the liability cap
when: Ana picks the map as an email to the deal team, and then picks the covering email to send the redline with
then:
  - the email to the deal team carries the same three parts and says our fallback on the cap, because it is internal
  - the covering email to the counterparty says what moved in the document and carries nothing of our playbook, no fallback and no red line
  - neither is sent by the agent
  - read back: the two drafts sit beside the chat, the internal one naming our fallback and the outward one nowhere naming it
proof: none
```

```example
id: chat-turn.build-a-negotiation-map.x.the-internal-email-has-nobody-on-it
rules: [chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so]
case: outside
states: []
given:
  - the same analysis, whose map names our fallback on the liability cap
when: Ana picks the map as an email to the deal team and looks at the draft
then:
  - the draft carries the map and says our fallback, because it is internal
  - nobody is in To, and nobody is in Cc
  - nothing has been sent, and it leaves only when she addresses it and presses send
  - read back: the draft beside the chat shows an empty To, and no message has gone to anyone
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The map and its email are platform records. The card that opens
each is the reply's own (chat-turn.f.artifact); where a reply keeps a card and the record behind it is
q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The chooser that starts this has that row
(chat-thread.make-something-else-from-this~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.build-a-negotiation-map.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.build-a-negotiation-map.k.copy | copy | n/a: a map is never copied; picking the map again from the same analysis builds another output beside it (chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place) |
| chat-turn.build-a-negotiation-map.k.outside | outside | chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal |
| chat-turn.build-a-negotiation-map.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.build-a-negotiation-map.k.time | time | n/a: nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-turn.build-a-negotiation-map.k.empty-input | empty-input | q.chat-turn-build-a-negotiation-map-a-map-with-nothing-in-it |
| chat-turn.build-a-negotiation-map.k.deleted-link | deleted-link | n/a: it builds from the analysis the chooser hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state) and reads nothing later; an analysis changed or gone afterwards leaves the map as it was built (chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place) |
| chat-turn.build-a-negotiation-map.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.build-a-negotiation-map.k.outside-value | outside-value | q.chat-thread-a-job-email-is-really-sent |
| chat-turn.build-a-negotiation-map.k.outside-must-not-hold | outside-must-not-hold | chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook |
| chat-turn.build-a-negotiation-map.k.who-receives | who-receives | q.chat-turn-build-a-negotiation-map-who-the-internal-email-goes-to |

**Four of the rows above, said out loud.** The `outside` row: the map as an email is a draft that
leaves only when the person sends it (chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends,
q.chat-thread-a-job-email-is-really-sent), and the map as a document sends nothing at all. The
`empty-input` row: the map is offered only behind the pill, after an analysis, so the only empty case
left is an analysis with nothing to hold and nothing to trade, which is the question named. The
`outside-value` row: every value in the map is read from the analysis of the document in hand and from
our own playbook, and none from an outside system; where an address on the draft comes from waits on
the question named. The `outside-must-not-hold` row: the map and its internal email may say our
positions, so the limit runs the other way round -- neither may be written as the note that goes
outward, and q.chat-thread-what-a-job-sends-out-must-not-hold carries what no output may hold whoever
reads it.

## 7. Screen text that must match
None: the map's words are its three parts, which the rules above say. The document's and the draft's own
controls are the platform's.

## 8. Open questions

```question
id: q.chat-turn-build-a-negotiation-map-who-the-internal-email-goes-to
blocks: [chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal]
ask: One of the eleven outputs is the map as an email to our own deal team, which may say our positions. Her PRD does not say who that draft is addressed to. A note to the counterparty has no recipient on it by rule, and this one says our fallback and our red line, so an address filled in by the agent decides who sees them. Who receives it?
options: [nobody: it is drafted with no recipient, as the outward notes are, and the person addresses it themselves | the deal team on the request: the people already on the record, named on the draft for the person to check | whoever the person names in the chat, and nobody by default]
recommended: nobody: it is drafted with no recipient, as the outward notes are, and the person addresses it themselves
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: nobody is on it — pm:answers.md "nobody: it is drafted with no recipient, as the outward notes are, and the person addresses it themselves". Apoorva Ankit on 2026-12-02, asked because this is the one output of the eleven that may say our positions, so an address filled in by the agent would decide who sees our fallback and our red line. **The rule that carries it, chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so, is removed for this phase** with every other rule on this page, under dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase: the map is reached by a pill and there is no way in to build. Her answer is recorded all the same, because it decides who the draft may be addressed to whenever it is built, and that is not a question worth asking twice
```

```question
id: q.chat-turn-build-a-negotiation-map-a-map-with-nothing-in-it
blocks: [chat-turn.build-a-negotiation-map.r.a-map-is-what-to-hold-what-to-trade-and-what-moves-with-what]
ask: The map has three parts: what to hold, what to trade, and what moves with what. An analysis can leave one or all three empty, for instance a document that sits at our position everywhere, so there is nothing to trade and nothing moves with anything. What does the map do then?
options: [each empty part says so in one line, naming what was read and found nothing, and the map is still made | a part with nothing in it is left out, and a map with all three empty is not made: the reply says the analysis found nothing to negotiate]
recommended: each empty part says so in one line, naming what was read and found nothing, and the map is still made
default_if_no_answer: each empty part says so in one line, naming what was read and found nothing, and the map is still made
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
