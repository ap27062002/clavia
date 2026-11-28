---
id: hard-parts.slice.chat-row-menu-follows-the-grant
kind: hard-parts
slice: slice.chat-row-menu-follows-the-grant
change: chg.2026-11-28.chat-row-menu-follows-the-grant
status: done
---

# Hard parts: slice.chat-row-menu-follows-the-grant

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched controls, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (none; the PM team is the reference) | finders/reference.md | 0 |
| findings | the findings folder | finders/findings.md | 0 |
| scale | read limits in the touched code | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.chat-row-menu-follows-the-grant-1 | The record read behind the grant takes about 3 seconds on QA. | Hiding Rename until then makes it pop in for the owner. | code.1 | fe:data/chatShare.ts "export function useCaseAccess(caseId: string | undefined)" | closed: the items are drawn but cannot be picked while the grant is read, then stay or go; the read is cached per chat, so a second open is at once | closed |
| hp.chat-row-menu-follows-the-grant-2 | A Commenter's History row offers nothing at all. | An empty menu box would open. | code.2 | fe:clavia/history/chatRowActions.tsx "a row that offers nothing" | closed: no box opens when the menu has no item (checked in the browser) | closed |
| hp.chat-row-menu-follows-the-grant-3 | The same hook draws the rail and the History page. | A change for one reaches the other. | code.3 | fe:clavia/Shell.tsx "useChatRowMenu({ withPin: true" | closed: both follow the same rule, as the book's rows for both say; both checked | closed |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored field is touched |
| Scale and read limits | does not apply: one record read per row menu opened, cached |
| Abuse | does not apply: nothing new is written |
| Who may do it | closed: the menus now follow the decided rule chat-thread.r.only-the-starter-may-read-it; no new permission |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: no link is touched |
| History that must survive a delete | does not apply: no history row is touched |
| People part way through | does not apply: no run, queue or membership is touched |
| Different behaviour per kind | does not apply: no kind list is read |
| Two things at the same time | does not apply: a read only |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored data moves |
