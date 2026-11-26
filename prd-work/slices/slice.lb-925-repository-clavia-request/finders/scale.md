---
finder: scale
slice: slice.lb-925-repository-clavia-request
status: done
---
# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: every row of limits.md is `not shown`; the request half adds one read, Check v14's legal_request lookup by id with limit 1, and the only page-sized read near it (n_pairD, 500 documents of one envelope) cannot be reached by a real DocuSign envelope.
