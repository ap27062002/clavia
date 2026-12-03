---
id: dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50
kind: decision
title: The chat and what it opened split 30/70 at most and 50/50 at least
status: agreed
---

# The chat and what it opened split 30/70 at most and 50/50 at least

## 1. Question
The panel beside a chat and the chat itself followed no one rule: the book's target said the chat keeps about 38 per cent
(360 to 520 pixels), the canvas of today opens at 70% with pixel floors of 380 for the canvas and 360 for the chat, and
the playbook's split was an open question. What are the limits of the split?

## 2. Choice

```decision
id: dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50
question: What are the limits of the split between a chat and what it opened on its right?
options: [the canvas 70% and the chat 30% at its widest, 50% each at its narrowest, of the space the two share beside the rail; it opens at its widest | keep the chat at about 38 per cent, between 360 and 520 pixels | keep today's pixel floors, 380 for the canvas and 360 for the chat]
chosen: the canvas 70% and the chat 30% at its widest, 50% each at its narrowest, of the space the two share beside the rail; it opens at its widest
reason: Vinay Khatri on Atlas LB-2135, 2026-12-03: pm:request-2026-12-03-chat-and-panel-split.md "When the panel is expanded to its widest, the chat takes 30% and the template 70%. At its narrowest, the chat and the template take 50% each. The same split applies wherever a chat sits left and what it opened sits right." He answered the factory's question with "2" (change the book): pm:request-2026-12-03-chat-and-panel-split.md "change the book where it disagrees. Not a PM question." The PM, Apoorva Ankit, confirms it in the pull request's review.
door: two-way
decided_by: Vinay Khatri
date: 2026-12-03
answers: [q.canvas-playbook-beside-its-chat-width]
changes: [canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest, canvas.set-width.r.neither-side-may-be-squeezed-away, canvas.f.width, q.canvas-playbook-beside-its-chat-width, canvas.set-width.t.no-limit-shown]
may_change_if: the PM team names another split, or a chat at 30% of a small window proves too narrow to write in
```

## 3. Why

The rule covers each chat with a panel open on its right, whatever the panel holds: a template in Edit with Chat, Describe, Upload or Extract, a
playbook in its chat, and a request. The percentages are of the space the two share: the main area beside the rail, less
the 7-pixel line between them. The ticket names no opening width, so the canvas keeps the one it had, 70% (LB-525), which
is now also its widest.

**The pixel floors go.** The old floors (380 for the canvas, 360 for the chat) would hold the chat above 30% on most
laptop windows and push the canvas under 50% on a small one, which the ticket forbids. Below the narrow-window width the
canvas takes the whole main area anyway (canvas.r.on-a-narrow-window-it-covers-the-conversation), so the smallest chat the
split can leave is 30% of a main area about 720 pixels wide (a 1001-pixel window less the 280-pixel rail), about 215 pixels.

**Two-way.** It stores nothing, writes no history row, sends nothing and reaches no permission. The width lives in the
tab's memory as before. Going back is a code change with nothing lost.
