---
id: chg.2026-11-11.canvas-set-width-request-doc-pane
kind: change
title: The request page's document line drags, as the chat canvas's does
slice: slice.canvas-set-width-request-doc-pane
status: open
skill_version: git:none files:e3b0c442
---

# The request page's document line drags, as the chat canvas's does

## 1. Why
LB-584: the line between a request and its open document could not be dragged. The fix draws it and moves
the chat canvas's drag into one shared piece, `fe:clavia/shared/splitDrag.ts`, used by both, with the
canvas's behaviour unchanged (t.01). The three canvas.set-width rules keep their text; their source quotes
follow the moved code, done in this PR's book edit. The request page's own line has no book row (d.01):
that is a question for the PM (o.01), and no rule for it is written here. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.set-width.r.the-width-is-kept-when-the-drag-ends | changed | part-1-chat/canvas/set-width.md | target text kept; its source quote follows the drag moved to shared/splitDrag.ts; why: h.01, t.01 |
| canvas.set-width.r.neither-side-may-be-squeezed-away | changed | part-1-chat/canvas/set-width.md | target text kept; its source quote follows the moved drag; the request page's line borrows these limits with no book row of its own, a question for the PM and not a rule written here; why: rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.request-page-doc-pane, d.01, h.01 |
| canvas.set-width.r.each-tab-keeps-its-own-width | changed | part-1-chat/canvas/set-width.md | target text kept; its source quote follows the moved drag; why: h.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.canvas-set-width-request-doc-pane
why: the request page's document line could not be dragged; the canvas's drag moved into shared code
decisions: []
added: []
changed: [canvas.set-width.r.the-width-is-kept-when-the-drag-ends, canvas.set-width.r.neither-side-may-be-squeezed-away, canvas.set-width.r.each-tab-keeps-its-own-width]
removed: []
```

### part-1-chat/canvas/set-width.md, 2. Rules

#### canvas.set-width.r.the-width-is-kept-when-the-drag-ends · The line follows the pointer, and the width is kept when the drag ends
**When** somebody drags the line between the conversation and the canvas, **the system shall** move it with the pointer as they drag, and **shall** keep the width it ended at once they let go — so nothing is kept from a drag in progress, and letting go anywhere on the screen ends it.

#### canvas.set-width.r.neither-side-may-be-squeezed-away · Neither side can be dragged away: 380 pixels for the canvas, 360 for the conversation
**When** the line is dragged past either limit, **the system shall** hold it at the limit rather than following the pointer, keeping the canvas at least 380 pixels wide and leaving the conversation at least 360 pixels, so a drag cannot hide either side.

#### canvas.set-width.r.each-tab-keeps-its-own-width · A drag in one tab leaves every other tab's width alone
**When** the line is dragged in one tab of the app, **the system shall** keep the width that drag ends at in that tab only, so a second tab of the app keeps the width it had, and within one tab the last drag to end is the width kept.
