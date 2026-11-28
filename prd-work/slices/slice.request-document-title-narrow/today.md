---
slice: slice.request-document-title-narrow
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1416
made_at: 2026-11-28T14:00:00Z
status: draft
slice_kind: bug
---

# Today: a request document's name runs under its side view's header buttons

The code was read on origin/main (2026-11-28). The numbers are the QA run's (VITE_SIDE_PANE=1, VITE_DOCUMENT_EDITING=1).

## 1. The ask
> Side view title runs under its header buttons at 1024 and 768. The six header buttons must stay whole and not overlap; the title ends with … before the first button.

(Atlas LB-1416, from the automated QA run of 2026-11-28, case qa.ui.part-4-requests-screens.narrow-1024-and-768.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.r.on-a-narrow-window-it-covers-the-conversation.request-document-title-under-buttons | rule-differs | canvas.r.on-a-narrow-window-it-covers-the-conversation | the name is drawn at its full width under the buttons |

Seeds: canvas.r.on-a-narrow-window-it-covers-the-conversation (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.r.on-a-narrow-window-it-covers-the-conversation | part-1-chat/canvas/00-about.md | reads | seed: "give the canvas the whole main area and the conversation no width at all" | t.01 |
| screen.request-document-artifact | screens/part-4-requests.md | reads | the side view whose header this is | t.01 |
| feat.chat-canvas.scope.layout | part-1-chat/feature-chat-canvas.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | main | main | yes | the header: .deck-top-l with .deck-title (name, then request number and version), then .deck-top-actions with the buttons |
| fe:clavia/clavia.css | main | main | yes | .deck-title-name has ellipsis and min-width 0; the request document's .deck-title is a column with align-items flex-start |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The column's flex-start sizes the name to its text, not to the title's width, so overflow hidden and the ellipsis never cut it, and it runs under the buttons. | canvas.r.on-a-narrow-window-it-covers-the-conversation | fe:clavia/clavia.css ".deck-view[data-kind=\"request-document\"] .deck-title { flex-direction: column; align-items: flex-start; gap: 0; }" | no |

## 5. Bug class
Code error: the book is right. The name and the line under it are held to the title's width (max-width 100%), so
the name ends with … before the first button; the buttons keep flex none and are not changed.
