---
id: chg.2026-11-28.lb-1367-view-count-keeps-its-room
kind: change
title: The view's count keeps its room, so the filter bar does not move
slice: slice.lb-1367-view-count-keeps-its-room
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# The view's count keeps its room, so the filter bar does not move

## 1. Why
LB-1367 (automated QA run, 2026-11-28). When the count answered, the filter buttons beside it moved right (t.02). The book is right. This is a code error: the book text
is kept, and the code follows it (t.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-intake-list-counts-what-the-server-counts | changed | part-4-requests/legal-request/00-about.md | the book text is kept; the code follows it; why: t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1367-view-count-keeps-its-room
why: the count beside the view's name took only the width of its digits, so the filter buttons moved when it answered; the book text is kept, and the code follows it
decisions: []
added: []
changed: [legal-request.r.the-intake-list-counts-what-the-server-counts]
removed: []
```
