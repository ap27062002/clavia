---
id: chat-turn.build-a-deck
kind: action
thing: chat-turn
verb: domain
title: Build the deck a chat job asks for, as the platform's own deck beside the chat
feature: feat.chat-flows.scope.output-deck
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.build-a-deal-review-pack, chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-thread.build-a-deal-review-pack.r.the-packs-deck-is-five-slides-in-a-fixed-order -> chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order]
---

# Build the deck a chat job asks for, as the platform's own deck beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-build-a-deck.md](../../answers/chat-turn-build-a-deck.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia builds a deck of slides inside a chat reply, when a job asks for one. Today the deal review pack
asks for it. The deck is the platform's own artifact, built on a PowerPoint template and shown beside
the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts).

What the whole pack does stays on chat-thread.build-a-deal-review-pack. Every claim on a slide names its
clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

## 2. Rules

#### chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order · The pack's deck is five slides, in the same order every time
**The system shall** build the pack's deck as five slides in one order: a title; where the review stands, with the issue count, how many are high risk, how many are on position and how many are still open with what has been accepted and rejected; the high-risk issues; the medium and low ones; and what happens next.

```rule
id: chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-build-a-deal-review-pack-what-each-slide-holds]
examples: [chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened, chat-turn.build-a-deck.x.a-pack-gets-its-deck]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.3 Deck slides: title, where we stand (issues, high risk, on position, still open with accepted/rejected counts), high-risk issues, medium and low, next steps."
```

#### chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer · A deck opens beside the chat in the platform's viewer, view only, with a download of the file
**When** someone opens a deck's card, **the system shall** put the deck in the platform's deck viewer at the side of the conversation, where the person pages through it and downloads the PowerPoint file; a follow-up that asks for a change makes a new version of the deck.

```rule
id: chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
questions: [q.chat-turn-build-a-deck-the-platform-deck-is-enough, q.chat-turn-a-changed-deck-or-document-is-a-new-file, q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.build-a-deck.x.a-follow-up-changes-the-deck]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag."
```

## 3. Examples

```example
id: chat-turn.build-a-deck.x.a-pack-gets-its-deck
rules: [chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck, chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order, chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template]
case: outside
states: []
given:
  - a redline with nine changes, of which the lawyer has accepted six and rejected one
  - a PowerPoint template is set on the Clavia agent
when: she asks for the deal review pack
then:
  - the agent's tool list holds the deck tool, switched on, so the pack's deck is built
  - the agent builds a deck of five slides on the template
  - the slides read title, where we stand, high risk, medium and low, next steps
  - where we stand says nine issues, six accepted, one rejected and two still open
  - read back: downloading the deck from its card gives a PowerPoint file with the same five slides
proof: none
```

```example
id: chat-turn.build-a-deck.x.a-follow-up-changes-the-deck
rules: [chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer]
case: outside
states: []
given:
  - the pack's deck, open beside the chat
when: the lawyer writes "put the next steps first"
then:
  - Clavia builds a new version of the deck, with the next steps slide first
  - the deck beside the chat shows the new version, and the earlier one is kept as an older version
  - she cannot change a slide inside the viewer, because the platform's deck is view only
  - read back: Download gives the new version as a PowerPoint file
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The deck is a platform record. The card that opens it is the
reply's own (chat-turn.f.artifact); see q.chat-turn-where-an-output-is-kept for where a reply keeps its four cards and their ids.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The pack that starts this has that row
(chat-thread.build-a-deal-review-pack~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.build-a-deck.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.build-a-deck.k.copy | copy | n/a: a deck is never copied; a follow-up builds a new version of it instead (chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer) |
| chat-turn.build-a-deck.k.outside | outside | n/a: the deck stays in the app. A download is the person's own act in the platform's viewer, and this action sends nothing |
| chat-turn.build-a-deck.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.build-a-deck.k.time | time | n/a: nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-turn.build-a-deck.k.empty-input | empty-input | q.chat-thread-build-a-deal-review-pack-always-five-slides |
| chat-turn.build-a-deck.k.deleted-link | deleted-link | n/a: it builds from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), and reads nothing later. A review changed or gone afterwards leaves the deck as it was built (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves) |
| chat-turn.build-a-deck.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the deck's words are its slides, which the rules above say. The viewer's own controls are the
platform's.

## 8. Open questions

```question
id: q.chat-turn-build-a-deck-the-platform-deck-is-enough
blocks: [chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer]
ask: The PRD's deck pages through slides with a thumbnail rail, and has Download .pptx. The platform's own deck viewer shows the deck as pages, with no thumbnail rail, and is view only. Its PowerPoint export is a download of the file. Is that enough for v1? If yes, the thumbnails and arrow keys of q.canvas-the-deck-pages-and-keys are not built in v1.
options: [yes: the platform's deck viewer is enough for v1 | no: Legal Brain builds its own deck panel, with a thumbnail rail]
recommended: yes: the platform's deck viewer is enough for v1
default_if_no_answer: yes: the platform's deck viewer is enough for v1
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
