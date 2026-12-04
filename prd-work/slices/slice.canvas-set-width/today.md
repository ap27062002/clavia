---
slice: slice.canvas-set-width
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb-2050
made_at: 2026-12-04T05:35:00Z
status: draft
slice_kind: bug
---

# Today: the resize line between the chat and the canvas answers no key

The line between the conversation and the canvas takes the focus, is announced as a separator
that resizes the canvas, and its only handler is a pointer press. Arrow keys, Home and End do
nothing, though the book's decided rule says they must move it within the same two limits a drag
is held to (50% to 70% of the room beside the rail).

## 1. The ask
> Chat canvas | Width | The canvas | The arrow keys, Home and End move the line between chat and canvas

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:code-the-resize-line-still-answers-canvas-set-width | rule-differs | canvas.set-width.r.the-keyboard-moves-the-line | The separator takes the focus (tabIndex 0) but has only a pointer handler, so arrow keys, Home and End do nothing. |

Seeds given to find_touched.py: canvas.set-width.r.the-keyboard-moves-the-line, canvas.set-width.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | the thing whose field holds the width; the fix changes only how the line answers keys | n/a: the fix changes only the key handling on the line |
| canvas.c.kind-opens-beside | part-1-chat/canvas/00-about.md | not touched | a row of the thing; no kind changes | n/a: no kind changes |
| canvas.c.on-its-own-page | part-1-chat/canvas/00-about.md | not touched | a row of the thing; the page's own canvas is not a chat | n/a: no condition changes |
| canvas.f.width | part-1-chat/canvas/00-about.md | reads | the width the keys write, kept the way the drag keeps it | t.03 |
| canvas.history.none | part-1-chat/canvas/00-about.md | not touched | resizing writes no history row | n/a: no history row is written |
| canvas.keep.lives-in-the-browser | part-1-chat/canvas/00-about.md | not touched | the width still lives in the browser store only | n/a: nothing stored changes |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | a link row of the thing; no link is read or written | n/a: no link is touched |
| canvas.l.request-draft | part-1-chat/canvas/00-about.md | not touched | a link row of the thing; no link is read or written | n/a: no link is touched |
| canvas.l.review-table | part-1-chat/canvas/00-about.md | not touched | a link row of the thing; no link is read or written | n/a: no link is touched |
| canvas.l.template | part-1-chat/canvas/00-about.md | not touched | a link row of the thing; no link is read or written | n/a: no link is touched |
| canvas.s.beside | part-1-chat/canvas/00-about.md | reads | the state the keys act in: a canvas open beside its conversation | t.01 |
| canvas.s.closed | part-1-chat/canvas/00-about.md | reads | with nothing open the line takes no pointer and answers no key either | t.06 |
| canvas.s.full-screen | part-1-chat/canvas/00-about.md | reads | full screen the line takes no pointer and answers no key either | t.06 |
| canvas.s.older-version | part-1-chat/canvas/00-about.md | not touched | a state of the thing; the keys do not depend on it | n/a: no state changes |
| canvas.set-width | part-1-chat/canvas/set-width.md | reads | the action the keys perform; the fix adds no new action | t.01 |
| canvas.set-width.k.changed-while-open | part-1-chat/canvas/set-width.md | not touched | a case of the action; the width lives outside the open record | n/a: no case changes |
| canvas.set-width.k.copy | part-1-chat/canvas/set-width.md | not touched | a case of the action; nothing is copied | n/a: no case changes |
| canvas.set-width.k.input-while-busy | part-1-chat/canvas/set-width.md | not touched | a case of the action; the keys write one browser store and call nothing | n/a: no call of its own to be busy during |
| canvas.set-width.k.outside | part-1-chat/canvas/set-width.md | not touched | a case of the action; letting go is a drag's case, not a key's | n/a: no case changes |
| canvas.set-width.k.same-time | part-1-chat/canvas/set-width.md | not touched | a case of the action; two tabs keep their own width as today | n/a: no case changes |
| canvas.set-width.k.time | part-1-chat/canvas/set-width.md | not touched | a case of the action; the width is kept the moment the key is pressed | n/a: nothing about it is timed |
| canvas.set-width.k.who-may | part-1-chat/canvas/set-width.md | reads | the action's who-may case, which the keyboard rule carries | t.01 |
| canvas.set-width.r.a-review-tables-width-is-kept-for-the-person | part-1-chat/canvas/set-width.md | not touched | the review table's divider is another control, built elsewhere | n/a: the review table's divider is out of this slice |
| canvas.set-width.r.each-tab-keeps-its-own-width | part-1-chat/canvas/set-width.md | not touched | a drag in one tab leaves other tabs alone; the keys write the same store | n/a: no tab behaviour changes |
| canvas.set-width.r.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | reads | the two limits the keys must share with the drag: canvas 50% to 70% of the room | t.04, t.05 |
| canvas.set-width.r.the-keyboard-moves-the-line | part-1-chat/canvas/set-width.md | changes | the seed and gap row; the code must follow it | t.01, t.02 |
| canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it | part-1-chat/canvas/set-width.md | reads | the removed rule that records what the line answers today | t.01 |
| canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen | part-1-chat/canvas/set-width.md | reads | the states in which the line answers nothing, which the keys must keep | t.06 |
| canvas.set-width.r.the-width-is-kept-when-the-drag-ends | part-1-chat/canvas/set-width.md | reads | the width the keys keep is the width a drag keeps | t.03 |
| canvas.set-width.t.no-limit-shown | part-1-chat/canvas/set-width.md | reads | the limit the keys stop at is the one the drag stops at, shown the same way | t.04 |
| canvas.set-width.t.separator | part-1-chat/canvas/set-width.md | reads | the separator words the line is announced with, which the keys now honour | t.01 |
| canvas.set-width.x.the-keyboard-moves-the-line | part-1-chat/canvas/set-width.md | reads | the example the keys must make true | t.01 |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the rule was written under | t.01 |
| screen.canvas.resize | screens/part-1-chat.md | reads | the control that starts the action: the line between the conversation and the canvas | t.01 |
| screen.review-table.divider | screens/part-10-review-tables.md | not touched | another control calling the action; its keys are the review table's own slice | n/a: the review table's divider is out of this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/ArtifactPanel.tsx | n/a | n/a | yes | added by reader: the line, its pointer drag, and the setWidth/canvasWidthStyle writes |
| fe:clavia/shared/splitDrag.ts | n/a | n/a | yes | added by reader: the shared line behaviour, clampCanvasWidth and the two shares |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: a kept width is put back on the main element as --artifact-w |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the split column, its focus ring and the two share variables |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the request page's own line, the other caller of dragSplit |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The line carries the separator role, a name and a focus stop, and its only handler is a pointer press, so no key moves it. | canvas.set-width.r.the-keyboard-moves-the-line | fe:clavia/artifact/ArtifactPanel.tsx "role=\"separator\" aria-orientation=\"vertical\" aria-label=\"Resize artifact panel\" tabIndex={0} onPointerDown={drag}" | no |
| t.02 | The drag binds pointermove, pointerup and pointercancel only: there is no keyboard step or limit-jump path to reuse. | canvas.set-width.r.the-keyboard-moves-the-line | fe:clavia/shared/splitDrag.ts "addEventListener('pointermove', move)" | no |
| t.03 | The width is kept through setWidth and written as canvasWidthStyle, the same write the keys must end on. | canvas.set-width.r.the-width-is-kept-when-the-drag-ends | fe:clavia/artifact/ArtifactPanel.tsx "end: (w) => setWidth(w)," | yes |
| t.04 | A drag is held between CANVAS_MIN 0.5 and CANVAS_MAX 0.7 of the room the conversation and the canvas share. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/shared/splitDrag.ts "return Math.min(room * CANVAS_MAX, Math.max(room * CANVAS_MIN, right - x))" | yes |
| t.05 | A kept width is put back on the main element through the same clamp, so a later resize cannot escape the shares. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/Shell.tsx "canvasWidthStyle(artifactW) } as React.CSSProperties" | yes |
| t.06 | The line takes the focus and shows a focus ring, and while nothing is open or the canvas is full screen it takes no pointer. | canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen | fe:clavia/clavia.css ".split:focus-visible::after { background: var(--text-soft); }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the width is a CSS value and a number in the artifact store; nothing stores it on a record | 0 |
| used-by | grep for --artifact-w, dragSplit and canvasWidthStyle in app/src: ArtifactPanel, Shell, clavia.css and the request page | 0 |
| history | resizing writes nothing (canvas.history.none) | 0 |
| timer | none | 0 |
| shared-code | splitDrag is shared by the canvas's line and the request page's document pane | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the canvas's line | the request page's document pane | n/a: no store | a key handler added inside the shared drag helper would answer keys on the request page's line too, where the book keeps the request page's own pixel floors instead of the chat's shares | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/intake/RequestPage.tsx "onPointerDown={dragDoc} />" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | canvas.set-width.r.the-keyboard-moves-the-line | with the line focused, an arrow key moves it one step and Home or End takes it to that end's limit | the line answers no key at all; only a pointer press does anything | wrong-fact |
| d.02 | t.02 | canvas.set-width.r.the-keyboard-moves-the-line | the keyboard reaches exactly what a drag reaches and no further | there is no keyboard path at all, so the keys reach nothing | wrong-fact |

## 7. Already true?
Answer: no
- The line answers no key today (t.01) and the shared drag helper has no key path to reuse (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How far one arrow press moves the line: the book settles which keys and what each does, and names no step size, so whoever builds it chooses one | no | t.01 |
