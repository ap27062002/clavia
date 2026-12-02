---
who: Harshal Kotti
date: 2026-12-02
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1764, decided by Harshal Kotti on 2026-12-02
---

# The decision, 2026-12-02: Web search and Deep research reach the agent

Atlas LB-1764 asked whether the Web search and Deep research ticks in the chat box's + menu should
reach the agent, or stay words in front of the message. Harshal Kotti decided it on 2026-12-02. The
door is two-way: the tick sets one field on the message it was already sending, nothing is stored by
the app, no message goes to a real person, nothing is deleted, and no permission changes.

## The words

> change the book. Web search and Deep research reach the agent

> the labels stay in front of the message as today

> once Web search or Deep research is ticked it STAYS ON after a send; the next message is sent with
> it too until the person unticks it

## What it means in the book

Ticking Web search or Deep research in the + menu still puts its label in front of the message, in
the same line of labels as the other pills, and now also turns that tool on for that message. The
tick rides as the platform's own `defaultTools` on the create-case call, the same field the
enterprise chat's composer fills from its own menu, so the agent searches the web or runs the
research for that message. A message sent with no tick carries no `defaultTools` at all.

The tick stays on after the message has gone: the box keeps the tool until the person unticks it, so
the next message carries the tool again.

Web search is still not a kind to tag: it is a tool in the + menu, and now a tool that runs.

Carried by dec.2026-12-02.web-search-and-deep-research-reach-the-agent.
