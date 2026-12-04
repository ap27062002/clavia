---
id: chg.2026-12-02.lb-1764-web-search-and-deep-research-reach-the-agent
kind: change
title: Web search and Deep research reach the agent, and the tick stays on after a send
slice: slice.lb-1764-send-tools-to-backend
status: open
---

# Web search and Deep research reach the agent, and the tick stays on after a send

## 1. Why
Atlas LB-1764: the Web search and Deep research ticks in the chat box's + menu put a label in front
of the message and switched nothing on, so nothing searched the web and no research ran. Harshal
Kotti decided on 2026-12-02 that the label still joins the front of the message and that the tick
also turns that tool on for that message as the platform's own `defaultTools`, and that a tick stays
on after the send. The book rows carry the decision; the code sends the tools.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.ask.r.pills-are-flattened-into-the-text | changed | part-1-chat/chat-thread/ask.md | a tick also turns that tool on for the message, and the tick stays on after the send; why: rule-differs:chat-thread.ask.r.pills-are-flattened-into-the-text.lb-1764, t.01, t.02, t.05, d.01, d.04, dec.2026-12-02.web-search-and-deep-research-reach-the-agent |
| chat-thread.ask.x.pills-are-flattened-into-the-text | changed | part-1-chat/chat-thread/ask.md | the request carries web search on and the tick stays on the row; why: rule-differs:chat-thread.ask.r.pills-are-flattened-into-the-text.lb-1764, t.01, d.01 |
| screen.composer.web-search | changed | screens/part-1-chat.md | the tick turns web search on for the message it goes with, and stays on after the send; why: rule-differs:screen.composer.web-search.lb-1764, t.03, d.02, dec.2026-12-02.web-search-and-deep-research-reach-the-agent |
| screen.composer.deep-research | changed | screens/part-1-chat.md | the tick turns deep research on for the message it goes with, and stays on after the send; why: rule-differs:screen.composer.deep-research.lb-1764, t.03, d.03, dec.2026-12-02.web-search-and-deep-research-reach-the-agent |
| chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag | changed | part-1-chat/chat-thread/tag-in-an-ask.md | Web search stays a + menu tool, not a tag kind, and now runs; why: rule-differs:chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag.lb-1764, t.04, dec.2026-12-02.web-search-and-deep-research-reach-the-agent |
| feat.chat-ask.scope.pills-are-only-words | changed | part-1-chat/feature-chat-ask.md | the two tool ticks are the second exception, and the agent runs them; why: t.01, d.01, dec.2026-12-02.web-search-and-deep-research-reach-the-agent |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1764-web-search-and-deep-research-reach-the-agent
why: Harshal Kotti, 2026-12-02 (Atlas LB-1764): a Web search or Deep research tick reaches the agent as the platform's defaultTools, and the tick stays on after a send
decisions: [dec.2026-12-02.web-search-and-deep-research-reach-the-agent]
added: []
changed: [chat-thread.ask.r.pills-are-flattened-into-the-text, chat-thread.ask.x.pills-are-flattened-into-the-text, screen.composer.web-search, screen.composer.deep-research, chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag, feat.chat-ask.scope.pills-are-only-words]
removed: []
```

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.pills-are-flattened-into-the-text · The pills above the box become words in front of the message, except a skill, and the two tools also turn themselves on
**When** a message is sent with pills set above the box, **the system shall** join the labels of every pill except a skill, in a fixed order, into one line, put that line in front of the typed words, send the two as a single message, and keep no record of what any of those pills was; a skill does not join this line: it rides as its own "/name" chip, whose id is sent with the message instead (chat-thread.ask.r.a-picked-skill-is-loaded). Ticking Web search or Deep research does one thing besides joining that line: **the system shall** turn that tool on for that message as the platform's own `defaultTools`, which the platform reads as that tool being wanted for the message; **the system shall not** carry `defaultTools` on a message the box had no tick for. **The system shall** keep a tick on after the message has gone, so the next message carries the tool again, until the person unticks it in the + menu or takes its chip off.

`decision: dec.2026-12-02.web-search-and-deep-research-reach-the-agent`

### part-1-chat/chat-thread/tag-in-an-ask.md, 2. Rules

#### chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag · Web is not a kind in the @ menu or the Add context window; Web search is a tool in the + menu only
**The system shall not** offer Web as a kind to tag: the @ menu has no Web heading and the Add context window has no Web tab. Web search **shall** stay a tool in the + menu, as a chip above the box, and ticking it **shall** turn web search on for the message it is sent with, as screen.composer.web-search does (dec.2026-12-02.web-search-and-deep-research-reach-the-agent).

`decision: dec.2026-12-02.web-search-and-deep-research-reach-the-agent`

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.web-search | Web search | the add menu, with a tick while it is on | no action: puts a chip on the row, whose label is joined onto the front of the message as words (chat-thread.ask.r.pills-are-flattened-into-the-text), and whose tick turns web search on for that message as the platform's own `defaultTools`, so the agent searches the web for it (dec.2026-12-02.web-search-and-deep-research-reach-the-agent). The tick stays on after the send, so the next message carries it again until the person unticks it | actor.lawyer, actor.legal-admin, actor.requester | pm:engineering-2026-12-02-lb-1764.md "Web search and Deep research reach the agent" · fe:data/composerAttachments.ts "webSearch: on.has('webSearch')," |
| screen.composer.deep-research | Deep research | the add menu, with a tick while it is on | no action: the same chip behaviour as screen.composer.web-search, under the other of the two names, and its tick turns deep research on for that message as the platform's own `defaultTools`, so the agent runs the research (dec.2026-12-02.web-search-and-deep-research-reach-the-agent); the tick stays on after the send | actor.lawyer, actor.legal-admin, actor.requester | pm:engineering-2026-12-02-lb-1764.md "Web search and Deep research reach the agent" · fe:data/composerAttachments.ts "deepResearch: on.has('deepResearch')," |

### part-1-chat/feature-chat-ask.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.pills-are-only-words | in | that a pill is flattened into the message's own text and then thrown away, so nothing downstream knows an agent was picked. Two pills are the exceptions: a skill rides as its own chip whose id is sent with the message, so Clavia loads it (chat-thread.ask.r.a-picked-skill-is-loaded), and a Web search or Deep research tick also turns that tool on for the message, as the platform's own defaultTools (chat-thread.ask.r.pills-are-flattened-into-the-text, dec.2026-12-02.web-search-and-deep-research-reach-the-agent) | the menus read as routing and are decoration, except the skill library, which the agent actually reads, and the two tool ticks, which the agent runs | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |

### proofs.md

`proof.new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip` now expects the first and the
second request to carry web search on (`defaultTools.webSearch` true) and the Web search chip to
stay on the row after each send. `why: rule-differs:chat-thread.ask.r.pills-are-flattened-into-the-text.lb-1764, t.01, t.02, t.05`.

Two book gaps this change does not settle, for the PM: whether a chat sent with Deep research on is
marked as a deep-research chat after it has gone (o.01), and which screen draws the research steps
while the research runs (o.02).
