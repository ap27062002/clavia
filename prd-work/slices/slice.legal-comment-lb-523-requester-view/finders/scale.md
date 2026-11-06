---
finder: scale
slice: slice.legal-comment-lb-523-requester-view
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The comment half of the one Messages list is the newest 200 threads (one page, offset 0) and the view never asks for more, while the line half pages back with Show earlier messages; a request with more than 200 threads that reach the person loses the oldest ones, and pressing Show earlier messages never brings them | the change puts both halves in one newest-first list with one "earlier" control, so the reader expects the list to reach its end; the requester view's comment-reply control runs this read (useRequestComments, List Comments (gated)) | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "Only the threads that mention the caller, newest first" (limit 200, line 959) · fe:data/intakeRecords.ts "export const COMMENT_LIMIT = 200" |
| scale.2 | Legal previewing the view is sent the newest 200 threads of the whole request and the screen then keeps only those that reach the submitter, so on a request with more than 200 threads the preview misses submitter threads the submitter does see | the cap is applied before the narrowing for legal (line 785), after it for everyone else (line 959) | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "Every comment thread, newest first" (limit 200, line 785) · fe:clavia/intake/RequesterPortal.tsx "filter((c) => !isLegal \|\| reachesNonLegal(c, r?.submitter_user_id))" |
| scale.3 | The threads of deleted documents are dropped after the 200 are read, so fewer than 200 come back and the dropped ones are not replaced; and only 200 deleted documents are read, so on a request with more, threads of the others come through and draw under "A document no longer on the request" | each comment in Messages now sits under its document's name; the deleted-document list that hides them is itself one page of 200 (line 682) | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "The request's deleted documents: their threads are left out" (limit 200, line 682) |

Row 1 of limits.md (line 559, the number 50) is the caller's limit, clamped to 100, which the comment fetches do not use (both ask for 200), so it decides nothing here.
