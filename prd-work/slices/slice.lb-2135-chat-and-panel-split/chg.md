---
id: chg.2026-12-03.lb-2135-chat-and-panel-split
kind: change
title: The chat and what it opened split 30/70 at most and 50/50 at least
status: open
slice: slice.lb-2135-chat-and-panel-split
---

# The chat and what it opened split 30/70 at most and 50/50 at least

## 1. Why
Vinay Khatri decided on 2026-12-03, on Atlas LB-2135 (prd-work/pm/request-2026-12-03-chat-and-panel-split.md), that
wherever a chat sits left and what it opened sits right, the canvas takes 70% and the chat 30% at its widest, and each
takes 50% at its narrowest, of the space the two share beside the rail; and that the book changes where it disagrees.
The canvas still opens at 70% (LB-525), now also its widest. The 380- and 360-pixel floors of a drag, and the Chat PRD's
38 per cent between 360 and 520 pixels, are replaced. Full screen and the narrow window are unchanged. Carried by
dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50, which also answers q.canvas-playbook-beside-its-chat-width.

Not done here: the narrow-window width differs between the target (960 pixels,
canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen) and today (1000 pixels,
canvas.r.on-a-narrow-window-it-covers-the-conversation). The ticket does not touch it, and both still hold beside the new
limits. A request's own page and its document pane are not a chat and keep their pixel floors. The chat's Comments
column, when open, still narrows the canvas to three quarters of its width, as before.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | changed | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | the panel opens at 70%, the chat 30%; a drag stops at 30/70 and 50/50; why: request |
| canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor | changed | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | the chat at 30%, the editor at 70%, a drag stopping at 50/50; why: request |
| canvas.set-width.r.neither-side-may-be-squeezed-away | changed | part-1-chat/canvas/set-width.md | the canvas 50% to 70%, the chat 50% to 30%, kept on a window resize; no pixel floor; why: request |
| canvas.set-width.x.neither-side-may-be-squeezed-away | changed | part-1-chat/canvas/set-width.md | the drags stop at 50/50 and 70/30; why: request |
| canvas.set-width.t.no-limit-shown | changed | part-1-chat/canvas/set-width.md | the limits named as shares; why: request |
| canvas.f.width | changed | part-1-chat/canvas/00-about.md | 70% of the space beside the rail, a dragged width held between 50% and 70%; why: request |
| q.canvas-playbook-beside-its-chat-width | changed | part-1-chat/canvas/00-about.md | answered: 70/30 as it opens and at its widest, 50/50 at its narrowest; why: request |
| journeys (two steps naming the split) | changed | journeys.md | the chat at 30% and the canvas at 70%; why: request |
| dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50 | added | decisions/dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50.md | new; why: request |
| proof rows naming the old limits (5) | changed | proofs.md | the limits read as shares of the space beside the rail; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-2135-chat-and-panel-split
why: Vinay Khatri, 2026-12-03, Atlas LB-2135: the chat and what it opened split 30/70 at most and 50/50 at least, in every chat with something open on its right
decisions: [dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50]
added: [dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50]
changed: [canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest, canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor, canvas.set-width.r.neither-side-may-be-squeezed-away, canvas.set-width.x.neither-side-may-be-squeezed-away, canvas.set-width.t.no-limit-shown, canvas.f.width, q.canvas-playbook-beside-its-chat-width]
removed: []
```
