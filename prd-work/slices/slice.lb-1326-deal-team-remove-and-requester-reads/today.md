---
id: today.lb-1326-deal-team-remove-and-requester-reads
kind: today
slice: slice.lb-1326-deal-team-remove-and-requester-reads
status: done
---

# Today: slice.lb-1326-deal-team-remove-and-requester-reads

Read on 2026-11-30 from the QA exports (Change Deal Team v43 before, v44 after; List Activity (gated) v31 before, v32 after). The change was made on QA by engineering before this slice was written; this file records both sides.

| id | what the code did (before) | what it does now | quote (now) |
|---|---|---|---|
| t.01 | Change Deal Team ran one test for add and remove: the caller holds a Legal side role. Any legal caller, a legal admin included, could remove anybody (LB-1326, LB-1337). | remove: only the assignee, or the requester (user id or email) holding a Legal side role; every other caller refused before any write | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "if (!(isAssignee \|\| (callerLegal && isRequester)))" |
| t.02 | — | the refusal words | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "Only the person this request is assigned to, or a legal requester, can remove people, so nothing was changed." |
| t.03 | add: Legal side role only | unchanged | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "Only legal can change the deal team, so nothing was changed." |
| t.04 | removing the assignee UNSET properties.assignee only; assigneeName stayed (LB-1161) | also UNSETs properties.assigneeName | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "fieldName: 'properties.assigneeName'" |
| t.05 | List Activity (gated) set askerRequestId only for the submitter, so a deal-team member got only rows naming them (LB-1291) | askerRequestId for the submitter or a deal-team member | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_32.json "askerRequestId: (submitter \|\| dealTeam) ? wanted : 'none'" |
| t.06 | nothing refuses removing the requester | unchanged, not in the decision | — |
| t.07 | the app: Remove on a deal-team row is gated on the assignee or a legal requester (app/src/clavia/intake/dealTeamAccess.ts) | unchanged; the server now agrees with it | — |

Bug class: code error for all four (the book was right). LB-1161 also made the book row more exact (the stored name).
