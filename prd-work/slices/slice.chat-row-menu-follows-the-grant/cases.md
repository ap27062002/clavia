---
id: cases.chat-row-menu-follows-the-grant
kind: cases
slice: slice.chat-row-menu-follows-the-grant
change: chg.2026-11-28.chat-row-menu-follows-the-grant
status: draft
---

# Cases: slice.chat-row-menu-follows-the-grant

## 1. What changes
The rail and History row menus offer Rename and Delete on the person's own grant on the chat, not on the list's merged rights. Nothing is stored or sent.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.rename | chat-thread | domain | its menu item is now offered on the grant | yes |
| chat-thread.remove | chat-thread | domain | its menu item is now offered on the grant | yes |

## 3. Ripple rows
None: the change writes nothing, so no link has a ripple to answer.

## 4. Part-way rows
None: no run, queue or membership is touched; a menu already open closes and reopens with the new rule.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: the screen change writes no history row.

## 7. Other rows
| id | case | answer | source |
|---|---|---|---|
| other.1 | the owner opens a row menu | Pin, Rename and Delete, Rename and Delete held for the grant read the first time | fe:clavia/history/chatRowActions.tsx "rowRight" |
| other.2 | a Contributor opens a row menu | Rename only, no Delete | fe:data/chatShare.ts "canEdit: true, canDelete: false" |
| other.3 | a Commenter opens a row menu | Pin in the rail, nothing on History | fe:data/chatShare.ts "canSend: false, canComment: true, canEdit: false" |

## 8. Questions
None: the book already decides who may do this (chat-thread.r.only-the-starter-may-read-it).
