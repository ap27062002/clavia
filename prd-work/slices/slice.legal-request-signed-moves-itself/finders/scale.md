---
finder: scale
slice: slice.legal-request-signed-moves-itself
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The signing run decides "every document signed" from one read of the request's documents capped at 200 rows (`Its documents`, offset paging, no total count, removed documents read and then dropped), so on a request with more than 200 document rows, removed ones included, the count of signed against all can be taken on a part of them and the request moves itself to Signed while a document past row 200 is still out | the auto-move is decided from `signed == n` over exactly that read, and Signed is the final status; the run never reads a second page (limits.md, line 1169, 200, legal_document) | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "List toSign = docRows.findAll { relevant(it)" |

The four app/src limits in limits.md (activity 100, counterparties 200, deals 200, connectors 100) are not reached
from the status move, the Status filter or the removed controls; the list counts read a total, not rows
(fe:data/intakeRecords.ts "One row is read; the number is the total"). The read at line 939 runs only on op send,
and DocuSign actions v7's 200-row read feeds its own plan, not the status decision.
