---
id: chg.2026-11-10.lb-525-wider-canvas
kind: change
title: The canvas opens at 70% of the main area (LB-525)
status: done
---

# The canvas opens at 70% of the main area (LB-525)

## 1. Why
Apoorva Ankit asked in LB-525 (`prd-work/pm/request-2026-11-10-lb-525-wider-canvas.md`) for the canvas beside a conversation to be wider by default and the conversation narrower, and showed the width she wants: about 70% for the canvas. It opened at 54%. The conversation keeps at least 360 pixels, the same floor the drag keeps (canvas.set-width.r.neither-side-may-be-squeezed-away). A width somebody has dragged still wins. The book **found** this: the default was written down; the PM changed it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.f.width | changed | part-1-chat/canvas/00-about.md | the layout's own width is 70%, never leaving the conversation under 360 pixels |
| canvas.x.nothing-stores-it | changed | part-1-chat/canvas/00-about.md | a reload puts it back at 70% |
| canvas.set-width.x.the-width-is-kept-when-the-drag-ends | changed | part-1-chat/canvas/set-width.md | starts at 70% |
| canvas.set-width.x.each-tab-keeps-its-own-width | changed | part-1-chat/canvas/set-width.md | starts and stays at 70% |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.lb-525-wider-canvas
why: the PM asked for a wider canvas and a narrower conversation by default
decisions: []
added: []
changed: [canvas.f.width, canvas.x.nothing-stores-it, canvas.set-width.x.the-width-is-kept-when-the-drag-ends, canvas.set-width.x.each-tab-keeps-its-own-width]
removed: []
```

The rows are on their pages.
