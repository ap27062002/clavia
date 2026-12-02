---
id: dec.2026-12-02.web-search-and-deep-research-reach-the-agent
kind: decision
title: Web search and Deep research reach the agent, and the tick stays on after a send
status: agreed
---

# Web search and Deep research reach the agent, and the tick stays on after a send

## 1. Question
Ticking Web search or Deep research in the chat box's + menu put a label in front of the message and
did nothing else: no tool was switched on for the message, so nothing searched the web and no
research ran. Should the ticks reach the agent, and what happens to a tick once the message has gone?

## 2. Choice

```decision
id: dec.2026-12-02.web-search-and-deep-research-reach-the-agent
question: What does a Web search or Deep research tick in the chat box's + menu do to the message it goes with, and does the tick survive the send?
options: [the label still joins the front of the message, and the tick also turns that tool on for that message as the platform's own defaultTools; the tick stays on after the send, so the next message carries the tool again until the person unticks it | the label joins the front of the message and the tick is cleared with the pills, as before, and no tool is switched on]
chosen: the label still joins the front of the message, and the tick also turns that tool on for that message as the platform's own defaultTools; the tick stays on after the send, so the next message carries the tool again until the person unticks it
reason: Harshal Kotti decided this on 2026-12-02, on Atlas LB-1764, answering the build loop's question with option 2 (pm:engineering-2026-12-02-lb-1764.md "Web search and Deep research reach the agent")
door: two-way
decided_by: engineering (Harshal Kotti, 2026-12-02)
date: 2026-12-02
answers: []
changes: [chat-thread.ask.r.pills-are-flattened-into-the-text, chat-thread.ask.x.pills-are-flattened-into-the-text, screen.composer.web-search, screen.composer.deep-research, chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag, feat.chat-ask.scope.pills-are-only-words]
may_change_if: the PM decides a tick should be cleared by the send, or the platform renames the field it reads for a tool
```

## 3. Why
A person who ticks Web search expects the answer to have looked at the web, and one who ticks Deep
research expects the research to have run. Until now the tick reached the agent as the words
`Web search` in front of the message and as nothing else, so the agent could not tell a tick from a
person who typed those words, and neither tool was ever switched on. The platform's create-case call
already takes the tools of a message as its own `defaultTools` (web search, deep research and the
rest), which is the field the enterprise chat's own composer fills from the same menu, so the tick
rides there.

A tick is not spent by the message it goes with. It remains on the box, marked in the + menu and by
its own chip, so every later message sent while it stands carries the same tool; a person takes it
off by unticking the row or dropping the chip. Harshal Kotti asked for that on 2026-12-02, which is
also what the box already did.

Nothing else about a tick changes: Web is still not a kind to tag, and the + menu is still its only
door (chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag). A message sent with no tick carries no
`defaultTools` at all, so a plain message asks for exactly what it always did.

It is a two-way door: the tick sets one field on the message it was already sending; nothing is
stored by the app, no message goes to a real person, nothing is deleted, and no permission changes.

Two things this decision does not settle, and they are book gaps for the PM: whether a chat sent
with Deep research on is marked as a deep-research chat anywhere after it has gone, and which screen
draws the research steps while the research runs.
