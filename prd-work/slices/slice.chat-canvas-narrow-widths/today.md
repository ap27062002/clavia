---
slice: slice.chat-canvas-narrow-widths
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1410
made_at: 2026-11-28T13:20:00Z
status: draft
slice_kind: bug
---

# Today: the chat's canvas leaves the conversation 353px, and at 768 it leaves an empty column

The code was read on origin/main (2026-11-28). The numbers are the QA run's.

## 1. The ask
> Drag far left gives columns 353px 7px 2144px (the chat under 360). At 768 an empty 227px column shows and the side view is only 485px.

(Atlas LB-1410 and LB-1170, from the automated QA run of 2026-11-28, cases qa.access.chat-canvas.wide-window-limits-hold and qa.ui.chat-canvas.canvas-narrow-1024-and-768.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.split-line-not-counted | rule-differs | canvas.set-width.r.neither-side-may-be-squeezed-away | the 7px split eats into the conversation's 360 |
| rule-differs:canvas.r.on-a-narrow-window-it-covers-the-conversation.two-tracks-for-three-columns | rule-differs | canvas.r.on-a-narrow-window-it-covers-the-conversation | two tracks for three columns at 1000px or less |

Seeds: canvas.set-width.r.neither-side-may-be-squeezed-away, canvas.r.on-a-narrow-window-it-covers-the-conversation (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.set-width.r.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | reads | seed: "keeping the canvas at least 380 pixels wide and leaving the conversation at least 360 pixels" | t.01, t.02 |
| canvas.r.on-a-narrow-window-it-covers-the-conversation | part-1-chat/canvas/00-about.md | reads | seed: "give the canvas the whole main area and the conversation no width at all" | t.03 |
| feat.chat-canvas.scope.width | part-1-chat/feature-chat-canvas.md | reads | the gap rows' home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/splitDrag.ts | main | main | yes | clampPaneWidth caps the pane at the host width minus 360; dragSplit passes the host's whole clientWidth |
| fe:clavia/artifact/ArtifactPanel.tsx | main | main | yes | the chat's split, a 7px grid column of .main, drags --artifact-w |
| fe:clavia/intake/RequestPage.tsx | main | main | yes | the request page's document pane also calls dragSplit; its line is not a column of its own |
| fe:clavia/clavia.css | main | main | yes | the default --artifact-w and the 1000px media rule |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A drag far left caps the pane at host minus 360, and the 7px split comes out of the conversation, which is left 353. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/shared/splitDrag.ts "Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))" | no |
| t.02 | The default width is min(70%, 100% - 360px), so at 1024 the conversation is 353. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | no |
| t.03 | At 1000px or less the grid has two tracks; the split is column 2 and the panel column 3, an implicit auto column, so the 1fr track shows empty beside it. | canvas.r.on-a-narrow-window-it-covers-the-conversation | fe:clavia/clavia.css "grid-template-columns: 0 minmax(0, 1fr)" | no |

## 5. Bug class
Code error: the book is right. dragSplit takes an optional gutter (the line's own width), passed only by the chat's
ArtifactPanel (7px), so the request page's document pane is unchanged; the default width keeps 367px; the 1000px rule
gets three tracks (0 0 1fr).
