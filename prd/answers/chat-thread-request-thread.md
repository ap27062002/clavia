---
id: book.answer-chat-thread-request-thread
kind: generated
title: What happens when someone does this: Start Submit with AI
status: generated
---

# What happens when: Start Submit with AI

Action `chat-thread.request-thread`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/request-thread.md](../part-1-chat/chat-thread/request-thread.md).

## In short

- **Who may:** Requester (`actor.requester`), Lawyer (`actor.lawyer`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.intake-list.new-with-ai`.
- **Its own rules:** 2 (2 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** chat-thread.l.draft → new-for-all; people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Somebody chooses Submit with AI on the Intake list and this is what happens first: an empty request
draft is made, a conversation is made whose handle is that draft's id behind the prefix that makes
the intake flow answer it, and the conversation opens with one written greeting and three written
ways to begin. Nothing runs yet. The request that is taking shape then sits in the canvas beside the
conversation from the moment it opens, and from then on every message in it is answered by the
intake flow (chat-thread.ask.r.dispatch-is-by-prefix).

What the flow goes on to do with the draft, and the request it finally adds, is part-4-requests'
work: the request record is obj-lb-request and the action that creates one is
obj-lb-request.lb-intake-create-request. This page writes only the conversation, which is this
part's.

(from [part-1-chat/chat-thread/request-thread.md](../part-1-chat/chat-thread/request-thread.md))

## 2. Rules it follows

#### chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation · A draft is made, and its id becomes the conversation's handle
**When** somebody chooses Submit with AI, **the system shall** make an empty request draft, make a conversation whose handle is the prefix `rq-ses-` followed by that draft's id, put it in front of the list, and hand the handle back so the Intake list can open it.
- Status: today.
- Example chat-thread.request-thread.x.the-draft-comes-first-and-names-the-conversation: Given Roger is on the Intake list and opens the New Request menu. When Roger chooses Submit with AI. Then an empty draft exists, and the conversation that opens is named after it in its handle; the conversation is the first row of History; the request taking shape is in the column beside the conversation already, with nothing filled in.

#### chat-thread.request-thread.r.it-opens-with-a-written-greeting-and-runs-nothing · The first reply is written, and no turn runs until somebody writes
**When** that conversation is made, **the system shall** put one reply in it that was written into the code, with three written ways to begin beside it, and **shall** start nothing — no step is drawn, no timer is set, and the draft is not read.
- Status: today.
- Example chat-thread.request-thread.x.it-opens-with-a-written-greeting-and-runs-nothing: Given Roger has just chosen Submit with AI. When Roger reads the conversation without typing anything. Then one reply is there, offering to look up the counterparty and the deal and to ask for what is missing; three ways to begin are offered under it; no trace is shown and nothing is running, and the conversation is called New request.

## 3. What happens to linked things

### Links this action changes

- **chat-thread.l.draft** (chat-thread → n/a: the request being put together, which is `useDraftStore` — a browser store with no record of its own, and no inventory thing. The request it turns into is obj-lb-request, whose own create action is obj-lb-request.lb-intake-create-request in part-4-requests): **new-for-all**. The draft is made first and its id is written into the conversation's handle, so the two are joined from the start and the join never changes afterwards: no later action rewrites a handle, and nothing points an existing conversation at a different draft.
  - Rule [chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation](../part-1-chat/chat-thread/request-thread.md) · A draft is made, and its id becomes the conversation's handle (its words are above).

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply running in any other conversation goes on as it was, and the new conversation has nothing running in it: its one reply arrives finished and no timer is set.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a conversation is never copied, and a draft is never copied either: the draft store has a create and a patch and nothing else.
- **outside**: n/a, nothing leaves the browser. The draft and the conversation are both written to stores in the page, and the Intake list is told nothing.
- **part-done**: n/a, the draft and the conversation are made one line apart with nothing between them that can fail, so there is no half of this to be left behind. What a half-finished run of the flow afterwards leaves is chat-thread.ask.k.part-done.
- **same-time**: n/a, two of these cannot collide. The draft's id carries the clock and a counter, so each gets its own, and each conversation goes in front of the list one at a time.
- **time**: n/a, both the draft and the conversation exist the moment the menu item is pressed; the waiting begins with the first message, under chat-thread.ask.r.the-pace-is-a-display-decision.
- **who-may**: [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 8. Where the screen says something else

- screen.intake-list.new-with-ai shows: Say what you need in your own words, and Clavia fills in the request.. What really happens: the words are read into the draft by the intake flow, which fills the request in the column beside the conversation. Nothing of it is written down, so neither the draft nor the request it becomes is there after a reload (rule [chat-thread.r.nothing-is-stored](../part-1-chat/chat-thread/00-about.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.the-pace-is-a-display-decision](../part-1-chat/chat-thread/ask.md) · The reply is spread out on a clock that starts nothing (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).
- [chat-thread.r.nothing-is-stored](../part-1-chat/chat-thread/00-about.md) · Every conversation lives in the browser and nowhere else (removed; answered: q.chat-is-not-stored).

## 10. Open questions on the way

- [q.chat-is-not-stored](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The master chat keeps nothing: reload the page and every conversation held in it is gone. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
