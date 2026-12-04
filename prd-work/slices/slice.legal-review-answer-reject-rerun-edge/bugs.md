---
id: bugs.lb-1831-reject-rerun-history-line
slice: slice.legal-review-answer-reject-rerun-edge
---

# Bugs found during slice.legal-review-answer-reject-rerun-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.reject-history-says-rejected | S1 | a Reject under a re-run's reading wrote History's line `rejected a new reading`, not the book's `kept <old> over the re-run <new>` | fe:data/reviewTables.ts "touch(tableId, 'rejected a new reading')" | code | book is right: legal-review-answer.reject-rerun.t.history-kept | n/a | n/a |
