---
slice: slice.legal-activity-legal-intake-change-deal-team
kind: today-check
checker: today-checker-lb1021
made_at: 2026-11-24T07:00:00Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: who may add to a request's deal team and who may take somebody off it

Sample from `check.py --sample`: t.01, t.02, t.03, t.05, t.07, t.08, t.11, t.12, t.14, t.17 (10 claims).

Versions on disk: be:entities/WORKFLOW_DEFINITION holds only `6add009bf14ba609d4f885d9_27.json`; be:docs/access-rollout/after holds only `6add009bf14ba609d4f885d9_v29.ts`. No higher version of either exists.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | read the whole v27 Groovy node: one gate before the op split, `callerIsAssignee` or Legal side role (with ACCESS_SET_T), else the refusal; no op-specific caller test |
| t.02 | yes | yes | yes | grep `submitter` over the whole v27 export: 0 hits; remove branch refuses only `!was` |
| t.03 | yes | yes | yes | v29 line: add refused unless `callerIsAssignee` or `callerOnTeam` (team matched by userId only); no Legal role lets an add through |
| t.05 | yes | yes | yes | round 2: re-opened; claim now names the limit (requester kept by email only is protected only when their username is that email, lookup fields id, name, username, deleted); all three quotes found in v29, `lookupType: "USER",` at line 81; d.08 records it. Round 1 was holds no for the missing limit |
| t.07 | yes | yes | yes | v29: `takesAssignee` lets the assignee through with no entry, UNSETs assignee and assigneeName; v27 refused `!was` first and UNSET assignee alone. Read both remove branches |
| t.08 | yes | yes | yes | v29 and v27 add branches identical: side from `addedRoles` vs LEGAL_SIDE_T, title `str(p.title)`; `p.side` is never read (its setup help text says ignored, and no code reads it) |
| t.11 | yes | yes | yes | RequestPage.tsx line 3628 sends id only; `changeTeam` passes `added` (undefined) so no title; the other add callers (dealTeamStep, RequestPage 2341, wordTagPrompt) also send no title |
| t.12 | yes | yes | yes | dealTeamAccess.ts: mayAdd = assignee or onTeam, mayRemove = assignee or legal requester, same as v29. Only the requester test uses id or email; assignee and team are matched by id only, as in v29 |
| t.14 | yes | yes | yes | teamRemove: assignee row and id-bearing team rows call `changeTeam('remove', ...)` when `mayRemove`, else greyed with `noRemoveWhy` (no reason while signedIn.loading); submitter row and id-less rows have their own fixed reasons |
| t.17 | yes | yes | yes | v29 reads the request once (Storage get by id) at the start; Groovy builds `team + [person]` / `team.findAll` from that copy and the update SETs the whole list; no second read before the write |
