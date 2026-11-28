---
id: chg.2026-11-28.chat-row-menu-follows-the-grant
kind: change
title: A chat's row menu follows the person's own grant
slice: slice.chat-row-menu-follows-the-grant
status: open
---

# A chat's row menu follows the person's own grant

## 1. Why
LB-1260 (QA run 2026-11-28): a Commenter was offered Rename from the rail row menu and the rename saved. The book says each control follows its right, so a Commenter does nothing but read and comment. The fix is in app/src only: the rail and History row menus read the open row's own grant (useCaseAccess), the same read the chat header uses. The server refusing the rename is owed by the backend, written on the ticket.
No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.only-the-starter-may-read-it | n/a | part-1-chat/chat-thread/00-about.md | kept as written; the code now follows it; why: access:screen.rail.row-rename.commenter-offered-rename, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.chat-row-menu-follows-the-grant
why: the rail and History row menus offered Rename and Delete on the list's merged rights; they now follow the person's own grant on the chat, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
