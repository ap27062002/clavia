---
id: bugs.lb-1874-upload-a-better-copy
slice: slice.legal-review-row-upload-a-better-copy
---

# Bugs found during slice.legal-review-row-upload-a-better-copy

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.unreadable-row-has-no-better-copy | S1 | An Unreadable review-table row draws its hatched lane with an "Upload a better copy" button that has no click handler, no dialog behind it and no store write that replaces the row's file or its kind, where the book names the link, the dialog, the refusal and the row's new reading | fe:clavia/reviewTables/ReviewTableScreen.tsx "Upload a better copy</button>" | code | book is right: legal-review-row.r.an-unreadable-row-says-so-under-its-name | chg.2026-12-04.legal-review-row-upload-a-better-copy (the rows keep their text; the code follows them) | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, so M1 to M6 do not run, and the book already
names the action, its five rules and its dialog's words. Grepped `app/src` for other Review Tables controls that
are drawn with no action behind them (`opens with LB-`, `toast(`, `LB-1990`, `LB-1991`): the list's row items and
the table's later menus name their own tickets, each of which is another ticket of LB-1985, and this ticket's own
button is the one with no handler.
