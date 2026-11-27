---
id: book.answer-chat-turn-draw-a-reply
kind: generated
title: What happens when someone does this: Draw an agent reply in the chat: what Clavia is doing, its steps, the result with clause chips, a card per output, and follow-ups
status: generated
---

# What happens when: Draw an agent reply in the chat: what Clavia is doing, its steps, the result with clause chips, a card per output, and follow-ups

Action `chat-turn.draw-a-reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/draw-a-reply.md](../part-1-chat/chat-turn/draw-a-reply.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 4 (1 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

Every reply of the agent is drawn the same way, in five parts. While it runs, its steps show as they run. A reply that fails, or that has nothing to show, says so and draws no card. Each part a person presses has its own action: a clause chip (canvas.open-the-clause-a-chip-cites), an output card (canvas.open-an-output-from-its-card) and a follow-up (chat-turn.press-a-suggestion).

(from [part-1-chat/chat-turn/draw-a-reply.md](../part-1-chat/chat-turn/draw-a-reply.md))

## 2. Rules it follows

#### chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts · Every reply is built the same way: what it is doing, what it did, the result with citations, a card per output, and what to do next
**The system shall** build every reply of the assistant from the same five parts, in order: one line saying what Clavia is doing; a collapsible step list, "Worked on...", with each step's status and timing; the result in plain prose, with every claim carrying a small clause chip that jumps to that spot in the panel; one card per artifact the turn produced, with its icon, title, type, formats and an Open toggle; and a Suggestions list of between two and six follow-ups. A reply in a template flow (Describe, Upload, Extract, Edit with Chat) differs in two parts only, as the Templates request says: its step list is the design's "Reasoned over the results · …" line, which opens to the list (conv.template-drafting.r.working-steps-name-what-and-the-result), not "Worked on..."; and it carries up to three suggestions (conv.template-drafting.r.up-to-three-suggestions), or none rather than filler (conv.template-drafting.r.none-rather-than-filler).
- Status: decided; open: q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done, q.chat-turn-an-output-card-opens-and-closes-its-output, q.chat-turn-the-box-says-what-to-ask-next, q.chat-turn-the-conversation-scrolls-to-the-newest.
- Example chat-turn.draw-a-reply.x.a-redline-reply-end-to-end: Given a lawyer has sent an NDA and the NDA playbook. When the reply comes back. Then it opens with one line saying Clavia is redlining the NDA against the playbook; a collapsible "Worked on..." list shows reading the file, splitting it into clauses, checking the playbook positions and drafting the tracked changes, each with its status and how long it took; the result reads in prose, and each claim carries a clause chip that jumps to that clause in the panel; one card sits under it for the redline, with its mark, its title, its type and formats, and an Open toggle; between two and six suggestions follow, and pressing one sends it as the lawyer's own message; read back: reopening the conversation shows the same five parts in the same order, and the card still opens the same editor.

#### chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run · A reply that is still running shows its steps as they run
**While** a reply is still running, **the system shall** show its "Worked on..." step list with the status of each step, so the person can see that work is going on and how far it has got.
- Status: unknown; open: q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done.
- Example chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails: Given a lawyer has sent an NDA and the NDA playbook. When the reply runs, and its third step, checking the playbook positions, stops. Then while it runs, the step list shows reading the file and splitting into clauses as done, and the third step as running; when it stops, the reply says it did not finish and that the playbook check stopped; no redline card is drawn; read back: reopening the conversation shows the same reply that did not finish, and no card.

#### chat-turn.draw-a-reply.r.a-reply-that-fails-says-so · A reply that fails says so in the conversation, and makes no card
**If** a reply fails part way, **then the system shall** say in the conversation that it did not finish and which step stopped, and **shall** draw no card for an output it did not make.
- Status: unknown; open: q.chat-turn-draw-a-reply-when-it-fails.
- Example chat-turn.draw-a-reply.x.a-reply-runs-and-then-fails: Given a lawyer has sent an NDA and the NDA playbook. When the reply runs, and its third step, checking the playbook positions, stops. Then while it runs, the step list shows reading the file and splitting into clauses as done, and the third step as running; when it stops, the reply says it did not finish and that the playbook check stopped; no redline card is drawn; read back: reopening the conversation shows the same reply that did not finish, and no card.

#### chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs · A reply that made nothing says what it needs, with no card
**If** a reply has no result to show, **then the system shall** say what it needs to go on, and **shall** draw no card and no result, so an empty reply never looks like a finished one.
- Status: unknown; open: q.chat-turn-draw-a-reply-with-no-result.
- Example chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show: Given a lawyer asks Clavia to summarise a contract and gives it none. When the reply comes back. Then the reply says it needs the contract, and offers no result and no card; read back: the conversation holds the reply and no card.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a reply is drawn, not copied as a record.
- **deleted-link**: [canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made](../part-1-chat/canvas/open-an-output-from-its-card.md) · A card names only a thing that exists, and the agent makes none up (decided; open: q.canvas-which-card-kinds-open-beside-the-conversation; answered: q.chat-three-card-kinds-leave-the-chat).
- **empty-input**: [chat-turn.draw-a-reply.x.a-reply-with-nothing-to-show](../part-1-chat/chat-turn/draw-a-reply.md). Given a lawyer asks Clavia to summarise a contract and gives it none. When the reply comes back. Then the reply says it needs the contract, and offers no result and no card; read back: the conversation holds the reply and no card.
- **outside**: n/a, drawing a reply sends nothing out.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done](../part-1-chat/chat-turn/00-about.md). Open question: In the shared Chat prototype a reply first shows a spinner. Its step list starts open while it works: each row waits, then spins, then gets a tick and a count such as "9 clauses". When the last row is done, the header names the total time ("· 3.4s"), says what was done ("Worked on the review"), and the list folds. A press on the header opens or folds it at any time. With reduced motion on, the waits are short. Is that how the step list works?
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made](../part-1-chat/canvas/open-an-output-from-its-card.md) · A card names only a thing that exists, and the agent makes none up (decided; open: q.canvas-which-card-kinds-open-beside-the-conversation; answered: q.chat-three-card-kinds-leave-the-chat).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-which-card-kinds-open-beside-the-conversation](../part-1-chat/canvas/00-about.md) (two-way door, open): Of the card kinds a bot turn can name, the canvas opens the playbook, the request and, since the Templates request of 2026-11-26, the template beside the conversation; a contract card navigates to its own page instead, which closes the canvas and the conversation with it. Asked about this on 2026-11-18 you answered the doc card half - the agent may not name a thing it did not make - and not this half. Put to the PM on 2026-11-18 she declined it and handed it to the developers: pm:answers.md "leave it to devs". The template half is now settled by Hitansh Chandra's request for the PM team (canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card). What is left is the contract card. Should a contract card open beside the conversation too? Until the developers settle it, today stands for the contract card: it navigates away and takes the canvas with it. If no answer: yes, a contract card opens in the canvas too, so nothing the chat points at costs the conversation.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-three-card-kinds-leave-the-chat](../part-1-chat/canvas/00-about.md) (two-way door, answered): A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? If no answer: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation.
- [q.chat-turn-an-output-card-opens-and-closes-its-output](../part-1-chat/chat-turn/00-about.md) (two-way door, open): In the shared Chat prototype pressing an output card opens its output in the panel, and pressing it again while that output is showing closes the panel. Enter does the same. Its label reads Open, and Close while its output is showing. The PM's seventh prototype issue says Close reads like dismissing the card. In a grid of four cards the label is hidden. What does the card say and do? If no answer: a press opens and closes the output, Enter does the same, and the label reads Open, and Hide panel while it is showing, so it does not read like dismissing the card, as the PM's seventh issue asks.
- [q.chat-turn-draw-a-reply-when-it-fails](../part-1-chat/chat-turn/draw-a-reply.md) (two-way door, open): The Chat PRD says how a finished reply looks, and nothing about a reply that fails part way, for example when a playbook check stops. What does the reply show? If no answer: one line saying it did not finish and which step stopped, the step list with that step marked, no card, and a Try again follow-up.
- [q.chat-turn-draw-a-reply-with-no-result](../part-1-chat/chat-turn/draw-a-reply.md) (two-way door, open): The Chat PRD says every reply has a result, cards and follow-ups. A reply can have nothing to show, for example when no contract was given, or a redline finds no change. What does it show? If no answer: one line saying what it needs or that it found nothing, and no card; whether it still has follow-ups is q.chat-turn-every-reply-offers-follow-ups.
- [q.chat-turn-the-box-says-what-to-ask-next](../part-1-chat/chat-turn/00-about.md) (two-way door, open): In the shared Chat prototype after each job the composer's hint changes to say what can be asked next, for example "Ask about renewals, filter the calendar, or draft a notice…" or "Revise a clause, draft a section, or add a comment…". Does the hint change with the job? If no answer: yes, each job sets a hint naming what it can do next, as the shared Chat prototype does.
- [q.chat-turn-the-conversation-scrolls-to-the-newest](../part-1-chat/chat-turn/00-about.md) (two-way door, open): In the shared Chat prototype the conversation scrolls to the newest message after each one, smoothly unless reduced motion is on. Does it always scroll, even when the person has scrolled up to read? If no answer: it scrolls to the newest after each message, as the shared Chat prototype does.
- [q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done](../part-1-chat/chat-turn/00-about.md) (two-way door, open): In the shared Chat prototype a reply first shows a spinner. Its step list starts open while it works: each row waits, then spins, then gets a tick and a count such as "9 clauses". When the last row is done, the header names the total time ("· 3.4s"), says what was done ("Worked on the review"), and the list folds. A press on the header opens or folds it at any time. With reduced motion on, the waits are short. Is that how the step list works? If no answer: as the shared Chat prototype does.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
