---
id: bugs.legal-review-table-restore-edge
slice: slice.legal-review-table-restore-edge
---

# Bugs found during slice.legal-review-table-restore-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-second-restore-writes-the-table | S1 | A restore that arrives for a review table that is already Active is written again: the status is set, Last updated moves and a history row `restored the table` is pushed, where the book's rule says such a restore changes nothing and shows the table as it is now (Atlas LB-1957) | fe:data/reviewTables.ts "t.status = status" | code | book is right: legal-review-table.restore.r.only-an-archived-table-is-restored | n/a | n/a |
