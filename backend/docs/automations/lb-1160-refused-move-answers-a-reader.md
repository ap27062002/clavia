---
nebula: 3
slug: "lb-1160-refused-move-answers-a-reader"
name: "A refused status move answers with the request, to a caller who may read it (LB-1160)"
summary: "Update Field's who-may refusal now answers with the request as it stands when the caller may read it (the Get Request (gated) test), and with the sentence alone otherwise."
entities: [{"kind":"automation","name":"Legal Intake | Update Field"},{"kind":"automation","name":"LB-506 QA standard flag (Claude, temp, delete me)"}]
planIds: []
updatedAt: "2026-11-30T00:00:00.000Z"
---
## What changed (QA, 2026-11-30)
Built and deployed on QA (`qa.unifyapps.com`), solution Legal Brain `e_6af4bf612d067e7ff85c719f`. UAT has none of this.
Slice: `prd-work/slices/slice.lb-1160-refused-move-answers-a-reader/`.

| Automation | id | Version | Deployed | Change |
|---|---|---|---|---|
| Legal Intake \| Update Field | 6adca4097922217b4163b717 | v56 (was v55 saved, v54 live) | deploy #40 | The gate (`n_72871`, "Resolve the acting member") also works out `may_read` by the same test `Legal Intake \| Get Request (gated)` uses: an Admin of either side reads every request that is not removed; anyone else the ones they raised and, once submitted, the ones assigned to them or with them on the deal team. It hands back `request` (the stored properties without `portalToken`) only then. The refusal (`n_6jf6f`) now branches: `may_read` yes answers `{errors, ok:false, request}`, anything else answers `{errors, ok:false}` as before. Two lines the current compiler refused in untouched v55 code were fixed without changing behaviour: `'{{'` in the n_who Groovy is now `'{' + '{'`, and the gate's `channel_call` input is typed boolean. |
| LB-506 QA standard flag (Claude, temp, delete me) | 6af873796201ab116dd82039 | v12 | not deployed (test lane only) | Update Field added to its allow-list, so its standard flag could be cleared for the save and restored. |

Update Field is `standard: true` on QA. The flag was cleared only for the save (run 6b0dae81c73272301079515d) and restored after the deploy (run 6b0dafb3c73272301084ca08, read back true in run 6b0dafbac732723010851a07). A later UAT to QA import can put the old code back.

Exports: `backend/entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json` (replaces `_51`, book quotes moved by `repoint_quotes.py`), `6af873796201ab116dd82039_12.json` (replaces `_6`). Both keep the entity-cache shape, built from the compiler's saved definition.

Solution link: Update Field is linked to the QA solution (`solution_linked_assets` e_6af4bfaa813e8f4fefd4bab4, read back 2026-11-30).

## Test runs (QA, as user 19752, who holds no Legal side and no Admin role)
| Case | Run | Result |
|---|---|---|
| R1: the caller raised it, someone else is assigned; status move | 6b0daef6c7327230107da49d (v56 test lane) | ok:false, the status sentence, `request` = R1 at status new with its assignee, no portalToken |
| R2: the caller is not on it; status move | 6b0daefec7327230107e079f | ok:false, the status sentence, no `request` key |
| R4: the caller is on its deal team only; status move | 6b0daf0ac7327230107e914b | ok:false, `request` = R4 |
| R2: title change by somebody not on it | 6b0daf24c7327230107f5774 | ok:false, "Only legal or the person who asked...", no `request` |
| R3: the caller is the assignee; move to drafting | 6b0daf17c7327230107f003d | ok:true, request at drafting, one thread line |
| R3: unknown status (fault after the gate) | 6b0daf35c7327230107fc7c2 | ok:false, "unknown status bogus", with the request (unchanged) |
| deployed lane, R1 and R2 | 6b0daf53c73272301080c75f, 6b0daf55c73272301080dd2e | started on deploy #40; the deployed definition read back equal to saved v56 (`verify_workflow_build`) |

Read back after the runs: R1, R2 and R4 still at version 0, status new, no lastActivityAt; the thread holds exactly one line, R3's "moved this to Drafting".

Test records (QA, titles start "QA test only - LB-1160"): legal_request e_6b0daee9e4c96945a07a674e (R1), e_6b0daee9e4c96945a07a674f (R2), e_6b0daee9e4c96945a07a6750 (R3), e_6b0daee9e4c96945a07a6751 (R4); legal_activity e_6b0daf1ad35a2d505de8f2d3. The other people on them are the made-up user id 990001160.

## Callable data source (Clavia Legal App app-7d0745e1e831, cannot be linked to a solution)
Unchanged: the app calls Update Field through its existing data source (`fe:data/intakeActions.ts`, LEGAL_UPDATE_FIELD).

## Not built / left open
- The QA case qa.api.intake-work.refused-move-still-answers-with-the-request uses a lawyer who is neither the owner nor on the request; by the book that lawyer may not read it, so the answer carries no request. The case should use the requester, a deal-team member or an Admin.
- Pre-existing: a caller on the Legal side who is not on a request may still change its free fields (title and the rest) through this run.
