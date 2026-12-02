---
nebula: 3
slug: "lb-1326-deal-team-remove-and-requester-reads"
name: "Deal team: who removes, the stored name, and what a member reads (LB-1326, LB-1337, LB-1161, LB-1291)"
summary: "Change Deal Team lets only the assignee or a legal requester remove and clears assigneeName with the assignee; List Activity (gated) gives a deal-team member the requester's rows."
entities: [{"kind":"automation","name":"Legal Intake | Change Deal Team"},{"kind":"automation","name":"Legal Intake | List Activity (gated)"}]
planIds: []
updatedAt: "2026-11-30T00:00:00.000Z"
---
## What changed (QA, 2026-11-30, by Harshal Kotti)
Built and deployed on QA (`qa.unifyapps.com`), solution Legal Brain `e_6af4bf612d067e7ff85c719f`. UAT has none of this.
Slice: `prd-work/slices/slice.lb-1326-deal-team-remove-and-requester-reads/`.

| Automation | id | Version | Deployed | Change | Tickets |
|---|---|---|---|---|---|
| Legal Intake \| Change Deal Team | 6add009bf14ba609d4f885d9 | v44 | deploy #29 | The Groovy caller test is split. **remove**: only the assignee, or the requester (user id or email) who holds a Legal side role; everyone else, a Legal Admin included, gets `ok:false` "Only the person this request is assigned to, or a legal requester, can remove people, so nothing was changed." before any write. **add**: keeps the old test, Legal side role only. Removing the assignee now UNSETs `properties.assignee` **and** `properties.assigneeName`. | LB-1326, LB-1337, LB-1161 |
| Legal Intake \| List Activity (gated) | 6ae7293a2d67f044dba61625 | v32 | deploy #17 | `askerRequestId = (submitter \|\| dealTeam) ? requestId : 'none'`, so a deal-team member gets the rows marked for the requester (`internal == false`), still never an internal note. | LB-1291 |

Exports: `backend/entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json`, `6ae7293a2d67f044dba61625_32.json`. They are in the export tool's shape (`code`, `deployment`), not the Headless entity-cache shape the other files use; the next `sync_items.py` from the main checkout rewrites them.

Both automations are `standard: true` on QA. The flag was cleared through helper 6af873796201ab116dd82039 only for the save and restored after deploy (runs 6b0c91f391f33f70ab7dee24, 6b0c91f591f33f70ab7dee64); helper v9 adds List Activity (gated) to its allow-list. A later UAT to QA import can put the old code back.

## Test runs (QA)
| Case | Run | Result |
|---|---|---|
| remove by a caller who is neither assignee nor requester | 6b0c915291f33f70ab7dcdf3 | ok:false, record version unchanged, no activity row |
| remove by a requester not on the legal side | 6b0c918691f33f70ab7dd6af | ok:false |
| the assignee removes (and is the one removed) | 6b0c919891f33f70ab7dd928 | ok:true; SET dealTeam, UNSET assignee, UNSET assigneeName; one activity row e_6b0c9198dba29729d6b1a109 |
| a deal-team member reads activity | 6b0c91bc91f33f70ab7dddb1 | total 1: the reply (internal false) returned, the internal note not |
| a person not on the team reads activity | 6b0c91cb91f33f70ab7de178 | "Request not found", rows [] |

Test records (all removed or kept as test only): legal_request e_6b0c914a021af44f1ed3ec13, e_6b0c91b3366d006fdb487b11 (removed:true); legal_activity e_6b0c91b4366d006fdb487b3c, e_6b0c91b4366d006fdb487b3d, e_6b0c9198dba29729d6b1a109.

## Callable data sources (Clavia Legal App app-7d0745e1e831, cannot be linked to a solution)
| Data source | id |
|---|---|
| Legal Intake \| Change Deal Team | e_6ae3084629ad2148064798b0 |
| Legal Intake \| List Activity (gated) | e_6ae72f39b4f0d14b27e2e1b6 |
Unchanged by this work.

## Not built / left open
- The add half of the rule (assignee or anybody on the deal team) and the guard that refuses a removal of the requester (gap row `...add-and-requester-guard`, f.change-deal-team-has-no-caller-test).
- The positive legal-requester removal and the Legal Admin refusal were not run as those users (the QA test user holds no legal-side or admin role).
- List Activity (gated) reads no `properties.assignee`, so a non-legal assignee who is not on the deal team is not let in (pre-existing).
- Best-practice score: Change Deal Team 88, List Activity 92 (pre-existing security checks).
