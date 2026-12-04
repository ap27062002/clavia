---
finder: code
slice: slice.legal-review-table-restore-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `setStatus` is shared by Archive and Restore, so a guard written for the status alone would also stop an Archive of an already Archived table | the ticket is about Restore only; the book's rule names the already-Active table, and Archive's own rule (legal-review-table.archive.r.list-row-owner-legal-admins-only) is offered on an Active row, so a blanket "already in that status changes nothing" would reach a case this ticket does not cover | fe:data/reviewTables.ts "return setStatus(tableId, 'archived', 'archived the table')" |
| code.2 | The same write is the one that touches Last updated and the history row, so returning early must return the record as it is and write neither | `touch` is called inside `setStatus`, and it does both writes; returning before it is the whole change, and returning the record without them is what keeps the list reading Active | fe:data/reviewTables.ts "t.status = status" |
| code.3 | The list decides which row menu item to show from the status the row was drawn with, so a page still showing an Archived row is the one way a second restore is sent | `mayUseRowItem('restore')` refuses an Archived-only check on a refreshed row, so the guard must live in the store, not only in the screen | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "if (row.status === 'active') {" |
