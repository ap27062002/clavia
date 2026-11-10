---
id: hard-parts.slice.canvas-width-default
kind: hard-parts
slice: slice.canvas-width-default
change: chg.2026-11-10.canvas-width-default
status: draft
---
<!-- TEMPLATE for <book>-work/slices/slice.canvas-width-default/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, merged ("same as hp.<id>" in becomes), dropped (reason in becomes).
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.canvas-width-default

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.examples-name-the-old-width | the examples that name the old 54% | a book example left at 54% would contradict the new default | book.1 | canvas.x.nothing-stores-it | canvas.set-width~canvas.history.none; proof: a reload with no width dragged opens the canvas at 70% of the main area | kept |
| hp.comments-layout-widens-too | the comments-open layout takes 0.75 of the same value | with Comments open the canvas widens too and the conversation narrows | code.1 | fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px minmax(0, calc(var(--artifact-w) * 0.75)) var(--comments-w);" | proof: with a chat's Comments pane open the conversation still has its own column and is not squeezed away | kept |
| hp.narrow-window-floor | the 70% default would squeeze the conversation below the drag floor on a narrow main area | 70% of a narrow main area would leave the conversation too small without the 360-pixel floor | code.2 | fe:clavia/artifact/ArtifactPanel.tsx "const w = Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))" | proof: on a 700-pixel main area the conversation keeps 360 pixels less the split | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored value changes; a dragged width is still pixels in the browser |
| Scale and read limits | does not apply: limits.md lists only CSS positions, none reads data; the 360-pixel floor is hp.narrow-window-floor |
| Abuse | does not apply: a layout default gives nobody anything new |
| Who may do it | does not apply: everyone who opens a canvas gets the same default |
| How it reaches people | does not apply: nothing is sent |
| Links to other things | hp.comments-layout-widens-too |
| History that must survive a delete | does not apply: no history row is written (canvas.history.none) |
| People part way through | does not apply: a canvas already open keeps its width until the page reloads; a dragged width is kept |
| Different behaviour per kind | does not apply: every canvas kind opens at the same default |
| Two things at the same time | does not apply: each tab keeps its own width (canvas.set-width.x.each-tab-keeps-its-own-width) |
| A trigger or timer that runs twice | does not apply: no trigger or timer |
| Old data and the move to the new rule | hp.examples-name-the-old-width |
