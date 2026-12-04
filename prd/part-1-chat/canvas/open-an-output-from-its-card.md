---
id: canvas.open-an-output-from-its-card
kind: action
thing: canvas
verb: domain
title: Press an output card under a reply to open its output beside the chat
feature: feat.chat-canvas.scope.output-card
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.bot-turn.output-card]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.a-card-never-names-a-thing-that-was-not-made -> canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made, canvas.r.the-panel-is-one-of-six-surfaces -> canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces, chat-turn.r.a-memo-or-an-issues-list-carries-its-redline -> canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline, canvas.x.no-card-for-a-doc-that-was-never-made -> canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made, chat-turn.x.an-issue-is-traced-back-to-its-change -> canvas.open-an-output-from-its-card.x.an-issue-is-traced-back-to-its-change]
---

# Press an output card under a reply to open its output beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-open-an-output-from-its-card.md](../../answers/canvas-open-an-output-from-its-card.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Each output a reply made has one card under the reply: its icon, title, type and formats, and an Open or Close toggle. A press opens that output in the panel. The deal review pack's reply has a card for each of its outputs. A memo and an issues list also carry a redline card.

## 2. Rules

#### canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made · A card names only a thing that exists, and the agent makes none up
**The system shall** draw an artifact card only for a thing it has really made or really found, with an id that resolves, and **shall not** draw one for a kind it cannot open, for a thing it did not make, or for a name it invented, so a card the chat shows is always something the person can go to.

```rule
id: canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-three-card-kinds-leave-the-chat, q.canvas-which-card-kinds-open-beside-the-conversation]
examples: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made]
proofs: []
sources:
  - pm:answers.md "make the agent hallucination proof"
```

**Where this came from, and what it leaves.** Asked which of the five card kinds should open in the
canvas, the PM did not choose among them: she said "make the agent hallucination proof". The part
of the question that is about a card for a **doc**, declared in the kinds and never produced, is
what she answered — a card must point at something real, and the agent may not name one it did not
make. **Which kinds open beside the conversation and which navigate away she did not settle**, so
the template and the contract still leave the conversation and the canvas with it, and that half is
asked again as q.canvas-which-card-kinds-open-beside-the-conversation.

#### canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces · The panel beside the chat is one of six surfaces, and every flow ends in one of them
**The system shall** open, beside a conversation, one of six panels and no other — a document editor, a table, a deck, an email, a calendar or an actionables inbox — so every flow ends the same way: a short answer in the chat, a card for each output, and the output itself open on the right, ready to edit, export, send or tag.

```rule
id: canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-what-context-shows-for-each-kind, q.canvas-the-deck-pages-and-keys, q.canvas-the-email-panel-fields-and-copy, q.canvas-what-an-email-a-job-drafts-holds, q.canvas-a-toast-says-what-a-press-did]
examples: [canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor, canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "**Right-panel surfaces.** Six surfaces cover all 16 flows."
  - pm:request-2026-11-18-chat-prd.md "Every flow ends the same way: a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag."
```

**This is the target and none of it is built**, which is the PM's own ruling of 2026-11-18: her
Chat PRD is what is wanted, and the pages already here stay as what is built. The table, the deck, the
email and the pack's memo are now each made by an action of chat-turn, as the platform's own artifacts
(dec.2026-11-19.chat-outputs-are-platform-artifacts), and so are a contract summary and a memo on a document; what each panel lets a person do is on that page. Today the column
holds a playbook or a request (canvas.f.kind), neither of which is one of the six; the six are on
[kinds-panel-surface.md](../kinds-panel-surface.md), all reading planned. Nothing on this page is
withdrawn on the strength of that, and a reader who wants today should read the rules around this
one rather than this one.

#### canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline · A memo and an issues list each carry a redline card, so every point can be traced to the change behind it
**When** a memo or an issues list is made from a document, **the system shall** put a redline card beside it, so every issue named can be followed back to the tracked change it came from.

```rule
id: canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline
ears: event
uses: [chat-turn.f.artifact]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.open-an-output-from-its-card.x.an-issue-is-traced-back-to-its-change]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change."
```

#### canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output · A press on an output card opens that card's own output, however many a conversation holds
**When** a person presses an output card under a reply, **the system shall** open that card's own output in the panel, even when the conversation holds several documents and outputs, so every card always leads to the same thing.

```rule
id: canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-an-output-card-opens-and-closes-its-output]
examples: [canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "4. Multi-document threads: one conversation can hold several documents and artifacts; each card reopens its own."
```

## 3. Examples

```example
id: canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made
rules: [canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made]
case: who-may
states: []
given:
  - a person asks Clavia in a chat to summarise a contract it has not been given
when: the turn comes back
then:
  - no artifact card is drawn: there is no doc, so there is nothing to name
  - the turn says what it needs instead, and the person gives it
  - read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist
proof: none
```

```example
id: canvas.open-an-output-from-its-card.x.an-issue-is-traced-back-to-its-change
rules: [canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline]
case: outside
states: []
given:
  - an issues list made from a reviewed NDA
when: the lawyer wants to see the wording behind the third issue
then:
  - the redline card sits beside the issues list and opens the review
  - the third issue leads to the tracked change it was drawn from
  - read back: every row of the table can be followed to a change in the redline, and none of them stands on nothing
proof: none
```

```example
id: canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own
rules: [canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output, canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces]
case: outside
states: []
given:
  - the deal review pack has been built from the Northwind redline, so its reply has four cards: the memo, the issues table, the deck and the email
when: the lawyer presses the deck card, then the table card, then the deck card again
then:
  - the deck opens in the panel, then the table takes its place, then the same deck opens again
  - each card shows its icon, title, type and formats, and Close while its own output is open
  - read back: the memo card still opens the memo, and the conversation holds the same four cards
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.open-an-output-from-its-card.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.open-an-output-from-its-card.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.open-an-output-from-its-card.k.outside | outside | n/a: it acts inside the app and sends nothing out |
| canvas.open-an-output-from-its-card.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.open-an-output-from-its-card.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.open-an-output-from-its-card.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| canvas.open-an-output-from-its-card.k.deleted-link | deleted-link | q.chat-turn-where-an-output-is-kept |
| canvas.open-an-output-from-its-card.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| canvas.open-an-output-from-its-card.k.input-while-busy | input-while-busy | n/a: a press only opens an output; a second press on another card opens that one |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.
