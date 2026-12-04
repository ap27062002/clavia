---
id: bugs.lb-1988-review-table-cells-and-columns
slice: slice.lb-1988-review-table-cells-and-columns
---

# Bugs found during slice.lb-1988-review-table-cells-and-columns

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.review-table-screen-is-absent | S1 | No review table screen exists: no route takes a table's id, the list's Open toasts a placeholder, and the sample store holds no way to put back what it removes, no state that a re-run leaves a new answer to accept, and no verification that clears a flag; the book names the table, its cell card, its column card and menu, the Add columns dialog and their acts | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "opens with LB-1988." | code | book is right: feat.review-table-screen | chg.2026-12-03.lb-1988-review-table-cells-and-columns (no page of prd/ changes: every row keeps its text and the code follows it) | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, so the line already caught this itself
(`bugs.py` "a bug the line caught itself starts no hunt"). The one brother found by reading: the list's own
Delete table and Edit question placeholders name this same ticket, and they are closed by this ticket's own
screens (d.11); nothing else in `app/src` toasts a placeholder for a Review Tables control.