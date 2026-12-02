---
id: tasks.chat-row-menu-follows-the-grant
kind: tasks
slice: slice.chat-row-menu-follows-the-grant
change: chg.2026-11-28.chat-row-menu-follows-the-grant
planned_by: planner-chat-row-menu-follows-the-grant
status: draft
---

# Tasks: slice.chat-row-menu-follows-the-grant

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-threads.scope.rename | the touched action's front matter |
| depth | n/a | no rule is added or changed |
| rows to cover | 1 | chat-thread.r.only-the-starter-may-read-it (kept, now followed) |
| rows that need no build | 0 | section 4 |
| rows to build | 1 | the code change below |
| proofs | 1 | prd/proofs.md proof.chat-link-commenter-share-reads-and-comments |
| build items | 1 | section 3 |
| layers | 1 | ui |
| data moves | 0 | nothing stored changes |

## 2. Build items
One frontend item, task.1. The server refusing a Commenter's name change is a backend change, commented on LB-1260.

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task.1 | rail and History row menus read the open row's grant (useCaseAccess) and offer Rename on canEdit, Delete on canDelete; rowRight is tested | frontend | fe:clavia/history/chatRowActions.tsx | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-commenter-share-reads-and-comments | none | ui | none: built by hand in app/ | n/a | none |

## 4. Rows that need no build
None.

## 5. Read limits
None relevant: one record read per opened row menu.

## 6. Notes for the person
The case update still takes a name change from a Commenter when sent directly. That backend check is written on LB-1260 for the backend team.
