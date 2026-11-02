---
nebula: 3
slug: "legal-intake-refresh-summary-who-may"
name: "Who may refresh a request's gist (Legal Intake | Refresh Summary)"
summary: "The caller is the signed-in platform user, with no member record. The gist is written and returned only to someone who may read the request: an app Legal role, the submitter, or the deal team on a submitted request."
entities: [{"kind":"automation","name":"Legal Intake | Refresh Summary"}]
planIds: []
updatedAt: "2026-11-02T14:40:00.000Z"
---
## What changed
`Legal Intake | Refresh Summary` (6ae500e33687116aedcd57db, version 5) matched the caller to an `OBJ_lb_member`
row and refused anyone without one ("You have no member record in this workspace"). That missed
dec.2026-10-31.intake-people-are-platform-users, which moved intake off member records. A signed-in app user
with no member row got `reason: "not_found"` and no gist.

Version 5 reads no member row. It reads the caller's app roles and applies the same read test as
`Legal Intake | Get Request (gated)` (dec.2026-10-31.simple-request-accessibility):

| caller | draft | submitted |
|---|---|---|
| an app Legal role (`6ae6e7c2bb03e47586493e1f`, `66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`) | yes | yes |
| the submitter (`submitter.userId`) | yes | yes |
| on the deal team (`dealTeam[].userId`) | no | yes |
| anyone else, or not signed in | `not_found` | `not_found` |

"Not yours" answers exactly like "not found", as the gated read does.

## The check
- Roles: `standard_entities_fetch_users_roles` (applicationId app-7d0745e1e831, user RUN.userId), onError CONTINUE.
  A failed read counts as not legal.
- The roles answer `{userRoles: [...]}` does not always arrive as a Groovy List, so the role ids are matched on
  its text.
- Everything after the check (stale test, 60 s claim, the model call, the store) is unchanged.

## Proven (2026-11-02, test runs as Harshal Kotti, user 51870)
| run | request | result |
|---|---|---|
| v3 (any signed-in user) | RQ-1907, not theirs | allowed; gist written (`updated: true`) |
| v4 (roles read as a List) | RQ-1907 | denied although 51870 holds a Legal role: the List read was empty, fixed in v5 |
| v5 | RQ-1907 | allowed as `legal`; `{gist, gistAt, updated: false, reason: "fresh"}` |
