---
id: bugs.legal-review-answer-verify-edge
slice: slice.legal-review-answer-verify-edge
---

# Bugs found during slice.legal-review-answer-verify-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.verify-on-two-answers | S1 | the sample store's verifyAnswer verifies an answer that holds two readings, and no undo puts a single answer back (LB-1945) | fe:data/reviewTables.ts "a.verified = verified" | code | book is right: legal-review-answer.verify.r.off-on-two-possible-answers | n/a | n/a |
