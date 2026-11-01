---
nebula: 3
slug: "gated-request-reads"
name: "Gated reads for legal requests (LB-109)"
summary: "Legal reads every request; the requester and the deal team read only their own; everyone else sees nothing."
entities: [{"kind":"automation","name":"Legal Intake | List Requests (gated)"},{"kind":"automation","name":"Legal Intake | Get Request (gated)"},{"kind":"automation","name":"Legal Intake | List Activity (gated)"},{"kind":"automation","name":"Legal Intake | List Documents (gated)"},{"kind":"automation","name":"Legal Intake | List Comments (gated)"}]
planIds: []
updatedAt: "2026-11-01T12:25:06.179Z"
---
## What it does
Replaces the app's generic storage reads of legal_* rows with automations that check who is asking. PM decision dec.2026-10-31.simple-request-accessibility: legal reads every request; the requester and the deal team read only the requests they are on; everyone else sees nothing.

## The gate (same in all five)
- Refuse when RUN.isAnonymousUser, or RUN.userId is missing, 0 or -1 ("Not signed in").
- legal = standard_entities_fetch_users_roles(applicationId app-7d0745e1e831, user RUN.userId) contains the app's Legal role id 6ae6e7c2bb03e47586493e1f. userRoles holds role ids.
- A non-legal caller reads a request only when String(RUN.userId) == submitter.userId or is in dealTeam[].userId.
- Not found, not yours and removed all answer {success:false, message:"Request not found"}.
- portalToken is never returned.

## Automations
| Automation | id | Inputs | Output |
|---|---|---|---|
| Legal Intake \| List Requests (gated) | 6ae72a5f6c50a7193ca4b114 | where, sort, search, offset, limit (max 100), count_only | {success, message, rows, total, hasMore}; count_only returns {success, message, total} |
| Legal Intake \| Get Request (gated) | 6ae72c41bd879d1920d323be | exactly one of request_key, id, draft_case_id | {success, message, row}; a draft only for its submitter or legal |
| Legal Intake \| List Activity (gated) | 6ae7293a2d67f044dba61625 | request_id, offset, limit | {success, message, rows, total, hasMore}; non-legal sees only internal == false lines |
| Legal Intake \| List Documents (gated) | 6ae7293d2d67f044dba6168a | request_id | {success, message, rows}; every non-removed document with its versions |
| Legal Intake \| List Comments (gated) | 6ae7293f2d67f044dba616d4 | request_id | {success, message, rows, total, hasMore}; non-legal sees only threads that mention them |

## Callable data sources (Clavia Legal App app-7d0745e1e831)
| Data source | id | export |
|---|---|---|
| Legal Intake \| List Requests (gated) | e_6ae72f397a5baa53a9d6729a | LEGAL_INTAKE_LIST_REQUESTS_GATED |
| Legal Intake \| Get Request (gated) | e_6ae72f397a5baa53a9d6729f | LEGAL_INTAKE_GET_REQUEST_GATED |
| Legal Intake \| List Activity (gated) | e_6ae72f39b4f0d14b27e2e1b6 | LEGAL_INTAKE_LIST_ACTIVITY_GATED |
| Legal Intake \| List Documents (gated) | e_6ae72f397a5baa53a9d672a8 | LEGAL_INTAKE_LIST_DOCUMENTS_GATED |
| Legal Intake \| List Comments (gated) | e_6ae72f39b4f0d14b27e2e1be | LEGAL_INTAKE_LIST_COMMENTS_GATED |
All use callables_call_automation, resourceVersion 3197, version "-1", synchronous true. Data sources cannot be linked to the solution.

## Not yet proven
- The legal path: nobody holds the Legal role yet.
- Whether a role given through the Legal team comes back from fetch_users_roles.
- The deal-team-only path and the comment mention filter (no test data yet).
- Documents: everyone past the gate sees all documents; the app's requester view today shows only shared ones. PM to confirm.