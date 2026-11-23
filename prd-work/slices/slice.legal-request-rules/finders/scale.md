---
finder: scale
slice: slice.legal-request-rules
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | List Requests used to give the legal side an unfiltered list; now every non-Admin, lawyers included, runs an OR filter over submitter, deal team and assignee across all requests. | The deal team is a JSON array read by a path filter, so the lookup that every lawyer's list now needs is the slowest one and its page is capped at 100 rows per call. | `be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "field: 'properties_dealTeam_userId', values: [uid]"`; `be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "if (lim > 100) lim = 100"` |
| scale.2 | List Comments reads the newest 1000 threads of a request and filters them in memory to those that mention the caller, then keeps 200. | The Admin of either side now reads every request, and a Non-Legal reader takes this path: on a request with over 1000 threads an older thread that tags them is never read. | `be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts "The request's threads, newest first"`; `be:docs/access-rollout/after/6ae7293f2d67f044dba616d4_v23.ts "// at most 200 threads, as before"` |
| scale.3 | List Documents reads at most 100 documents and fetches text for at most 25 document paths. | The newly allowed readers (assignee, an Admin of either side) get a clipped document list on a request with more than 100 documents, and versions past 25 paths come back without text. | `be:docs/access-rollout/after/6ae7293d2d67f044dba6168a_v25.ts "if (keysByPath.size() >= 25) return"` |
