---
slice: slice.chat-row-menu-follows-the-grant
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1260
made_at: 2026-11-28T15:00:00Z
status: draft
slice_kind: bug
---

# Today: a Commenter on a shared chat is offered Rename from the rail and History row menu

The code was read on origin/main (7cf65fc85).

## 1. The ask
> A Commenter can Rename a shared chat from the rail menu.

(Atlas LB-1260, from the automated QA run of 2026-11-28, case qa.access.chat-threads.who-may-commenter-cannot-rename-or-delete.)

| gap id | kind | book id | code does |
|---|---|---|---|
| access:screen.rail.row-rename.commenter-offered-rename | access | screen.rail.row-rename | the row menu reads the list's merged rights, which give every user EDIT |

Seeds: chat-thread.r.only-the-starter-may-read-it (the ticket's book id), screen.rail.row-rename, screen.rail.row-delete, screen.history-screen.row-rename, screen.history-screen.row-delete.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.r.only-the-starter-may-read-it | part-1-chat/chat-thread/00-about.md | reads | seed: "so a Commenter reads and comments and does nothing else" | t.01, t.02 |
| screen.rail.row-rename | screens/part-1-chat.md | reads | Rename in the rail row's menu | t.01 |
| screen.rail.row-delete | screens/part-1-chat.md | reads | Delete in the rail row's menu | t.01 |
| screen.history-screen.row-rename | screens/part-1-chat.md | reads | the History page's row menu, the same code | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/history/chatRowActions.tsx | main | main | yes | builds the rail and History row menus; Rename and Delete follow mayDo on the list's rights |
| fe:data/chatCase.ts | main | main | yes | mayDo reads userPermissions, which carry the app-wide role |
| fe:data/chatShare.ts | main | main | yes | caseAccessOf and useCaseAccess: the person's own grant, which the header already follows |
| fe:clavia/chat/CaseChatHeader.tsx | main | main | yes | the header's name menu offers Rename on chatCase.can.canEdit, the grant |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The rail row menu offers Rename whenever the list's rights hold EDIT, which every user holds through the app-wide role. | chat-thread.r.only-the-starter-may-read-it | fe:data/chatCase.ts "May the reader do this to a conversation? ALL covers every right" | no |
| t.02 | The header already follows the person's own grant on the chat, so it offered a Commenter only Pin. | chat-thread.r.only-the-starter-may-read-it | fe:data/chatShare.ts "the platform's app-wide" | yes |

## 5. Bug class
Code error: the book is right. The row menu (rail and History) now reads the open row's own grant with useCaseAccess, as the header does, and offers Rename only on canEdit and Delete only on canDelete. While the grant is read the items are drawn but cannot be picked; a row that offers nothing opens no empty box. The server-side check (the case update taking a name change from a Commenter) is a backend change, commented on the ticket.
