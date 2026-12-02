---
id: chg.2026-11-28.request-document-title-narrow
kind: change
title: A request document's name ends with … before its side view's buttons
slice: slice.request-document-title-narrow
status: open
---

# A request document's name ends with … before its side view's buttons

## 1. Why
LB-1416 (QA run 2026-11-28): in the chat's side view at 1024 and 768, a request document's long name ran under the
header's buttons. The fix is in app/src only, one CSS rule. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.r.on-a-narrow-window-it-covers-the-conversation | n/a | part-1-chat/canvas/00-about.md | kept as written; the code now follows it; why: rule-differs:canvas.r.on-a-narrow-window-it-covers-the-conversation.request-document-title-under-buttons, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.request-document-title-narrow
why: a request document's name ran under its side view's buttons; it is now held to the title's width
decisions: []
added: []
changed: []
removed: []
```
