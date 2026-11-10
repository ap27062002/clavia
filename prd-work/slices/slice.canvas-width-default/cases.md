---
id: cases.canvas-width-default
kind: cases
slice: slice.canvas-width-default
change: chg.2026-11-10.canvas-width-default
status: draft
---

# Cases: slice.canvas-width-default

## 1. What changes
the canvas opened narrower than the PM asked for

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| canvas.set-width | canvas | domain | writes canvas.f.width | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.set-width~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the default width is a layout value; changing it writes no history row, as before | none | two-way | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
