---
id: chat-turn.show-an-output-beside-the-chat
kind: action
thing: chat-turn
verb: domain
title: Show an output beside the chat, in the platform's viewer inside Clavia's own chat
feature: feat.chat-flows.scope.foundation-show-beside-the-chat
who_may: [actor.clavia]
started_from: []
started_by: [chat-turn.build-a-table, chat-turn.build-a-deck, chat-turn.write-a-document, chat-turn.draft-an-email]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Show an output beside the chat, in the platform's viewer inside Clavia's own chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-show-an-output-beside-the-chat.md](../../answers/chat-turn-show-an-output-beside-the-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A table, a deck, a document or an email opens on the right of the conversation.
When each one opens is its own page's rule: the pack opens its memo by itself, and the other three wait
for their cards (chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor,
chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer). The output is
the platform's own record, so the platform's own viewer shows it. The app already wraps that viewer
(fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"), and no
screen uses the wrapper yet. This action is the one piece of work that puts it on Clavia's chat screen and
makes sure the agent's capability that shows an output is on. It has one check per viewer: the document, the
table, the deck and the email (section 3). How the chat and the panel share the width is
canvas.lay-out-the-chat-and-the-panel. Each output action says when it opens and
what its own viewer does; this action is only the place and the viewer.

Today a card opens beside the chat only for a playbook or a request (chat-turn.c.card-opens-beside-the-chat).
The calendar and the inbox are not platform artifacts, so they are not shown this way: what they are built
as is q.chat-turn-calendar-and-inbox-are-built-as.

## 2. Rules

#### chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output · The agent has the capability that shows an output beside the chat switched on
**The system shall** switch on, on the Clavia agent, the platform's capability that shows an output beside the chat, so each output a reply builds can be opened from its card.

```rule
id: chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-19.chat-outputs-are-platform-artifacts
questions: []
examples: [chat-turn.show-an-output-beside-the-chat.x.the-pack-opens-its-memo-beside-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards."
```

**It may be on already.** The agent's export in this repo, version 124, does not list it among the
capabilities that are on (chat-turn.conflict.the-agent-has-one-of-the-four-output-tools). Engineering's
research of the live agent says it is on. So the work may only be to check the live agent and
save its export to `backend/`.

#### chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat · An output that opens beside the chat opens in the platform's viewer, on the right of Clavia's own chat
**When** an output opens beside the chat, **the system shall** show it in the platform's one-output viewer, on the right of Clavia's own conversation, by the output's record id, with a close button that gives the conversation its full width back. When each output opens, and from which card, is its own page's rule.

```rule
id: chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.an-output-lives-and-dies-with-its-conversation
questions: [q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.show-an-output-beside-the-chat.x.the-pack-opens-its-memo-beside-the-chat, chat-turn.show-an-output-beside-the-chat.x.the-document-viewer, chat-turn.show-an-output-beside-the-chat.x.the-table-viewer, chat-turn.show-an-output-beside-the-chat.x.the-deck-viewer, chat-turn.show-an-output-beside-the-chat.x.the-email-viewer]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag."
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
```

## 3. Examples

```example
id: chat-turn.show-an-output-beside-the-chat.x.the-pack-opens-its-memo-beside-the-chat
rules: [chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output, chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat]
case: outside
states: []
given:
  - a redline with nine changes, and the Clavia agent saved with the capability that shows an output switched on
when: Ana asks for the deal review pack
then:
  - the memo opens by itself on the right of Ana's conversation, in the platform's viewer, and the conversation stays on the left
  - Ana closes it, then presses the deck's card, and the deck opens in the same place
  - read back: the open viewer shows the deck by the record id its card holds
proof: none
```

```example
id: chat-turn.show-an-output-beside-the-chat.x.the-document-viewer
rules: [chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat]
case: outside
states: []
given:
  - a memo the pack wrote, saved as a platform record, with its card under the reply
when: Ana presses its card
then:
  - the memo opens in the platform's document viewer, on the right of the conversation, and Ana can read and edit it there
  - the conversation stays on the left, and Close gives it the full width back
  - read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record
proof: none
```

```example
id: chat-turn.show-an-output-beside-the-chat.x.the-table-viewer
rules: [chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat]
case: outside
states: []
given:
  - the pack's issues table, saved as a platform record, with its card under the reply
when: Ana presses its card
then:
  - the table opens in the platform's table viewer, with its rows and columns
  - the conversation stays on the left, and Close gives it the full width back
  - read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record
proof: none
```

```example
id: chat-turn.show-an-output-beside-the-chat.x.the-deck-viewer
rules: [chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat]
case: outside
states: []
given:
  - the pack's five-slide deck, saved as a platform record, with its card under the reply
when: Ana presses its card
then:
  - the deck opens in the platform's deck viewer, one slide at a time, with its slides to page through
  - the conversation stays on the left, and Close gives it the full width back
  - read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record
proof: none
```

```example
id: chat-turn.show-an-output-beside-the-chat.x.the-email-viewer
rules: [chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat]
case: outside
states: []
given:
  - the pack's email to Northwind, saved as a platform record, with its card under the reply
when: Ana presses its card
then:
  - the email draft opens in the platform's email viewer, with its To, Subject and body
  - the conversation stays on the left, and Close gives it the full width back
  - read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The output is a platform record, and the card that opens it is the
reply's own (chat-turn.f.artifact).

## 5. People part way through
None: an output opens once its reply is done. A reply still running (chat-turn.s.running) has no card yet,
and its reach row is chat-thread.reach.running-turn.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.show-an-output-beside-the-chat.k.same-time | same-time | chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat |
| chat-turn.show-an-output-beside-the-chat.k.copy | copy | n/a: nothing is stored, so nothing is copied |
| chat-turn.show-an-output-beside-the-chat.k.outside | outside | n/a: it shows a record of the platform inside the app, and sends nothing out |
| chat-turn.show-an-output-beside-the-chat.k.who-may | who-may | q.chat-turn-where-an-output-is-kept |
| chat-turn.show-an-output-beside-the-chat.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.show-an-output-beside-the-chat.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-turn.show-an-output-beside-the-chat.k.deleted-link | deleted-link | q.chat-turn-where-an-output-is-kept |
| chat-turn.show-an-output-beside-the-chat.k.server-check | server-check | q.chat-turn-where-an-output-is-kept |
| chat-turn.show-an-output-beside-the-chat.k.read-cap | read-cap | n/a: it reads one record by its id |

## 7. Screen text that must match
None: the viewer's words and controls are the platform's.

## 8. Open questions

```question
id: q.chat-turn-which-chat-shows-the-outputs
blocks: [chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat]
ask: The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build?
options: [keep Clavia's own chat, and show each output beside it with the platform's one-output viewer | use the platform's own chat, with its canvas]
recommended: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer
default_if_no_answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer
door: two-way
level: edge
who: the developers, Saumya Pandey
status: open
answer: none
```
