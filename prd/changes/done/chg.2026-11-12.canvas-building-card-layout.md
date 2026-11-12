---
id: chg.2026-11-12.canvas-building-card-layout
kind: change
title: Building your request sits centred, with no read
status: done
---

# Building your request sits centred, with no read

## 1. Why
The book **found** this: the rule copied the prototype, and the PM changed it on LB-610.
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

The rows are written in full on `part-1-chat/canvas/open-request.md`.
