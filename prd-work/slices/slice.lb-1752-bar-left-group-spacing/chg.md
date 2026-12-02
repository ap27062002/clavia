---
id: chg.2026-12-01.lb-1752-bar-left-group-spacing
kind: change
title: The chat input's left controls stand the prototype's own gap apart
slice: slice.lb-1752-bar-left-group-spacing
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# The chat input's left controls stand the prototype's own gap apart

## 1. Why
LB-1752 (Atlas, Bug, UI, parent LB-1681): the gaps between the chat input's left controls (+, @,
Improve Prompt, Save prompt) did not match the prototype. Measured by computed style on both sides,
the only difference is Save as prompt: it carries `margin: 0 0 0 -4px` and is tucked 4px into
Improve Prompt, so their hit areas overlap, where the prototype's own bar stands its 28px controls
0px apart (t.02, d.01). Everything else — the bar's own gap, the buttons' size and hit area, the
box's left edge to the first control, and the docked line under the box — already measures the
prototype's numbers (t.01, t.03, t.04). The fix is app/src only: one margin in
`fe:clavia/chat/prompts/prompts.css`. No backend change, no order change, and the book's rows are
kept as they are (the rule fixes the order and gives no gap, so the prototype decides the spacing).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | n/a | part-1-chat/chat-thread/attach-context.md | kept as written; the code now follows it; why: rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves.lb-1752, t.02, d.01 |
| screen.composer | n/a | screens/part-1-chat.md | kept as written; the code now follows it; why: rule-differs:screen.composer.lb-1752, t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1752-bar-left-group-spacing
why: Save as prompt stood 4px inside Improve Prompt, against the prototype's own 0px between the bar's left controls
decisions: []
added: []
changed: []
removed: []
```
