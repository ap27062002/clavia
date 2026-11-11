---
slice: slice.canvas-set-width-request-doc-pane
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb584
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the line between a request and its document cannot be dragged

The code was read on origin/main 3424187f, before PR #476 (LB-270, Intake QA). On main the request page
(`app/src/clavia/intake/RequestPage.tsx`) drew no line between the request and its open document: the
sheet styled `.rqp-split` and `.rqp.is-dragging`, copied from the prototype, but no element carried the
class, so the document pane kept the page's own `minmax(0, 1.08fr)` share. On main the chat's canvas
drag lived inside `app/src/clavia/artifact/ArtifactPanel.tsx`
(`Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))`). The PR moves that drag into
`fe:clavia/shared/splitDrag.ts`, used by both, and draws the request page's line. The claims quote the PR's code.

## 1. The ask
> Request page: the line between the request and its document should drag, as the chat canvas's does

(Atlas LB-584, a child of LB-270 "Intake QA | Identified Issues". The prototype's request page has the
line: proto:src/modules-work.js "'aria-label': 'Resize the panes'".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.request-page-doc-pane | rule-differs | canvas.set-width.r.neither-side-may-be-squeezed-away | the request page drew no line between the request and its document, so the document pane could not be resized |

Seeds given to find_touched.py: canvas.f.width.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.f.width | part-1-chat/canvas/00-about.md | reads | seed; the chat canvas's kept width, which the request page's width copies in kind but does not share | t.01 |
| canvas | part-1-chat/canvas/00-about.md | not touched | a row of the thing; the chat canvas's behaviour is unchanged | n/a: the chat canvas is unchanged |
| canvas.set-width.r.the-width-is-kept-when-the-drag-ends | part-1-chat/canvas/set-width.md | changes | added by reader: its source quote follows the drag moved to shared/splitDrag.ts (done in this PR) | t.01 |
| canvas.set-width.r.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | changes | added by reader: gap row; its source follows the move; the request page's line borrows its limits, which no book row says | t.01, t.02 |
| canvas.set-width.r.each-tab-keeps-its-own-width | part-1-chat/canvas/set-width.md | changes | added by reader: its source quote follows the move (done in this PR) | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/splitDrag.ts | n/a | n/a | yes | added by reader: new in this PR; the drag and its clamp, shared |
| fe:clavia/artifact/ArtifactPanel.tsx | n/a | n/a | yes | added by reader: the chat canvas's line, now calling the shared drag |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the request page; draws the new line and keeps its share |
| fe:clavia/intake/docPaneWidth.ts | n/a | n/a | yes | added by reader: new in this PR; the request page's kept share, in memory |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.rqp-split` and the dragged columns |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat canvas's drag is unchanged: the same clamp, 380 for the pane and 360 for the page, now in one shared function, and the width is kept when the drag ends. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/shared/splitDrag.ts "Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))" | yes |
| t.02 | The request page now draws a line between the request and its document that drags, held at the same two limits; on main there was none. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/intake/RequestPage.tsx "tabIndex={0} onPointerDown={dragDoc} />" | not-in-book |
| t.03 | The request page keeps the dragged share in memory for every request until the page is reloaded, apart from the chat canvas's width. | none | fe:clavia/intake/docPaneWidth.ts "export const useDocPaneStore = create" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the share lives in memory (zustand); nothing stored | 0 |
| used-by | grep for `dragSplit` and `clampPaneWidth` in app/src: ArtifactPanel.tsx and RequestPage.tsx | 0 |
| history | none: a drag writes nothing | 0 |
| timer | none | 0 |
| shared-code | the drag moved from ArtifactPanel.tsx to shared/splitDrag.ts, used by the canvas and the request page | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the chat canvas and the request page | the shared drag | shared/splitDrag.ts | a change to the clamp now moves both lines; the canvas's book quotes moved with it in this PR | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/artifact/ArtifactPanel.tsx "end: (w) => setWidth(w)," |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02, t.03 | canvas.set-width.r.neither-side-may-be-squeezed-away | the limits of the line between the conversation and the canvas; nothing about the request page's line, which has no screens row or rule | the request page's line drags at the same limits and its share is kept until reload | missing-in-book |

## 7. Already true?
Answer: no
- On main the request page had no line to drag (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The book has no screens row or rule for the request page's line: how it drags, its limits, whether the width is kept and for how long. Built as the canvas's line (t.02, t.03); a question for the PM, not written here. | no | t.02, t.03 |
