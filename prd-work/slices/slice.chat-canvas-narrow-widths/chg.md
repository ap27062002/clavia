---
id: chg.2026-11-28.chat-canvas-narrow-widths
kind: change
title: The conversation keeps 360 beside the split, and on a narrow window the canvas fills the main area
slice: slice.chat-canvas-narrow-widths
status: open
---

# The conversation keeps 360 beside the split, and on a narrow window the canvas fills the main area

## 1. Why
LB-1410 and LB-1170 (QA run 2026-11-28): the conversation was left 353px (the 7px split was taken out of its 360), and
at 768 the canvas left an empty column beside it. The book says 360 for the conversation and the whole main area for
the canvas below 1000 pixels. The fix is in app/src only. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.set-width.r.neither-side-may-be-squeezed-away | n/a | part-1-chat/canvas/set-width.md | kept as written; the code now follows it; why: rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.split-line-not-counted, t.01, t.02 |
| canvas.r.on-a-narrow-window-it-covers-the-conversation | n/a | part-1-chat/canvas/00-about.md | kept as written; the code now follows it; why: rule-differs:canvas.r.on-a-narrow-window-it-covers-the-conversation.two-tracks-for-three-columns, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.chat-canvas-narrow-widths
why: the split line ate into the conversation's 360, and the narrow-window grid had two tracks for three columns; the code now follows the book
decisions: []
added: []
changed: []
removed: []
```
