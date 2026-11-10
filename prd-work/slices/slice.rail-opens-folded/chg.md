---
id: chg.2026-11-11.rail-opens-folded
kind: change
title: The nav rail opens folded to its icons unless the person unfolded it
slice: slice.rail-opens-folded
status: open
---

# The nav rail opens folded to its icons unless the person unfolded it

## 1. Why
LB-562: the PM asks for the side panel minimized by default; it opened in its full version on each module.
The fix touches app/src only: `fe:clavia/railStore.ts` reads anything but a stored `expanded` as folded.
The person's own fold or unfold is still remembered (LB-511), and a screen's own fold is still never kept
(LB-351). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.rail.collapse | changed | screens/part-1-chat.md | the default where the browser keeps nothing is folded, not wide; why: rule-differs:screen.rail.collapse.opens-folded, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.rail-opens-folded
why: the PM asked for the nav rail minimized by default; it opened wide on every module
decisions: []
added: []
changed: [screen.rail.collapse]
removed: []
```

### screens/part-1-chat.md, Controls

screen.rail.collapse: where the browser keeps nothing, or keeps something it cannot read, the rail opens
folded to its icons on every screen, and only a person's own unfold draws it wide. The rest of the row is kept.
