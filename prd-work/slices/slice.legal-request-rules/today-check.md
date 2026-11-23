---
slice: slice.legal-request-rules
kind: today-check
checker: today-checker-lb1023
made_at: 2026-11-24T09:00:00Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: who may read a request, and what a level adds

Sample from `check.py --sample`: t.04, t.08, t.10, t.11, t.12, t.14, t.15 (7 of 15 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | Get Request (gated) v24 is the only version in after/; `res.seesAll = HOLDS_T(roleText, ADMIN_LEVEL_T)` is real code, and the row check uses `all` from it; no side test joins it |
| t.08 | yes | yes | yes | List Documents (gated) v25: `allowed` is `signedIn && ACCESS_SET_T && exists && (seesAll \|\| submitter \|\| assignee \|\| dealTeam)`; `legal` is only handed back |
| t.10 | yes | yes | yes | in List Requests v22 the Senior ids appear only as `SENIOR_LEVEL.length > 0` in the set-up check; no filter or read uses them, and no reporting-line store is read |
| t.11 | yes | yes | yes | Get Request (not gated) v24 is the only export on disk; `seesAll = legal \|\| (...)` with `legal` = Legal side role, so the legal side passes on any submitted request (and drafts too: `isDraft ? (legal \|\| mine)`); claim is true, if anything understated |
| t.12 | yes | yes | yes | Request Summary v16 is the only export on disk and carries the identical `seesAll = legal \|\| (...)` line and the same `allowed` test |
| t.14 | yes | yes | yes | List Requests v22 filter for `!seesAll` is an OR of submitter, deal team and assignee only; no Legal side branch (a Legal Admin still reads all through seesAll, which is t.01, not a Legal side branch) |
| t.15 | yes | yes | yes | List Activity v23 `seesAll = signedIn && ACCESS_SET_T && HOLDS_T(roleText, ADMIN_LEVEL_T)` feeds `allowed`; the step after only picks which lines (legal or not), so an Admin of either side gets the thread |
