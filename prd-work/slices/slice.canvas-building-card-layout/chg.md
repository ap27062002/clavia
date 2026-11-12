---
id: chg.2026-11-12.canvas-building-card-layout
kind: change
title: Building your request sits centred, with no read
slice: slice.canvas-building-card-layout
status: open
---

# Building your request sits centred, with no read

## 1. Why
LB-610 (Hitansh Chandra): the Building your request card should sit in the centre of the request panel,
and Working out the request type should show no "read" (t.01, t.02). The fix touches app/src only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.open-request.r.building-the-request-shows-the-working-card | changed | part-1-chat/canvas/open-request.md | centred both ways, no word after the type step; why: request, rule-differs:canvas.open-request.building-card-centred-no-read, t.01, t.02 |
| canvas.open-request.x.the-first-message-builds-the-request | changed | part-1-chat/canvas/open-request.md | reads the same; why: request, t.01, t.02 |
| q.canvas-open-request-building-card-layout | changed | part-1-chat/canvas/open-request.md | the PM's answered question; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.canvas-building-card-layout
why: the PM asked on LB-610 for the card in the centre of the request panel and no read after the type step
decisions: []
added: []
changed: [q.canvas-open-request-building-card-layout, canvas.open-request.r.building-the-request-shows-the-working-card, canvas.open-request.x.the-first-message-builds-the-request]
removed: []
```

#### canvas.open-request.r.building-the-request-shows-the-working-card · While Clavia reads the first message, the canvas shows the working card instead of the empty draft
**While** the draft beside a Submit with AI chat has no request type yet and Clavia is answering, **the system shall** show the working card in the centre of the canvas, both ways, in place of the empty draft: Building your request, with From your message to legal under it, then Reading what you need, Working out the request type, with no word after it, and Checking what legal needs; **when** the answer ends, it **shall** show the draft the answer made, or the empty draft again when it made none.

The rows are written in full on `part-1-chat/canvas/open-request.md`.
