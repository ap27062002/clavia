---
id: cases.lb-2135-chat-and-panel-split
kind: cases
slice: slice.lb-2135-chat-and-panel-split
change: chg.2026-12-03.lb-2135-chat-and-panel-split
status: draft
---

# Cases: slice.lb-2135-chat-and-panel-split

## 1. What changes
The canvas beside a chat opens at 70% of the space the two share beside the rail (the chat 30%), and a drag stops at 30/70 and at 50/50, a later window resize keeping the width inside the same shares. The 380 and 360 pixel floors go beside a chat; a request's own page keeps them (Vinay Khatri, 2026-12-03, Atlas LB-2135).

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| canvas.lay-out-the-chat-and-the-panel | canvas | domain | chg names canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | yes |
| canvas.set-width | canvas | domain | chg names canvas.set-width.r.neither-side-may-be-squeezed-away | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.lay-out-the-chat-and-the-panel~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the width lives in the tab's memory only; it stores nothing and writes no history row | none | two-way | see dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50 |
| canvas.set-width~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the width lives in the tab's memory only; it stores nothing and writes no history row | none | two-way | see dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50 |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.set-width~comments-open | other | canvas.set-width.r.neither-side-may-be-squeezed-away | the canvas 50% to 70% of the space it shares with the chat | keep | with the chat's Comments open, the shares are of the space left beside Comments, as the rule says for every chat with a panel on its right; chg.md section 1's "three quarters" line is older than the review fix | none | two-way | see dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50 |
| canvas.set-width~request-page | other | canvas.set-width.r.neither-side-may-be-squeezed-away | a request's own page and its document pane keep their pixel floors | keep | a request page is not a chat; the shared drag keeps its floors there | none | two-way | fe:clavia/shared/splitDrag.ts "return Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))" |
| canvas.set-width~window-resize | other | canvas.set-width.r.neither-side-may-be-squeezed-away | a resize after a drag keeps the width inside the same two limits | keep | a dragged width is held inside the 50% to 70% shares on a resize, a rail fold or Comments opening | none | two-way | see dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50 |

## 8. Questions
None: no questions yet.
