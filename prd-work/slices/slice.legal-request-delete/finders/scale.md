---
finder: scale
slice: slice.legal-request-delete
status: done
---

# Hard parts found by reading: scale

The change in one sentence: the person a request is assigned to, at any level (so a Junior too), may now delete it, on the server (Delete Request v24) and on both Delete controls.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | Delete Request removes thread lines, comments and documents in one call each, with a page of 1000 and no loop. A request with more than 1000 thread lines (or comments, or documents) loses its first 1000 for good, the recount finds rows left, the request row is kept, and the answer says "Run the delete again". The documents read that drives the Word-file removal and the version count is also one page of 1000, so a document past 1000 keeps its Word file until the second run. | The gate lets the assignee start this run, a Junior included, and the first run is a destructive, unrecoverable part-done one that leaves a live request with its thread gone. The second run is gated again on `pr.assignee`: if the assignee moved the request to someone else in between (or the page was reloaded and the assignee changed), the person who started it can no longer finish it, and only a legal admin can. The old gate had legal admins only, who could always finish. | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Delete every thread line of the request"; be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Run the delete again to finish it"; be:docs/access-rollout/ledger.json "v24: a legal admin or the assignee" |
| scale.2 | The sweep of comments hanging off the request's documents is one page of 1000 and matches only the document ids of the (at most 1000) documents read. Its result is added to the "deleted" count, but the recount that decides part-done reads only comments by request id. A request whose documents carry more than 1000 comments, or has more than 1000 documents, ends `ok: true` with document comments left in storage. | Nothing refuses it: the part-done check cannot see this leftover, so the screen's success toast ("is deleted") is told while comments of a deleted request (privacy: contract text, legal notes) remain. The change puts this irreversible path in the hands of every assignee, not only legal admins, and a delete the gate allows is the only time the sweep runs. | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Sweep comments left hanging off those documents"; be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Comments still left after the delete" |

Checked and not a hard part (0 rows): the gate itself reads one settings row (page limit 1) and the one request by id, so no read limit can make it say yes or no wrongly, whatever the thread length. The contract back-link read (limit 50) refuses on one hit, so a request with 50 or more contracts still refuses. Both screens decide only whether Delete is shown, from the row or request already loaded (`assignee_user_id`), with no page limit on that field; the server decides.
