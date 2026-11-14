---
nebula: 3
slug: "gated-request-reads"
name: "Gated reads for legal requests (LB-109)"
summary: "Legal reads every request; the requester and the deal team read only their own; everyone else sees nothing."
entities: [{"kind":"automation","name":"Legal Intake | List Requests (gated)"},{"kind":"automation","name":"Legal Intake | Get Request (gated)"},{"kind":"automation","name":"Legal Intake | List Activity (gated)"},{"kind":"automation","name":"Legal Intake | List Documents (gated)"},{"kind":"automation","name":"Legal Intake | List Comments (gated)"}]
planIds: []
updatedAt: "2026-11-14T18:20:00.000Z"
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

## Deployed 14 Nov 2026 on orbit UAT (#612 step 2): Word tags off the deal team

- List Comments (gated) `6ae7293f2d67f044dba616d4`: saved v4 to v5, deployed (definition 5, deployment 3). Export `6ae7293f2d67f044dba616d4_5.json`.
- Get Request `6adca357a9322f77ca4a339d`: saved v8 to v9, deployed on **orbit UAT** (definition 9, deployment 8). The change:
  `n_assemble` takes `word.mentionsOutside` off every comment it gives a reader outside legal (`k != 'mentionsOutside'`).
  The UAT export is kept at `backend/docs/automations/exports/6adca357a9322f77ca4a339d_9.UAT.json`, **not** in
  `backend/entities/`: the entity file stays main's `6adca357a9322f77ca4a339d_7.json`, a QA-tenant export that carries the
  Settings `legalAccess` overrides (uacode #60653, node `n_v4n2c`), which UAT v9 does not have. One file per item, and
  neither export holds both changes (finding f.2026-11-14-get-request-uat-and-qa-differ).
- Each change is only the step below; the live step was the PR's before-code character for character. Tested first on copies
  `6af855053255d81963115255` (run `6af85529ff88c62114d6213a`) and `6af855104058583f0ce5b37c` (run `6af8552d3255d81963115b4c`),
  as legal (34 comments, none yet with `mentionsOutside`); the non-legal branch run offline on a row holding it: removed for
  a non-legal reader, kept for legal. In the app as `vinayrequest` (non-legal, on RQ-2027's deal team) the Messages show only
  the Word threads that @mention them.
- `Legal Intake | Get Request (gated)` returns only the request row, never comment rows, so it needs no change.

### The change
List Comments (gated), step `n_n1s46` (a reader outside legal): takes `word.mentionsOutside` off every row, so only
legal reads who a Word tag left off the deal team (legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team).
Legal Intake | Get Request (6adca357a9322f77ca4a339d), step `n_assemble`: with `includeComments`, the same key is taken
off for a reader outside legal.
Offline test: `python3 backend/tests/word-comments-people/test_word_tags_deal_team.py` (GatedRead, GetRequest).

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

## List Activity v6: a note that names you, or one Clavia wrote for you (5 Nov 2026, LB-325)
`legal_activity.mentions` is now stored as a list of `{userId, name}` (it was JSON text), and `who.onBehalfOf`
is declared. So the non-legal fetch now matches:
- a tag by `properties_mentions_userId == uid` (the tenant's v5, never exported here — the repo had v3 — searched the text for `"userId":"<uid>"`, which finds nothing once the values are objects);
- a line Clavia wrote for the caller by `properties_who_onBehalfOf_userId == uid` (v5 named `properties.who.onBehalfOf.userId`, which is not a column, so that clause likely never matched).
Everything else in the OR group (`internal == false`, the safe kinds with no flag, the caller's own lines) is unchanged. Deployed as v6 on 5 Nov.

Proven on orbit, 5 Nov 2026, on RQ-2007 (submitted by LB QA Requester, 116650): before the deploy the requester's call
returned neither note; after it, the call returns the note that tags them and the Clavia note written on their
behalf, and leaves out an internal note that tags nobody. Legal still gets all lines.

Seen in the same test, not changed here:
- The requester page shows only lines that mention the reader under Messages, so the Clavia note written for them arrives in the call but is not drawn.
- The internal `assign` line "could not route this request" is in the requester's call (the page does not draw it), although the v3 note above says router `assign` lines stay legal-only. It likely comes in through the caller's own lines (`who.userId`).
