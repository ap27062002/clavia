---
id: cases.lb-1324-routing-line-stays-on-the-server
kind: cases
slice: slice.lb-1324-routing-line-stays-on-the-server
change: chg.2026-12-01.lb-1324-routing-line-stays-on-the-server
status: done
---

# Cases: slice.lb-1324-routing-line-stays-on-the-server

Fixture on QA: requests A (raised by 19752), B (19752 on the deal team), C (19752 assignee), each with lines
L1 submit, L2 legal reply marked for the requester, L3 internal note naming 19752, L4 internal note naming
nobody, L5 19752's reply under L3 (internal), L6 routing line by Clavia for 19752, L7 routing line with
19752 as writer, L8 internal Clavia note for 19752 naming nobody, L9 19752's own field line (no mark),
L10 19752's reply under L2 (marked). All runs as 19752, who holds no Legal side role and no Admin role.

| id | case | answer | where |
|---|---|---|---|
| c.requester-routing-line | the person who asked reads a request whose routing line is written by Clavia for them | no routing line | v35 test run 6b0de97c3f3b26613f91cc0c (A: L6 gone); RQ-2799 run 6b0de9803f3b26613f91ccb7; deployed run 6b0de9aa3f3b26613f91d16a |
| c.requester-old-routing-line | the routing line saved with them as its writer (before LB-1325) | no routing line | A: L7 gone; RQ-2749 run 6b0de9813f3b26613f91cce9 |
| c.requester-keeps-marked | lines marked for the requester and the safe kinds | kept: L1, L2 | A run 6b0de97c3f3b26613f91cc0c |
| c.requester-keeps-named | an internal note naming them | kept: L3 | same |
| c.requester-keeps-own-reply | their reply under the note naming them (internal) | kept: L5 | same |
| c.requester-keeps-own-unmarked | their own lines with no internal mark, or marked false | kept: L9, L10 | same |
| c.internal-naming-nobody | an internal note naming nobody, and an internal Clavia note for them naming nobody | not sent: L4, L8 | same |
| c.deal-team | a deal-team member reads | same as the person who asked: L1, L2, L3, L5, L9, L10; no L4, L6, L7, L8 | v35 run 6b0de97d3f3b26613f91cc2b; deployed 6b0de9ab3f3b26613f91d18d |
| c.legal | a reader on the Legal side | every line, unchanged | the legal branch is untouched; screen check as hk2 (PR) |
| c.stranger | somebody not on the request | Request not found, as before | run 6b0de9923f3b26613f91cec0 |
| c.not-found | an id that does not exist | Request not found | run 6b0de9933f3b26613f91ceea |
| c.empty | no request id | request_id is required | run 6b0de9953f3b26613f91cf05 |
| c.paging | limit and offset | unchanged | run 6b0de99d3f3b26613f91cff9 |
| c.non-legal-assignee | a Non-Legal assignee reads | Request not found, before and after (pre-existing, see hard-parts hp.assignee-not-read) | run 6b0de97f3f3b26613f91cca0 |
| c.part-way | people part way through | none: a read holds nobody | n/a |
| c.history | history | a read writes none | n/a |
