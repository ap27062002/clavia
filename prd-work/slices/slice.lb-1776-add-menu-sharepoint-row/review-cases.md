---
slice: slice.lb-1776-add-menu-sharepoint-row
kind: cases-review
round: 1
reviewer: case-reviewer-lb-1776
status: done
checked: [c.menus]
---

# Case review, round 1: slice.lb-1776-add-menu-sharepoint-row

No row is one-way. The sample round 1 fixes is the first of the non-one-way rows (fewer than five of them), `c.menus`; it was checked
against the code that opens the picker and against the book row it names.

| measure | count |
|---|---|
| rows checked | 1 |
| one-way rows checked | 0 |
| findings | 0 |

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | c.menus | unclear | fe:clavia/chat/useSharePoint.ts "const connected = !status.loading && organization === 'connected'" | no | fixed |

r1.01 (unclear, not blocking): the row says the menu draws the SharePoint row after the Repository; the code holds that (the app offers no connect page, `sharePoint.ts` says so), and the row names the book rule it
follows. No change needed; recorded so the count is honest.
