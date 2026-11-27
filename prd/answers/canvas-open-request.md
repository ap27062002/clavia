---
id: book.answer-canvas-open-request
kind: generated
title: What happens when someone does this: Open a request draft in the canvas
status: generated
---

# What happens when: Open a request draft in the canvas

Action `canvas.open-request`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/open-request.md](../part-1-chat/canvas/open-request.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the carded thing's name, with a line under it" on One reply (at most one per reply, under the words, except in a template flow, where a reply carries one card for each template made (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); a template card reads the template's name, Template · Draft and Open (ours: the template card is not built)); "Open <the thing's name> (the aria-label)" on One conversation (the header, and only while this conversation has carded something); "no words: nobody presses it" on One conversation (`event: auto`. It runs when a conversation whose handle begins rq-ses- is opened); the Request kind on Canvas kinds; the a request being put together, opened beside the conversation kind on What a card under a reply leads to.
- **Where the code starts it:** `screen.thread-screen.request-canvas`, `screen.bot-turn.artifact-card`.
- **Its own rules:** 4 (1 decided, 3 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.request-draft → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Puts a request that is being put together in the canvas beside the conversation that is putting it
together. Nobody clicks it the first time: a conversation whose id begins with `rq-ses-` opens its
own draft as the page draws, so the request is beside the chat from before the first turn. What the
panel then draws — the request's name, its fields as they fill in, and Submit — is part-4-requests'.

**Nothing can reach this today.** The only maker of an `rq-ses-` handle lost its caller in LB-99, so
the rules below describe a panel that is built, dispatched to and unreachable
(feat.chat-flows.scope.the-intake-flow-has-no-door). The page stays, because the code and the
dispatch are untouched and a caller is expected back; what is gone is the door in front of it.

(from [part-1-chat/canvas/open-request.md](../part-1-chat/canvas/open-request.md))

## 2. Rules it follows

#### canvas.open-request.r.a-request-conversation-opens-its-own-draft · A request's conversation puts the request beside itself, with nobody clicking anything
**When** a conversation whose id begins with `rq-ses-` is drawn, **the system shall** open the draft named by the rest of that id in the canvas for the conversation's own address, so the request is beside the conversation from before the first turn and the person sees what is being filled in as they talk.
- Status: unknown; open: q.canvas-open-request-no-screen-reaches-it.
- Example canvas.open-request.x.a-request-conversation-opens-its-own-draft: Given draft D1 exists with a conversation `rq-ses-D1` against it, which only the maker LB-99 left with no caller can produce (feat.chat-flows.scope.the-intake-flow-has-no-door). When the conversation opens. Then D1 is in the canvas beside the conversation before Ana has typed anything; nothing Ana clicked opened it: the conversation's own id is what chose the draft; read back: going to another page and pressing Back to `rq-ses-D1` puts D1 beside the conversation again, with nobody clicking.

#### canvas.open-request.r.never-full-screen-and-never-from-a-list · A request canvas always opens beside the conversation, never over it
**When** a request draft is opened in the canvas, **the system shall** put it beside the conversation and never over it, and **shall** mark it as not having come from a list — so a canvas that was full screen before is beside the conversation afterwards, and Close goes nowhere but away.
- Status: unknown; open: q.canvas-open-request-no-screen-reaches-it.
- Example canvas.open-request.x.never-full-screen-and-never-from-a-list: Given Ana has playbook PB-1 full screen in the canvas, opened from the Playbooks list. When Ana moves to a request conversation `rq-ses-D1`. Then the canvas is beside the conversation, not over it; Close on it simply closes, rather than going back to the Playbooks list the playbook came from; read back: the control on D1's header reads Full screen, not Exit full screen.

#### canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here · Before the flow has worked out what the request is, the canvas says so
**While** the draft in the canvas has no request type worked out yet, **the system shall** show, in the canvas, that the request takes shape there and that the details fill in as the person talks, rather than an empty form or a blank column.
- Status: unknown; open: q.canvas-open-request-no-screen-reaches-it.
- Example canvas.open-request.x.an-empty-draft-says-the-request-takes-shape-here: Given draft D1 has just been made and nothing about it is known yet. When its conversation opens and Ana reads the canvas before typing. Then the canvas says the request takes shape there, and that the details fill in as she talks; no field, no form and no Submit of any use is shown, because there is nothing in the draft to show; read back: leaving the conversation and coming back to it before typing shows the same words in the canvas.

#### canvas.open-request.r.building-the-request-shows-the-working-card · While Clavia reads the first message, the canvas shows the working card instead of the empty draft
**While** the draft beside a Submit with AI chat has no request type yet and Clavia is answering, **the system shall** show the working card in the centre of the canvas, both ways, in place of the empty draft: Building your request, with From your message to legal under it, then Reading what you need, Working out the request type, with no word after it, and Checking what legal needs; **when** the answer ends, it **shall** show the draft the answer made, or the empty draft again when it made none.
- Status: decided; answered: q.working-card-which-waits, q.canvas-open-request-building-card-layout.
- Example canvas.open-request.x.the-first-message-builds-the-request: Given Grace opens Submit with AI, and the canvas beside it says Your request takes shape here. When Grace sends I need an NDA with Acme, and Clavia answers. Then while Clavia answers, the canvas shows the working card, Building your request, with From your message to legal under it; the card sits in the centre of the canvas, as far from its top as from its bottom; Reading what you need ticks, then Working out the request type ticks with no word after it, and Checking what legal needs turns until the answer ends; when the answer ends the canvas shows the draft it made, or Your request takes shape here again if it made none; read back: the chat beside it holds Clavia's answer, and the canvas shows no working card once it is in.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.request-draft** (canvas → n/a: a request draft, which is a row of `useDraftStore` in the browser's memory and not a stored record at all; the request it becomes is part-4-requests'): **keep**. Nothing happens to the draft: the canvas writes its id into the browser's memory and the panel reads the draft out of the store the conversation is already writing. A draft that is not in that store leaves the canvas open with the id in it and the panel saying the draft is gone.
  - Rule [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) (today): **When** the canvas is opened for something, **the system shall** keep what it needs to draw a frame — its kind, its handle, the version being read, the page it was opened for, whether it came from a list and whether it came from a playbook's link — and **shall not** check that a record with that handle exists or that the person may read it; the panel asks for the record when it draws, and says on screen which of a failed read, a read still running, a record that is not there, or a record this person may not see it got.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Request (kind.canvas.request): the Request kind on Canvas kinds. Home: [kind.canvas.request](../part-1-chat/kinds-canvas.md).
- a request being put together, opened beside the conversation (kind.chat-artifact.request): the a request being put together, opened beside the conversation kind on What a card under a reply leads to. Home: [kind.chat-artifact.request](../part-1-chat/kinds-chat-artifact.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.request-draft: Request (kind.canvas.request).

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: n/a, a request draft lives in a browser store with no persist and one writer per visit, the intake flow in the conversation beside it, and the frame keeps only the handle (canvas.r.the-frame-never-checks-what-it-points-at) — so there is no second writer anywhere outside this page that could change the draft under an open canvas, and no stored row for one to change. This is where the request canvas parts company with the playbook canvas beside it, whose panel hands a real record to a real editor (canvas.open-playbook.k.changed-while-open). Nothing can start this action at all since LB-99, which is feat.chat-flows.scope.the-intake-flow-has-no-door.
- **copy**: n/a, a canvas is never copied, and a draft is never copied either; nothing writes a second draft from an existing one.
- **input-while-busy**: n/a, nothing leaves the browser on either side of this one. The request panel imports two zustand stores and no data hook (`fe:clavia/intake/RequestArtifact.tsx "const st = useDraftStore((s) => s.drafts[draftId])"`), the open itself is one write of the frame, and the conversation it sits beside calls no model (`fe:clavia/chat/chatStore.ts "There is no model behind this"`) — so there is no call to be busy during. What a person does while a turn is playing out on its display timer is the conversation's, under chat-thread.ask.r.one-typed-message-at-a-time.
- **outside**: [canvas.open-request.x.a-request-conversation-opens-its-own-draft](../part-1-chat/canvas/open-request.md). Given draft D1 exists with a conversation `rq-ses-D1` against it, which only the maker LB-99 left with no caller can produce (feat.chat-flows.scope.the-intake-flow-has-no-door). When the conversation opens. Then D1 is in the canvas beside the conversation before Ana has typed anything; nothing Ana clicked opened it: the conversation's own id is what chose the draft; read back: going to another page and pressing Back to `rq-ses-D1` puts D1 beside the conversation again, with nobody clicking.
- **same-time**: [canvas.r.one-at-a-time](../part-1-chat/canvas/00-about.md) · One thing in the canvas, and opening another replaces it (today).
- **time**: n/a, the canvas opens as the page draws and nothing about it is timed.
- **who-may**: [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 8. Where the screen says something else

- screen.thread-screen.request-canvas shows: Your request takes shape here. As you talk, the details fill in: who it is with, the deal, the dates, and what legal still needs.. What really happens: true of the flow, and it is what the person sees for the whole of the first exchange because the canvas opens before the first turn. What it does not say is that none of it is stored: the draft and the conversation both live in the browser, so a reload loses the request that was taking shape and nothing says so (rule [canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here](../part-1-chat/canvas/open-request.md)).

## 9. Rules on other pages that decide part of this

- [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) · The frame keeps a handle, not a record (today).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.r.one-at-a-time](../part-1-chat/canvas/00-about.md) · One thing in the canvas, and opening another replaces it (today).
- [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 10. Open questions on the way

- [q.canvas-open-request-building-card-layout](../part-1-chat/canvas/open-request.md) (two-way door, answered): Building your request sits 10vh from the top of the request panel, and Working out the request type shows read until a type is known. Keep both, as the prototype draws them? (LB-610) If no answer: centre the card and show no word after the step.
- [q.canvas-open-request-no-screen-reaches-it](../part-1-chat/canvas/open-request.md) (two-way door, open): These 4 rules say what a request canvas does: three when a conversation with an `rq-ses-` handle opens, and canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version, which is about a version set on a request canvas. Nothing hands out such a handle since LB-99, and this page says nothing can reach it today. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.working-card-which-waits](../part-4-requests/legal-request/00-about.md) (two-way door, answered): The prototype also draws the working card on these waits — the upload of their paper, a document or a new version; send for signature; ask for an approval; the AI summary's first read; email into a request; and Submit with AI (build, counterparty lookup, standard NDA, submit). Which should the app get? (LB-559) If no answer: all of them.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
