---
id: chg.2026-11-28.chat-doc-gone-no-panel
kind: change
title: A chat whose document left the request opens no side view
slice: slice.chat-doc-gone-no-panel
status: open
---

# A chat whose document left the request opens no side view

## 1. Why
LB-1255 (QA run 2026-11-28): a chat reopened after its document was deleted still opened the side view. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | n/a | part-4-requests/legal-document/propose-edits-by-chat.md | kept as written; the code now follows it; why: rule-differs:legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel.no-panel-opens, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.chat-doc-gone-no-panel
why: the panel opens only for a document still on the request; the book is kept
decisions: []
added: []
changed: []
removed: []
```
