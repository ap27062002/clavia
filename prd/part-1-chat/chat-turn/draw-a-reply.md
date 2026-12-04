---
id: chat-turn.draw-a-reply
kind: action
thing: chat-turn
verb: domain
title: Draw an agent reply in the chat: what Clavia is doing, its steps, the result with clause chips, a card per output, and follow-ups
feature: feat.chat-ask.scope.reply-parts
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
old_ids: [chat-turn.r.every-reply-has-the-same-five-parts -> chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts, chat-turn.x.a-redline-reply-end-to-end -> chat-turn.draw-a-reply.x.a-redline-reply-end-to-end]
---

# Draw an agent reply in the chat: what Clavia is doing, its steps, the result with clause chips, a card per output, and follow-ups

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-draw-a-reply.md](../../answers/chat-turn-draw-a-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Every reply of the agent is drawn the same way, in five parts. While it runs, its steps show as they run. A reply that fails, or that has nothing to show, says so and draws no card. Each part a person presses has its own action: a clause chip (canvas.open-the-clause-a-chip-cites), an output card (canvas.open-an-output-from-its-card) and a follow-up (chat-turn.press-a-suggestion).

## 2. Rules

#### chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts · Every reply is built the same way: what it is doing, what it did, the result with citations, a card per output, and what to do next
**The system shall** build every reply of the assistant from the same five parts, in order: one line saying what Clavia is doing; a collapsible step list, "Worked on...", with each step's status and timing; the result in plain prose, with every claim carrying a small clause chip that jumps to that spot in the panel; one card per artifact the turn produced, with its icon, title, type, formats and an Open toggle; and a Suggestions list of between two and six follow-ups. A reply in a template flow (Describe, Upload, Extract, Edit with Chat) differs in two parts only, as the Templates request says: its step list is the design's "Reasoned over the results · …" line, which opens to the list (conv.template-drafting.r.working-steps-name-what-and-the-result), not "Worked on..."; and it carries up to three suggestions (conv.template-drafting.r.up-to-three-suggestions), or none rather than filler (conv.template-drafting.r.none-rather-than-filler).

```rule
id: chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts
ears: ubiquitous
uses: [chat-turn.f.steps, chat-turn.f.cites, chat-turn.f.artifact]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done, q.chat-turn-an-output-card-opens-and-closes-its-output, q.chat-turn-the-box-says-what-to-ask-next, q.chat-turn-the-conversation-scrolls-to-the-newest]
examples: [chat-turn.draw-a-reply.x.a-redline-reply-end-to-end]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "**Reply anatomy.** Every AI reply follows the same pattern:"
  - pm:request-2026-11-18-chat-prd.md "list of 2 to 6 follow-ups. Clicking one sends it as a user message."
  - pm:request-2026-11-26-templates.md "While Clavia works, its reply shows the steps it is taking (the design's "
  - pm:request-2026-11-26-templates.md "Up to three, under Clavia's reply, after a template is made and after each Edit with Chat change."
  - pm:request-2026-11-26-templates.md "changed only where this description says"
```

**The target, beside what is built.** The steps, the citations and the card are already fields of a
turn (chat-turn.f.steps, chat-turn.f.cites, chat-turn.f.artifact) and the rules around this one say
what they do today. What this rule adds is that the five are one shape, always in that order, and
that the suggestions are part of the reply rather than a thing some flows have — and that a
citation is not decoration: it jumps to the place in the panel the claim came from, which is the
first of the PRD's cross-cutting requirements.

#### chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run · A reply that is still running shows its steps as they run
**While** a reply is still running, **the system shall** show its "Worked on..." step list with the status of each step, so the person can see that work is going on and how far it has got.

```rule
id: chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run
ears: state
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done]
examples: [chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "step list with live status and timing"
```

#### chat-turn.draw-a-reply.r.a-reply-that-fails-says-so · A reply that fails says so in the conversation, and makes no card
**If** a reply fails part way, **then the system shall** say in the conversation that it did not finish and which step stopped, and **shall** draw no card for an output it did not make.

```rule
id: chat-turn.draw-a-reply.r.a-reply-that-fails-says-so
ears: unwanted
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-draw-a-reply-when-it-fails]
examples: [chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "**Reply anatomy.** Every AI reply follows the same pattern:"
```

#### chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs · A reply that made nothing says what it needs, with no card
**If** a reply has no result to show, **then the system shall** say what it needs to go on, and **shall** draw no card and no result, so an empty reply never looks like a finished one.

```rule
id: chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs
ears: unwanted
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-turn-draw-a-reply-with-no-result]
examples: [chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "**Reply anatomy.** Every AI reply follows the same pattern:"
```

## 3. Examples

```example
id: chat-turn.draw-a-reply.x.a-redline-reply-end-to-end
rules: [chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts]
case: outside
states: []
given:
  - a lawyer has sent an NDA and the NDA playbook
when: the reply comes back
then:
  - it opens with one line saying Clavia is redlining the NDA against the playbook
  - a collapsible "Worked on..." list shows reading the file, splitting it into clauses, checking the playbook positions and drafting the tracked changes, each with its status and how long it took
  - the result reads in prose, and each claim carries a clause chip that jumps to that clause in the panel
  - one card sits under it for the redline, with its mark, its title, its type and formats, and an Open toggle
  - between two and six suggestions follow, and pressing one sends it as the lawyer's own message
  - read back: reopening the conversation shows the same five parts in the same order, and the card still opens the same editor
proof: none
```

```example
id: chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails
rules: [chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run, chat-turn.draw-a-reply.r.a-reply-that-fails-says-so]
case: part-done
states: []
given:
  - a lawyer has sent an NDA and the NDA playbook
when: the reply runs, and its third step, checking the playbook positions, stops
then:
  - while it runs, the step list shows reading the file and splitting into clauses as done, and the third step as running
  - when it stops, the reply says it did not finish and that the playbook check stopped
  - no redline card is drawn
  - read back: reopening the conversation shows the same reply that did not finish, and no card
proof: none
```

```example
id: chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show
rules: [chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs]
case: empty-input
states: []
given:
  - a lawyer asks Clavia to summarise a contract and gives it none
when: the reply comes back
then:
  - the reply says it needs the contract, and offers no result and no card
  - read back: the conversation holds the reply and no card
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: a running reply is chat-turn.s.running, and its reach row is chat-thread.reach.running-turn.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.draw-a-reply.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.draw-a-reply.k.copy | copy | n/a: a reply is drawn, not copied as a record |
| chat-turn.draw-a-reply.k.outside | outside | n/a: drawing a reply sends nothing out |
| chat-turn.draw-a-reply.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.draw-a-reply.k.time | time | q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done |
| chat-turn.draw-a-reply.k.empty-input | empty-input | chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show |
| chat-turn.draw-a-reply.k.deleted-link | deleted-link | canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made |
| chat-turn.draw-a-reply.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
```question
id: q.chat-turn-draw-a-reply-when-it-fails
blocks: [chat-turn.draw-a-reply.r.a-reply-that-fails-says-so]
ask: The Chat PRD says how a finished reply looks, and nothing about a reply that fails part way, for example when a playbook check stops. What does the reply show?
options: [one line saying it did not finish and which step stopped, the step list with that step marked, no card, and a Try again follow-up (recommended); only the steps that finished, with no message; the platform's own error words]
recommended: one line saying it did not finish and which step stopped, the step list with that step marked, no card, and a Try again follow-up
default_if_no_answer: one line saying it did not finish and which step stopped, the step list with that step marked, no card, and a Try again follow-up
door: two-way
level: edge
who: product owner, Hitansh Chandra
status: open
answer: none
```

```question
id: q.chat-turn-draw-a-reply-with-no-result
blocks: [chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs]
ask: The Chat PRD says every reply has a result, cards and follow-ups. A reply can have nothing to show, for example when no contract was given, or a redline finds no change. What does it show?
options: [one line saying what it needs or that it found nothing, and no card; whether it still has follow-ups is q.chat-turn-every-reply-offers-follow-ups (recommended); the five parts always, with an empty result]
recommended: one line saying what it needs or that it found nothing, and no card; whether it still has follow-ups is q.chat-turn-every-reply-offers-follow-ups
default_if_no_answer: one line saying what it needs or that it found nothing, and no card; whether it still has follow-ups is q.chat-turn-every-reply-offers-follow-ups
door: two-way
level: edge
who: product owner, Hitansh Chandra
status: open
answer: none
```
