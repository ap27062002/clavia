---
nebula: 3
slug: "lb-1324-routing-line-stays-on-the-server"
name: "The routing line never leaves the server for a reader outside legal (LB-1324)"
summary: "List Activity (gated) no longer sends a reader outside legal an internal line just because they wrote it (or Clavia wrote it for them): it must be their reply under a line. The routing line stays on the server; LB-1291's deal-team read is put back."
entities: [{"kind":"automation","name":"Legal Intake | List Activity (gated)"}]
planIds: []
updatedAt: "2026-12-01T00:00:00.000Z"
---
## What changed (QA, 2026-12-01)
Built and deployed on QA (`qa.unifyapps.com`), solution Legal Brain `e_6af4bf612d067e7ff85c719f`. UAT has none of this.
Slice: `prd-work/slices/slice.lb-1324-routing-line-stays-on-the-server/`. Book: legal-activity.r.the-routing-line-is-kept-and-not-shown.

| Automation | id | Version | Deployed | Change |
|---|---|---|---|---|
| Legal Intake \| List Activity (gated) | 6ae7293a2d67f044dba61625 | v35 (was v34 saved, definition 33 live as deploy 18) | deploy #19 | The outside-legal fetch (`changesAssignAndRoute`) used to OR in every line whose `who.userId` or `who.onBehalfOf.userId` is the reader, whatever its internal mark. Now that clause also needs `internal = false`, no `internal` mark, or a `replyTo`. So a reader outside legal still gets their own unmarked lines and their own reply under a line (Add Note stores a reply under an internal note as internal), but not the routing line (`ev: assign`, `internal: true`, written as the person who asked, or by Clavia for them since LB-1325), and not an internal Clavia note written for them that names nobody. The Legal branch and the mention clause are unchanged. The decide step's `askerRequestId` again covers the deal team (`(submitter \|\| dealTeam) ? wanted : 'none'`): QA had lost LB-1291's line when the 30 Nov uacode sync (#60653) deployed definition 33. |

Inputs (`request_id`, `offset`, `limit`) and the answer (`{success, message, rows, total, hasMore}`) are unchanged. The only caller is the Clavia Legal App data source `e_6ae72f39b4f0d14b27e2e1b6` (`LEGAL_INTAKE_LIST_ACTIVITY_GATED`, `app/src/data/callables.ts`); data sources cannot be linked to a solution.

The automation is `standard: true` on QA. The flag was cleared for the save with the helper `LB-506 QA standard flag (Claude, temp, delete me)` 6af873796201ab116dd82039 (its allow-list already held this id; run 6b0de9613f3b26613f91c78c), set back after the deploy (run 6b0de9df3f3b26613f91d7c9) and read back true (run 6b0de9e13f3b26613f91d7ee). A later import can put the old code back.

Export: `backend/entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json` (replaces `_32`; book quotes moved by `repoint_quotes.py --scope`). The compiler drops TypeScript comments inside a filter, so the export's filter has no comment; the Groovy decide step carries it.

Solution link: already linked directly to the QA solution Legal Brain (read back with `find_entity_solutions`, 2026-12-01).

## Test runs (QA, as user 19752, who holds no Legal side and no Admin role)
Fixture: requests A (raised by 19752), B (19752 on its deal team), C (19752 its assignee), each with lines L1 submit, L2 legal's reply marked for the requester, L3 internal note naming 19752, L4 internal note naming nobody, L5 19752's reply under L3 (internal, replyTo), L6 routing line by Clavia for 19752, L7 routing line with 19752 as writer, L8 internal Clavia note for 19752 naming nobody, L9 19752's own field line (no mark), L10 19752's reply under L2 (marked false).

| Case | Before (v34) | After (v35) |
|---|---|---|
| A, the person who asked | 6b0de92d3f3b26613f91c0ed: L1 L2 L3 L5 L6 L7 L8 L9 L10 | 6b0de97c3f3b26613f91cc0c (test), 6b0de9aa3f3b26613f91d16a (deployed): L1 L2 L3 L5 L9 L10 |
| B, deal-team member | 6b0de92e3f3b26613f91c114: L3 L5 L6 L7 L8 L9 L10 | 6b0de97d3f3b26613f91cc2b (test), 6b0de9ab3f3b26613f91d18d (deployed): L1 L2 L3 L5 L9 L10 |
| RQ-2799, real routing line by Clavia for 19752 | 6b0de9313f3b26613f91c164: version, assign internal "could not route this request", submit | 6b0de9803f3b26613f91ccb7, 6b0de9ac3f3b26613f91d1d8: version, submit |
| RQ-2749, real routing line with 19752 as writer | 6b0de9323f3b26613f91c187: version, assign internal, submit | 6b0de9813f3b26613f91cce9, 6b0de9ae3f3b26613f91d1f9: version, submit |
| a request 19752 is not on | | 6b0de9923f3b26613f91cec0: Request not found |
| an id that does not exist | | 6b0de9933f3b26613f91ceea: Request not found |
| no request id | | 6b0de9953f3b26613f91cf05: request_id is required |
| paging, A limit 2 offset 4 | | 6b0de99d3f3b26613f91cff9: total 6, two rows |
| C, Non-Legal assignee | 6b0de9303f3b26613f91c13b: Request not found | 6b0de97f3f3b26613f91cca0: Request not found (pre-existing, below) |

Legal side, on screen: the worktree dev server (localhost:5424 → QA) signed in as the QA test user hk2 (Legal side). RQ-2799 and RQ-2749: the page's List Activity read (data source e_6ae72f39b4f0d14b27e2e1b6) returned all four lines, the internal "could not route this request" included; the Activity tab showed Clavia's version line, Clavia's opening line "left this unassigned: no routing rule fits it" (LB-1157, a separate `ev: clavia` line) and the submitted line, and no "could not route this request".

Test records (QA, titles start "QA test only - LB-1324"): legal_request e_6b0de901d35a2d505df1d41a (A), e_6b0de901d35a2d505df1d41b (B), e_6b0de901d35a2d505df1d41c (C); 30 legal_activity rows on them, e_6b0de918a163fc683366809f to e_6b0de918a163fc68336680b6 and e_6b0de921a163fc683366810b to e_6b0de921a163fc6833668110. The made-up people on them are user ids 531502 and 531508 named in text only.

## Not built / left open
- Two other reads copy the old writer test and still send the routing line to a reader outside legal: `Legal Intake | Get Request` (6adca357a9322f77ca4a339d, QA definition 41) and `Legal Intake | Before Turn` (6adcef0b3eb44e40e00be9a4, QA definition 148), which puts the latest lines into Clavia's hidden brief. Both are gap rows in `prd-work/gaps/done/lb-1324.json` (slice `slice.lb-1324-routing-line-brothers`), not changed here. Get Request was fixed in v43 and Before Turn waits on the backend: see `lb-1324-routing-line-brothers.md`.
- `exists(replyTo)` would also let through an internal line stored with an empty `replyTo`. No writer does that today (the six that map `replyTo` field by field never write `internal: true`).
- Pre-existing: a Non-Legal assignee is refused ("Request not found"). The decide step tests `p.assignee`, but the request read fetches only id, submitter, dealTeam and removed, so the assignee test is always false.
- The uacode copy of this automation still lacks LB-1291 and LB-1324; a sync from it would undo both on QA.
