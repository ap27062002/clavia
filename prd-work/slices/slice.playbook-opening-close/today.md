---
slice: slice.playbook-opening-close
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1167
made_at: 2026-11-28T14:00:00Z
status: draft
slice_kind: bug
---

# Today: a playbook that is still opening has no Close

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> On a slow line a lawyer who opens a Playbook from the list cannot leave. The opening frame has no Close until the read ends.

(Atlas LB-1167, from the automated QA run of 2026-11-28, case qa.access.chat-canvas.close-works-during-a-slow-read.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.close.k.input-while-busy.opening-frame-close | rule-differs | canvas.close.k.input-while-busy | the opening frame has no button, so the canvas cannot be closed while the read runs |

Seeds: canvas.close.k.input-while-busy (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close.k.input-while-busy | part-1-chat/canvas/close.md | reads | seed: "nothing blocks the close while one runs and nothing needs to" | t.01 |
| canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | part-1-chat/canvas/close.md | reads | where Close goes: the Playbooks list for a playbook opened over it | t.02 |
| screen.canvas.close | screens/part-1-chat.md | reads | the Close control, "Close (the aria-label and the title)" | t.01 |
| feat.chat-canvas.scope.the-frame | part-1-chat | reads | the action's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookOpening.tsx | main | main | yes | the grey opening frame; its header is two skeleton spans |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | main | main | yes | PlaybookArtifactLive draws the opening frame at three waits; the loaded header's Close runs doClose |
| fe:clavia/artifact/ArtifactViewer.tsx | main | main | yes | the opening frame is also the Suspense fallback while the viewer's code loads |
| fe:clavia/screens/PlaybooksScreen.tsx | main | main | yes | /playbooks/:id opens the playbook with fromList; leaving the route stops it reopening |
| fe:clavia/playbooks/PlaybookDetailsPage.tsx | main | main | yes | the link page draws the same frame; it has Home or Back, never Close |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | While the playbook reads, the canvas shows only PlaybookOpening, whose header has no button: Close cannot be pressed until the read ends. | canvas.close.k.input-while-busy | fe:clavia/playbooks/PlaybookOpening.tsx "export default function PlaybookOpening({ children" | no |
| t.02 | Once read, Close closes the canvas and, opened from the list, goes to /playbooks. | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.fromList) navigate('/playbooks')" | yes |

## 5. Bug class
Code error: the book is right. The opening frame now takes a `closable` flag (set where it is drawn in the canvas);
its Close closes the canvas and goes where the loaded Close goes (`closeTo`, beside `leadButton`). The link page's
frame shows none (open.page), as the loaded link page has no Close. A read answering after Close lands on an unmounted
panel and opens nothing: only the route's effect or a row press opens a playbook.
