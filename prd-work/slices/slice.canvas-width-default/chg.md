---
id: chg.2026-11-10.canvas-width-default
kind: change
title: The canvas opens at 70% of the main area
slice: slice.canvas-width-default
status: open
---

# The canvas opens at 70% of the main area

## 1. Why
LB-525: Apoorva Ankit asked for the canvas beside a conversation to be wider by default and the conversation
narrower, and showed the width: about 70%. The book's 54% was the old default; the book and the code change
together (chg.2026-11-10.lb-525-wider-canvas). The fix touches app/src only: `fe:clavia/clavia.css`. No backend
change, and what is kept for the width (a dragged width in pixels, or nothing) is the same.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.f.width | changed | part-1-chat/canvas/00-about.md | the layout's own width is 70%, never leaving the conversation under 360 pixels; why: rule-differs:canvas.f.width.default-width, t.01 |
| canvas.x.nothing-stores-it | changed | part-1-chat/canvas/00-about.md | a reload puts the canvas back at 70%; why: t.01 |
| canvas.set-width.x.the-width-is-kept-when-the-drag-ends | changed | part-1-chat/canvas/set-width.md | starts at 70%; why: t.01 |
| canvas.set-width.x.each-tab-keeps-its-own-width | changed | part-1-chat/canvas/set-width.md | starts and stays at 70%; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.canvas-width-default
why: the canvas opened narrower than the PM asked for
decisions: []
added: []
changed: [canvas.f.width, canvas.x.nothing-stores-it, canvas.set-width.x.the-width-is-kept-when-the-drag-ends, canvas.set-width.x.each-tab-keeps-its-own-width]
removed: []
```

### part-1-chat/canvas/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| canvas.f.width | width once dragged | `width` | number | no | no | n/a: not an id | the canvas's width in pixels once somebody has dragged the separator, with empty meaning the layout's own 70% of the main area, never leaving the conversation under 360 pixels (Atlas LB-525: the PM asked for a wider canvas and a narrower chat). It is kept outside the open object and is never put back, so it outlives the canvas it was set on and applies to the next one (canvas.r.the-width-and-the-hidden-clause-list-outlive-it) | fe:clavia/artifact/artifactStore.ts "The panel's width in px once dragged" · fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" |

```example
id: canvas.x.nothing-stores-it
rules: [canvas.r.nothing-stores-it]
case: n/a: an always-true rule, not a case
states: []
given:
  - a conversation has a request canvas open beside it, dragged narrow
  - the clause list was hidden earlier in the same session
when: the person reloads the page
then:
  - no canvas is open
  - the canvas is back at 70% of the main area, and the clause list is showing again
  - nothing anywhere records that a canvas was open, so nobody can be told what was being read
proof: none
```

```example
id: canvas.set-width.x.the-width-is-kept-when-the-drag-ends
rules: [canvas.set-width.r.the-width-is-kept-when-the-drag-ends]
case: outside
states: [canvas.s.beside]
given:
  - Priya has playbook PB-1 beside conversation C1, on a 1600-pixel window, at the layout's own 70%
when: Priya drags the line left and lets go with the pointer over the conversation
then:
  - the line follows her pointer the whole way, with both sides redrawing as it moves
  - the width it ended at is kept, and PB-1 stays at it
  - read back: a canvas she opens in another conversation afterwards opens at that same width
proof: none
```

```example
id: canvas.set-width.x.each-tab-keeps-its-own-width
rules: [canvas.set-width.r.each-tab-keeps-its-own-width]
case: same-time
states: [canvas.s.beside]
given:
  - Priya has the app open in two tabs, each with a canvas beside a conversation at the layout's own 70%
when: Priya drags the line narrower in the first tab and lets go
then:
  - the first tab keeps the narrower width
  - the second tab is not told and its canvas does not move
  - read back: switching to the second tab shows its canvas still at 70%
proof: none
```
