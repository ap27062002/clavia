---
id: chg.2026-12-04.canvas-set-width
kind: change
title: The resize line moves from the keyboard
slice: slice.canvas-set-width
status: open
---

# The resize line moves from the keyboard

## 1. Why
LB-2050: the line between the conversation and the canvas takes the focus and is announced as a
separator that resizes the canvas, and its only handler is a pointer press, so arrow keys, Home and
End do nothing. The rule canvas.set-width.r.the-keyboard-moves-the-line is already decided
(dec.2026-10-27.pm-is-the-reference: "the arrow keys move the line by a step and Home and End take it
to each limit"); it is right and keeps its text, and the code must follow it. The fix touches app/src
only: `fe:clavia/artifact/ArtifactPanel.tsx`, and the tests beside `fe:clavia/shared/splitDrag.ts`.
No backend change, and the width is kept the way the drag keeps it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.set-width.r.the-keyboard-moves-the-line | changed | part-1-chat/canvas/set-width.md | target text kept; the code must follow it; why: seed:code-the-resize-line-still-answers-canvas-set-width, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.canvas-set-width
why: the resize line answers no key though the decided rule says the arrow keys, Home and End move it
decisions: []
added: []
changed: [canvas.set-width.r.the-keyboard-moves-the-line]
removed: []
```

### part-1-chat/canvas/set-width.md, 2. Rules

#### canvas.set-width.r.the-keyboard-moves-the-line · The arrow keys move the line, and Home and End take it to each limit
**When** the line between the conversation and the canvas has the focus and an arrow key is pressed, **the system shall** move the line by one step in that direction, and **when** Home or End is pressed, **the system shall** take it to that end's limit — so the resize the separator announces can be done from the keyboard alone, within the same two limits a drag is held to.
