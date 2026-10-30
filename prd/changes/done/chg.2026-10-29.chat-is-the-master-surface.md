---
id: chg.2026-10-29.chat-is-the-master-surface
kind: change
title: Chat is the one surface every AI flow starts in, and today it is a simulation of it
status: open
---

# Chat is the one surface every AI flow starts in, and today it is a simulation of it

## 1. Why

The PM asked for the Chat part, in these words (`prd-work/pm/request-2026-10-29-chat.md`):

> see the chat i am talking about is the master chat even submit with ai starts with that chat all the ai flows start there , rest tthe flows the canvas evrything remains according to the flow

So Chat is not a screen that happens to take a request. It is the **master surface**: one place every AI flow starts, with the canvas following whichever flow is running. The PM confirmed on 2026-10-29 that the master chat — `/chat/:threadId` — is the target, not the separate `/assistant` copilot mount. `part-1-chat/` held only a `.gitkeep`; this note adds the part.

**The shape of the part is unusual, and worth saying before the rows.** Every folder this note adds has no stored table, and every stored thing it touches gets a `not-written` reason. That inversion is the part.

The master chat calls no model and no automation: a search for `fetch(`, `executeWorkflow` and any data import across the whole chat layer returns nothing, and `fe:clavia/chat/chatStore.ts:18` says "There is no model behind this". `fe:clavia/chat/planner.ts` is eight regex-matched canned turns plus a fallback, and every trace step, citation, count and suggestion in them is a literal in that file. Every store it writes is a plain zustand store with no persist middleware, so nothing survives a reload.

Meanwhile four stored things already exist and the master chat uses none of them: `service-hub-case` (a stored conversation), `service-hub-message` (stored turns), `e-ai-agent-conversation-state` (one field, an agent pointer) and `e-artifact-detail` (the platform's canvas record). All four belong to the `/assistant` copilot's lineage. So the master chat's persistence is not merely unbuilt — a stored conversation, stored turns, a stored canvas and a stored agent pointer are all there, and the surface the PM named uses none of them. That is `q.chat-is-not-stored`, the one one-way door this note opens.

Giving a thing a folder when it has no table departs from a sentence in `STRUCTURE.md`. The departure is argued and recorded in `dec.2026-10-29.a-thing-with-no-table`, which also says why a target table name was rejected: it would have closed `q.chat-is-not-stored` before the PM saw it.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread | added | part-1-chat/chat-thread/00-about.md | a conversation; only rename and delete write |
| chat-thread.start | added | part-1-chat/chat-thread/start.md | ask something with no conversation open |
| chat-thread.ask | added | part-1-chat/chat-thread/ask.md | ask inside one; the flow dispatch lives here |
| chat-thread.seed | added | part-1-chat/chat-thread/seed.md | another screen builds a whole conversation |
| chat-thread.request-thread | added | part-1-chat/chat-thread/request-thread.md | start the intake flow |
| chat-thread.playbook-thread | added | part-1-chat/chat-thread/playbook-thread.md | start the playbook flow |
| chat-thread.rename | added | part-1-chat/chat-thread/rename.md | name a conversation |
| chat-thread.remove | added | part-1-chat/chat-thread/remove.md | delete one, and what goes with it |
| chat-turn | added | part-1-chat/chat-turn/00-about.md | one exchange; it has no id, which is why Retry and Edit can only say so |
| canvas | added | part-1-chat/canvas/00-about.md | the frame beside the conversation |
| canvas.open-playbook | added | part-1-chat/canvas/open-playbook.md | put a playbook in the frame |
| canvas.open-request | added | part-1-chat/canvas/open-request.md | put a request draft in the frame |
| canvas.close | added | part-1-chat/canvas/close.md | empty the frame; any route change does it |
| canvas.set-expanded | added | part-1-chat/canvas/set-expanded.md | full screen and back |
| canvas.set-width | added | part-1-chat/canvas/set-width.md | drag the frame wider |
| canvas.set-version | added | part-1-chat/canvas/set-version.md | look at an older version |
| kind.trace-source | added | part-1-chat/kinds-trace-source.md | the 22 source kinds a trace step can carry |
| kind.chat-artifact | added | part-1-chat/kinds-chat-artifact.md | the 5 kinds a reply can card |
| kind.canvas | added | part-1-chat/kinds-canvas.md | the 2 kinds the frame accepts |
| feat.chat-threads | added | part-1-chat/feature-chat-threads.md | keep, find, rename and delete conversations |
| feat.chat-ask | added | part-1-chat/feature-chat-ask.md | ask, and read how the answer got there |
| feat.chat-flows | added | part-1-chat/feature-chat-flows.md | every AI flow starts here |
| feat.chat-canvas | added | part-1-chat/feature-chat-canvas.md | watch the thing a flow works on |
| book.screens-part-1-chat | added | screens/part-1-chat.md | 79 controls across 10 screens |
| conv.money | added | conventions/money.md | how the book writes a figure the product shows but does not meter |
| conv.not-built-yet | added | conventions/not-built-yet.md | the three shapes of a control that does nothing |
| dec.2026-10-29.a-thing-with-no-table | added | decisions/dec.2026-10-29.a-thing-with-no-table.md | a folder and an id for a thing with no stored table |
| screen.intake-list.new-with-ai | changed | screens/part-4-requests.md | said `no action:`; it starts chat-thread.request-thread |
| screen.request-page.ask-clavia | changed | screens/part-4-requests.md | said `no action:`; it starts chat-thread.start |
| screen.request-artifact.submit | changed | screens/part-4-requests.md | said `no action:`; it starts chat-thread.ask |

The three `screens/part-4-requests.md` cells were true while `part-1-chat` was unwritten and false the moment it existed. One of them was needed for K13; the other two were corrected with it rather than left saying the opposite of their neighbour.

**Four more rows change and are deliberately not in the `changed` list below.** The `not-written` reasons for `service-hub-case`, `service-hub-message`, `e-ai-agent-conversation-state` and `e-artifact-detail` are all rewritten on `part-0-front/features.md` — `e-artifact-detail`'s existing reason was wrong on both counts. K65 reads a `changed` id as a row that must already be defined, and a `not-written` row does not define one, so naming them there would report this note as half-applied for ever. They are listed here instead, which is where a reader looks.

## 3. New and changed rows in full

```change
id: chg.2026-10-29.chat-is-the-master-surface
why: the PM asked for the Chat part, as the one surface every AI flow starts in
decisions: [dec.2026-10-29.a-thing-with-no-table]
added: [chat-thread, chat-thread.start, chat-thread.ask, chat-thread.seed, chat-thread.request-thread, chat-thread.playbook-thread, chat-thread.rename, chat-thread.remove, chat-turn, canvas, canvas.open-playbook, canvas.open-request, canvas.close, canvas.set-expanded, canvas.set-width, canvas.set-version, kind.trace-source, kind.chat-artifact, kind.canvas, feat.chat-threads, feat.chat-ask, feat.chat-flows, feat.chat-canvas, book.screens-part-1-chat, conv.money, conv.not-built-yet, dec.2026-10-29.a-thing-with-no-table]
changed: [screen.intake-list.new-with-ai, screen.request-page.ask-clavia, screen.request-artifact.submit]
removed: []
```

Every added row is written in full on the page named beside it in section 2; this note does not restate them, because the pages landed with the note rather than ahead of it.

`removed` is empty and stays empty. Nothing leaves the book: the part is new, and the four stored things it touches gain a reason rather than losing a row.

**What this note does not settle.** Thirteen questions are open on the pages it adds, one of them a one-way door, and they are the PM's rather than this note's. The door is `q.chat-is-not-stored`: whether the master chat gets a stored conversation and a stored turn of its own, or is rebuilt on the platform's Enterprise Chat, which already holds all four stored things and is four automations deep. It is a build-cost question as much as a product one. Five of the twelve two-way questions are a control that exists and does nothing — the six-model picker whose choice `submit()` never reads, the Apps toggles whose counter reads "{n} connected" with nothing reading them, the rail's `See All` with no handler at all, the empty `presence` slot, and the cost figure in dollars worked out from the length of an answer. `conv.not-built-yet` holds the convention for writing them; it does not decide which should be built and which removed.
