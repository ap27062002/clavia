---
id: chg.2026-11-10.canvas-open-request-card
kind: change
title: The request card in chat looks like the design
slice: slice.canvas-open-request-card
status: open
---

# The request card in chat looks like the design

## 1. Why
LB-497: the request card under a Submit with AI reply did not match the prototype's request artifact card
(proto:src/artifacts.css `.artifact`). The book row is right and keeps its text; the code must follow the
screens source. The fix touches app/src only: `fe:clavia/clavia.css`, `fe:clavia/assistant/RequestChatCard.tsx`,
`fe:clavia/artifact/components/icons.tsx` and `fe:clavia/chat/ThreadScreen.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-request.t.card | changed | part-1-chat/canvas/open-request.md | target text kept; the code must follow it; why: rule-differs:canvas.open-request.t.card, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.canvas-open-request-card
why: the request card in chat did not look like the screens source
decisions: []
added: []
changed: [canvas.open-request.t.card]
removed: []
```

### part-1-chat/canvas/open-request.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-request.t.card | screen.bot-turn.artifact-card | \<the request's name\>, under Request | the card's address is the conversation it is already in, so clicking it opens the same draft on the same page that the conversation already opened for itself — a second way to the canvas that cannot reach a different one. It is the only one of the five card kinds whose card never leaves the conversation | canvas.open-request.r.a-request-conversation-opens-its-own-draft | yes |
