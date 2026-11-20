---
id: canvas.open-request
kind: action
thing: canvas
verb: domain
title: Open a request draft in the canvas
feature: feat.chat-canvas.scope.two-kinds
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.thread-screen.request-canvas, screen.bot-turn.artifact-card]
started_by: []
touches: [canvas.l.request-draft]
writes_fields: [canvas.f.kind, canvas.f.id, canvas.f.vi, canvas.f.route, canvas.f.from-list, canvas.f.expanded]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Open a request draft in the canvas

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-open-request.md](../../answers/canvas-open-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Puts a request that is being put together in the canvas beside the conversation that is putting it
together. Nobody clicks it the first time: a conversation whose id begins with `rq-ses-` opens its
own draft as the page draws, so the request is beside the chat from before the first turn. What the
panel then draws — the request's name, its fields as they fill in, and Submit — is part-4-requests'.

**Nothing can reach this today.** The only maker of an `rq-ses-` handle lost its caller in LB-99, so
the rules below describe a panel that is built, dispatched to and unreachable
(feat.chat-flows.scope.the-intake-flow-has-no-door). The page stays, because the code and the
dispatch are untouched and a caller is expected back; what is gone is the door in front of it.

## 2. Rules

#### canvas.open-request.r.a-request-conversation-opens-its-own-draft · A request's conversation puts the request beside itself, with nobody clicking anything
**When** a conversation whose id begins with `rq-ses-` is drawn, **the system shall** open the draft named by the rest of that id in the canvas for the conversation's own address, so the request is beside the conversation from before the first turn and the person sees what is being filled in as they talk.

```rule
id: canvas.open-request.r.a-request-conversation-opens-its-own-draft
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.route]
cases: []
states: [canvas.s.beside]
status: unknown
decision: none
questions: [q.canvas-open-request-no-screen-reaches-it]
examples: [canvas.open-request.x.a-request-conversation-opens-its-own-draft]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx "sits beside its conversation from the start"
  - fe:clavia/chat/ThreadScreen.tsx "threadId?.startsWith('rq-ses-') ? threadId.slice(7)"
  - fe:clavia/chat/ThreadScreen.tsx "if (draft) openArtifact(requestDraftArtifact(draft), { route: pathname })"
```

**Which draft is opened is read out of the conversation's own id, by cutting the first seven
characters off it.** The id prefix is the whole of the test; nothing asks the conversation what it is
about and nothing asks the draft which conversation it belongs to. Whether that is how a flow should
be chosen at all is a chat question and not a canvas one, and it is asked on the conversation's own
page.

#### canvas.open-request.r.never-full-screen-and-never-from-a-list · A request canvas always opens beside the conversation, never over it
**When** a request draft is opened in the canvas, **the system shall** put it beside the conversation and never over it, and **shall** mark it as not having come from a list — so a canvas that was full screen before is beside the conversation afterwards, and Close goes nowhere but away.

```rule
id: canvas.open-request.r.never-full-screen-and-never-from-a-list
ears: event
uses: [canvas.f.expanded, canvas.f.from-list]
cases: []
states: [canvas.s.beside]
status: unknown
decision: none
questions: [q.canvas-open-request-no-screen-reaches-it]
examples: [canvas.open-request.x.never-full-screen-and-never-from-a-list]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "{ route, full = false, fromList = false, published = false"
  - fe:clavia/chat/ThreadScreen.tsx "openArtifact(requestDraftArtifact(draft), { route: pathname })"
  - fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "onClick={() => setExpanded(!expanded)}"
```

Since the canvas has one open call for both kinds, this holds because no way of opening a request
asks for full screen or a list, so the call's own defaults apply.

The request panel does offer full screen once it is open — that is canvas.set-expanded — so this
rule is about the opening and not about what can be done afterwards. On a window of 1000 pixels or
less it makes no difference either way, because the canvas covers the conversation at that width
whatever this field says (canvas.r.on-a-narrow-window-it-covers-the-conversation).

#### canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here · Before the flow has worked out what the request is, the canvas says so
**While** the draft in the canvas has no request type worked out yet, **the system shall** show, in the canvas, that the request takes shape there and that the details fill in as the person talks, rather than an empty form or a blank column.

```rule
id: canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here
ears: state
uses: [canvas.f.kind, canvas.f.id]
cases: []
states: [canvas.s.beside]
status: unknown
decision: none
questions: [q.canvas-open-request-no-screen-reaches-it]
examples: [canvas.open-request.x.an-empty-draft-says-the-request-takes-shape-here]
proofs: []
sources:
  - fe:clavia/intake/RequestArtifact.tsx "if (!d.type)"
  - fe:clavia/intake/RequestArtifact.tsx "Your request takes shape here"
  - fe:clavia/intake/RequestArtifact.tsx "As you talk, the details fill in"
```

**This is the one piece of what is inside a request canvas that part-1 writes, and the reason is
when it is shown.** The canvas opens before the first turn, so for the whole of the first exchange
there is nothing in the draft to draw, and what the person sees of the canvas is this and nothing
else. Everything after it — which fields appear, in what order, and what Submit does — is
part-4-requests'.

#### canvas.open-request.r.building-the-request-shows-the-working-card · While Clavia reads the first message, the canvas shows the working card instead of the empty draft
**While** the draft beside a Submit with AI chat has no request type yet and Clavia is answering, **the system shall** show the working card in the centre of the canvas, both ways, in place of the empty draft: Building your request, with From your message to legal under it, then Reading what you need, Working out the request type, with no word after it, and Checking what legal needs; **when** the answer ends, it **shall** show the draft the answer made, or the empty draft again when it made none.

```rule
id: canvas.open-request.r.building-the-request-shows-the-working-card
ears: state
uses: [canvas.f.kind, canvas.f.id]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.working-card-which-waits, q.canvas-open-request-building-card-layout]
examples: [canvas.open-request.x.the-first-message-builds-the-request]
proofs: []
sources:
  - pm:answers.md "1> all"
  - pm:answers.md "should come in the centre of the request modal"
  - pm:answers.md "remove the word read"
  - proto:src/intake-ai.js "title: 'Building your request', sub: 'From your message to legal',"
  - fe:clavia/shared/waitCards.ts "title: 'Building your request',"
  - fe:clavia/shared/waitCards.ts "{ label: 'Working out the request type', meta: type || undefined },"
  - fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "if ((!view || view.state === 'empty') && building) return <BuildCard />"
```

**Built 2026-11-11 (LB-559).** Nothing tells the app how far the agent has got, so the card paces
itself at the prototype's 0.9 s and holds Checking what legal needs until the reply is over; after
8 s it adds Still working. This usually takes a few seconds. The card has no red step: a reply that fails is the
chat's own error, in the chat, and the canvas goes back to the empty draft when it ends. The
prototype's counterparty lookup card, Looking up <company>, has no card here: the agent looks the company up inside its own answer, so the app sees no wait of
its own for it. Not built (ours: no-code-yet), under legal-request.r.every-wait-shows-the-working-card.

**Changed 2026-11-12 (LB-610).** Hitansh Chandra asked for the card in the centre of the request
panel, where it sat 10vh from the top, and for no "read" after Working out the request type. The
prototype still draws both the old way; the PM's answer is the reference (dec.2026-10-27.pm-is-the-reference).
The Sending … to legal card shares the same place in the canvas, so it is centred too.

## 3. Examples

```example
id: canvas.open-request.x.the-first-message-builds-the-request
rules: [canvas.open-request.r.building-the-request-shows-the-working-card]
case: n/a: a state the canvas is in, not a case
states: [canvas.s.beside]
given:
  - Grace opens Submit with AI, and the canvas beside it says Your request takes shape here
when: Grace sends I need an NDA with Acme, and Clavia answers
then:
  - while Clavia answers, the canvas shows the working card, Building your request, with From your message to legal under it
  - the card sits in the centre of the canvas, as far from its top as from its bottom
  - Reading what you need ticks, then Working out the request type ticks with no word after it, and Checking what legal needs turns until the answer ends
  - when the answer ends the canvas shows the draft it made, or Your request takes shape here again if it made none
  - read back: the chat beside it holds Clavia's answer, and the canvas shows no working card once it is in
proof: none
```

```example
id: canvas.open-request.x.a-request-conversation-opens-its-own-draft
rules: [canvas.open-request.r.a-request-conversation-opens-its-own-draft]
case: outside
states: [canvas.s.beside]
given:
  - draft D1 exists with a conversation `rq-ses-D1` against it, which only the maker LB-99 left with no caller can produce (feat.chat-flows.scope.the-intake-flow-has-no-door)
when: the conversation opens
then:
  - D1 is in the canvas beside the conversation before Ana has typed anything
  - nothing Ana clicked opened it: the conversation's own id is what chose the draft
  - read back: going to another page and pressing Back to `rq-ses-D1` puts D1 beside the conversation again, with nobody clicking
proof: none
```

```example
id: canvas.open-request.x.never-full-screen-and-never-from-a-list
rules: [canvas.open-request.r.never-full-screen-and-never-from-a-list]
case: outside
states: [canvas.s.beside]
given:
  - Ana has playbook PB-1 full screen in the canvas, opened from the Playbooks list
when: Ana moves to a request conversation `rq-ses-D1`
then:
  - the canvas is beside the conversation, not over it
  - Close on it simply closes, rather than going back to the Playbooks list the playbook came from
  - read back: the control on D1's header reads Full screen, not Exit full screen
proof: none
```

```example
id: canvas.open-request.x.an-empty-draft-says-the-request-takes-shape-here
rules: [canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here]
case: outside
states: [canvas.s.beside]
given:
  - draft D1 has just been made and nothing about it is known yet
when: its conversation opens and Ana reads the canvas before typing
then:
  - the canvas says the request takes shape there, and that the details fill in as she talks
  - no field, no form and no Submit of any use is shown, because there is nothing in the draft to show
  - read back: leaving the conversation and coming back to it before typing shows the same words in the canvas
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| canvas.open-request~canvas.l.request-draft | canvas.l.request-draft | keep | nothing happens to the draft: the canvas writes its id into the browser's memory and the panel reads the draft out of the store the conversation is already writing. A draft that is not in that store leaves the canvas open with the id in it and the panel saying the draft is gone | canvas.r.the-frame-never-checks-what-it-points-at | today | see canvas.r.the-frame-never-checks-what-it-points-at |

## 5. People part way through
None: the canvas has no part-way state and reaches none, so opening a request in it starts and ends
nobody's wait. The waiting a request puts the person who asked in belongs to part-4-requests, and
this action reaches no field of it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.open-request.k.same-time | same-time | canvas.r.one-at-a-time |
| canvas.open-request.k.copy | copy | n/a: a canvas is never copied, and a draft is never copied either; nothing writes a second draft from an existing one |
| canvas.open-request.k.outside | outside | canvas.open-request.x.a-request-conversation-opens-its-own-draft |
| canvas.open-request.k.who-may | who-may | canvas.r.who-may |
| canvas.open-request.k.time | time | n/a: the canvas opens as the page draws and nothing about it is timed |
| canvas.open-request.k.changed-while-open | changed-while-open | n/a: a request draft lives in a browser store with no persist and one writer per visit, the intake flow in the conversation beside it, and the frame keeps only the handle (canvas.r.the-frame-never-checks-what-it-points-at) — so there is no second writer anywhere outside this page that could change the draft under an open canvas, and no stored row for one to change. This is where the request canvas parts company with the playbook canvas beside it, whose panel hands a real record to a real editor (canvas.open-playbook.k.changed-while-open). Nothing can start this action at all since LB-99, which is feat.chat-flows.scope.the-intake-flow-has-no-door |
| canvas.open-request.k.input-while-busy | input-while-busy | n/a: nothing leaves the browser on either side of this one. The request panel imports two zustand stores and no data hook (`fe:clavia/intake/RequestArtifact.tsx "const st = useDraftStore((s) => s.drafts[draftId])"`), the open itself is one write of the frame, and the conversation it sits beside calls no model (`fe:clavia/chat/chatStore.ts "There is no model behind this"`) — so there is no call to be busy during. What a person does while a turn is playing out on its display timer is the conversation's, under chat-thread.ask.r.one-typed-message-at-a-time |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-request.t.empty | screen.thread-screen.request-canvas | Your request takes shape here. As you talk, the details fill in: who it is with, the deal, the dates, and what legal still needs. | true of the flow, and it is what the person sees for the whole of the first exchange because the canvas opens before the first turn. What it does not say is that none of it is stored: the draft and the conversation both live in the browser, so a reload loses the request that was taking shape and nothing says so | canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here | no |
| canvas.open-request.t.gone | screen.thread-screen.request-canvas | This request draft is gone. | true, and the only thing shown: the canvas stays open with the draft's id in it. After a reload this is what a request conversation's own address draws, because the conversation and the draft went together and only the address survived | canvas.r.the-frame-never-checks-what-it-points-at | yes |
| canvas.open-request.t.card | screen.bot-turn.artifact-card | \<the request's name\>, under Request | the card's address is the conversation it is already in, so clicking it opens the same draft on the same page that the conversation already opened for itself — a second way to the canvas that cannot reach a different one. It is the only one of the five card kinds whose card never leaves the conversation | canvas.open-request.r.a-request-conversation-opens-its-own-draft | yes |

## 8. Open questions
```question
id: q.canvas-open-request-building-card-layout
blocks: [canvas.open-request.r.building-the-request-shows-the-working-card]
ask: Building your request sits 10vh from the top of the request panel, and Working out the request type shows read until a type is known. Keep both, as the prototype draws them? (LB-610)
options: [centre the card and show no word after the step (recommended); keep the prototype's place and its read]
recommended: centre the card and show no word after the step
default_if_no_answer: centre the card and show no word after the step
door: two-way
who: the PM team, Hitansh Chandra
status: answered
answer: the first option — pm:answers.md "should come in the centre of the request modal" and pm:answers.md "remove the word read". Hitansh Chandra on Atlas LB-610, 2026-11-12. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.canvas-open-request-no-screen-reaches-it
blocks: [canvas.open-request.r.a-request-conversation-opens-its-own-draft, canvas.open-request.r.never-full-screen-and-never-from-a-list, canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version, canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here]
ask: These 4 rules say what a request canvas does: three when a conversation with an `rq-ses-` handle opens, and canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version, which is about a version set on a request canvas. Nothing hands out such a handle since LB-99, and this page says nothing can reach it today. So no proof row can test them. Should they stay in the book's target?
options: [take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them | keep them as the target, and name the screen that opens a request conversation again | keep them unknown until a screen opens a request conversation again]
recommended: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them
default_if_no_answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them
door: two-way
level: edge
who: [product]
status: open
answer: none
```

One more open question is this page's own: q.canvas-open-request-no-screen-reaches-it asks whether the
four rules nothing reaches stay in the target. Nothing else of its own. What reaches this page is asked elsewhere: q.chat-is-not-stored decides whether a
draft and its conversation survive a reload at all, and q.chat-three-card-kinds-leave-the-chat
decides what the other four card kinds do, both named on the pages that ask them.
