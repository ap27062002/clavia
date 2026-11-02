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
- legal = standard_entities_fetch_users_roles(applicationId app-7d0745e1e831, user RUN.userId) holds the app's Legal role (6ae6e7c2bb03e47586493e1f) or an Admin role (66f6619ee1b7374cd11869e1, 69d62dc61f85b1915f7de6fd). userRoles holds role ids.
- The roles read runs with onError CONTINUE, outside any try: a failed read counts as not legal and the caller still gets the submitter / deal team check. The Default role has no USER: VIEW, so the read fails for every requester who holds only Default.
- userRoles is not a java.util.List in the Groovy sandbox; read it with `(v instanceof Collection || v instanceof Object[]) ? v.collect{…} : []`.
- A non-legal caller reads a request only when String(RUN.userId) == submitter.userId or is in dealTeam[].userId.
- Not found, not yours and removed all answer {success:false, message:"Request not found"}.
- portalToken is never returned.

## Automations
| Automation | id | Inputs | Output |
|---|---|---|---|
| Legal Intake \| List Requests (gated) | 6ae72a5f6c50a7193ca4b114 | where, sort, search, offset, limit (max 100), count_only | {success, message, rows, total, hasMore}; count_only returns {success, message, total} |
| Legal Intake \| Get Request (gated) | 6ae72c41bd879d1920d323be | exactly one of request_key, id, draft_case_id | {success, message, row}; a draft only for its submitter or legal |
| Legal Intake \| List Activity (gated) | 6ae7293a2d67f044dba61625 | request_id, offset, limit | {success, message, rows, total, hasMore}; non-legal sees `internal == false` lines plus the safe kinds with no flag (`submit`, `status`, `team`, `version`, `field`, `assign`); never comments (`event`), internal notes, emails or Clavia lines (v3, 2 Nov) |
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

## Changes, 1 Nov 2026 (Word comments)
| Automation | Version | Change |
|---|---|---|
| Get Request (gated) | v3 | Roles read moved out of the try with onError CONTINUE (was: every Default-only requester got "Could not check access"); Legal or Admin |
| List Requests (gated) | v5 | The same |
| List Activity (gated) | v2 | Legal or Admin; roles read safely (the old `asList` check never found the Legal role, so legal saw only requester lines) |
| List Documents (gated) | v2 | The same |
| List Comments (gated) | v4 | Legal or Admin; roles read safely; leaves out threads on a removed document (they come back when the document is restored) |

Proven on orbit, 1 Nov 2026: as Admin (51870, not on RQ-1422) every read returns everything, `legal: true`; as LB Comments Requester (116459, Default role only, on RQ-1422's deal team) Get Request returns RQ-1422, List Requests returns only RQ-1422, List Comments returns only the thread that mentions them, List Activity only `internal == false` lines.

## Not yet proven
- Whether a role given through the Legal team comes back from fetch_users_roles.
- Documents: everyone past the gate sees all documents; the app's requester view today shows only shared ones. PM to confirm.
## List Activity v3: what a requester sees (2 Nov 2026)
Before v3 a submitter or deal-team member got only `internal == false` lines, which is only replies to them:
every submit, status, version and field line carries no `internal` flag, so a requester saw almost nothing.
Harshal Kotti chose the safe list (2 Nov): `internal == false`, or no flag AND `ev` in
`submit, status, team, version, field, assign`. Comment lines (`event`, they quote the comment), internal
notes, emails and Clavia's first-pass lines (`clavia`) stay legal-only; the router's `assign` lines carry
`internal: true` and stay legal-only too.

Proven on RQ-1737 (hk2, the submitter, taken off the Legal team for the test and put back): 19 lines, no note,
no comment line, no "routed this request"; legal reads all 30.
