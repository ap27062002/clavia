---
nebula: 3
slug: "legal-repository-list-group-rows"
name: "Legal Repository: a grouped list loads in one call (LB-921)"
summary: "Legal Repository | List answers the first groups' rows with the groups, so a grouped Repository list loads in one call instead of one per group. Live on QA (List v52, deployment 39); not yet on UAT."
entities: [{"kind":"automation","name":"Legal Repository | List"}]
planIds: []
updatedAt: "2026-11-19T12:00:00.000Z"
---
## What changed
`Legal Repository | List` (`6af6f0d52b51f02afcc9084b`), mode `list`:
- New optional input `firstGroups` (integer, default 0, at most 20). When `groupBy` is set and no `group` is asked, the run also reads the first N groups, in the same order as `groups`.
- New optional input `groupLimit` (integer, default 25, at most 50; below 1 or missing reads 25): rows per group.
- New output `groupRows`: a list of `{ value, rows, hasMore }`, present only when `firstGroups` is asked. `value` is as in `groups` ("" for no counterparty). `rows` are the same rows, filters, search, sort and access as a read with `group` set to that value. `hasMore` is true when the group holds more than `groupLimit`.
- A group whose rows fail to build is left out of `groupRows` (no partial entry), and the run still succeeds; the app then reads that group on its own, so its error stays its own (v52).
- With the new inputs left out, the answer is the same as before.

## Why
Atlas LB-921. A grouped list read its groups, then one call per group: 13 calls grouped by Counterparty (21 groups) and 8 by Type on QA. The app (PR #807) sends `firstGroups` and `groupLimit` on the grouped page read and starts the first groups from `groupRows`: 1 List call for a grouped load.

## Where it is
| environment | version | export |
|---|---|---|
| QA | v52, deployment 39, standard on | [exports/6af6f0d52b51f02afcc9084b_52.QA.json](exports/6af6f0d52b51f02afcc9084b_52.QA.json) |
| UAT | not yet | backend/entities/ keeps UAT's copy |

No object and no data source changed. The app passes the two inputs in its own callable (`app/src/data/callables.ts`, `LEGAL_REPOSITORY_LIST`).

## Tests
- v52 fixture runs: 6afec1fc85fecb79c5a9524c (45 earlier cases, 0 differ); 6afec25ffbb9074211eafb82 (a forced failure for one group leaves it out, the others match their own reads; caps hold); refusal for a non-Legal caller 6afec292fbb9074211eb22f8.
- QA session: a fixture probe of 45 cases, old against new code, 0 differences when the new inputs are left out.
- Browser, as a Legal user on QA: grouped by Type, by Counterparty, and by Counterparty with a status filter, each 1 List call; every group shows its rows and the row counts match the headers.
