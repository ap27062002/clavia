---
id: book.answer-chat-turn-switch-on-the-deck-tool
kind: generated
title: What happens when someone does this: Switch on the agent's deck tool, and tell it how a job's deck is laid out
status: generated
---

# What happens when: Switch on the agent's deck tool, and tell it how a job's deck is laid out

Action `chat-turn.switch-on-the-deck-tool`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/switch-on-the-deck-tool.md](../part-1-chat/chat-turn/switch-on-the-deck-tool.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Build the deck a chat job asks for, as the platform's own deck beside the chat.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). The deck tool is set up on the Clavia agent when the agent is built and
saved, not by a person in the app. It switches on Slides Studio, the platform's deck tool, and adds to the
agent's instructions what a job's deck holds. Every deck that chat-turn.build-a-deck builds uses it, so
that action starts it: a deck cannot be built until this is done.

The platform offers its deck tool only to an agent that has a PowerPoint template set. Setting that
template is its own action, chat-turn.upload-the-deck-template. What the deck holds, slide by slide, stays
on chat-turn.build-a-deck.

(from [part-1-chat/chat-turn/switch-on-the-deck-tool.md](../part-1-chat/chat-turn/switch-on-the-deck-tool.md))

## 2. Rules it follows

#### chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck · The agent has the deck tool switched on, so it can build a deck
**The system shall** turn on Slides Studio, the platform's deck tool, on the Clavia agent and tell it how a pack's deck is laid out, so the pack's deck can be made.
- Status: decided.
- Example chat-turn.build-a-deck.x.a-pack-gets-its-deck: Given a redline with nine changes, of which the lawyer has accepted six and rejected one; a PowerPoint template is set on the Clavia agent. When she asks for the deal review pack. Then the agent's tool list holds the deck tool, switched on, so the pack's deck is built; the agent builds a deck of five slides on the template; the slides read title, where we stand, high risk, medium and low, next steps; where we stand says nine issues, six accepted, one rejected and two still open; read back: downloading the deck from its card gives a PowerPoint file with the same five slides.
- Example chat-turn.switch-on-the-deck-tool.x.the-deck-tool-is-on: Given the Clavia agent is saved with Slides Studio switched on and a PowerPoint template set. When a lawyer asks for the deal review pack on a redline with nine changes. Then the agent calls Slides Studio once, and the reply has a deck card; read back: the agent's saved setup lists Slides Studio among its tools, and the run's trace shows the call.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing of this app is stored, so nothing is copied.
- **deleted-link**: n/a, it reads no record of this app.
- **empty-input**: n/a, with no template set the platform does not offer the tool at all, which chat-turn.upload-the-deck-template answers.
- **outside**: [chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck](../part-1-chat/chat-turn/switch-on-the-deck-tool.md) · The agent has the deck tool switched on, so it can build a deck (decided).
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: n/a, the agent's setup names the platform's own tool, and no value of an outside system is sent.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: n/a, started only by chat-turn.build-a-deck through the agent's saved setup, never by a person in the app.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
