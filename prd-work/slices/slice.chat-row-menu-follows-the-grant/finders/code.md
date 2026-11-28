---
finder: code
slice: slice.chat-row-menu-follows-the-grant
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The record read behind the grant takes about 3 seconds on QA. | Hiding Rename until then makes it pop in for the owner. | fe:data/chatShare.ts "export function useCaseAccess(caseId: string | undefined)" | closed: the items are drawn but cannot be picked while the grant is read, then stay or go; the read is cached per chat, so a second open is at once |
| code.2 | A Commenter's History row offers nothing at all. | An empty menu box would open. | fe:clavia/history/chatRowActions.tsx "a row that offers nothing" | closed: no box opens when the menu has no item (checked in the browser) |
| code.3 | The same hook draws the rail and the History page. | A change for one reaches the other. | fe:clavia/Shell.tsx "useChatRowMenu({ withPin: true" | closed: both follow the same rule, as the book's rows for both say; both checked |
