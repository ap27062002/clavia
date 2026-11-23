# gap-confirmer-lb1023-p4 notes (part-4-requests)

Code read (highest saved versions, per inventory 2026-11-23): List Requests (gated) 6ae72a5f…_21, Get Request (gated) 6ae72c41…_23,
List Activity (gated) 6ae7293a…_22, List Comments (gated) 6ae7293f…_22, List Documents (gated) 6ae7293d…_24, Get Request 6adca357…_24
(called by other automations only), app/src/data/intakeRecords.ts (useRequestsPage, useRequestCount, useRequest go through GATED_READS),
app/src/clavia/intake/RequestPage.tsx (refusal shows "Request not found" / "could not be loaded", telling nothing).

## Rows
- confirmed access/privacy rule-differs:legal-request.r.who-may-read-a-request: `seesAll = isLegal || (Admin && Non-Legal)` in all five gated reads (and Get Request v24) — the whole Legal side still reads every request; the assignee is never part of the base test.
- confirmed access/privacy rule-differs:legal-request.r.roles-widen-who-may-read: Senior level read only to check the setting; no reportee layer; Legal Senior/Junior read everything. Overlaps the row above on the Legal-side half; its own half is the reportee layer.
- dropped rule-differs:legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away: same as who-may-read. Every gated read re-tests the stored dealTeam per call, so a removed non-legal, non-admin person is refused at once; only the blanket Legal read keeps a removed lawyer reading.

## Book work
- f.2026-11-23-a-deal-team-removal-leaves-the-request-readable says "a person taken off a request's deal team keeps the request today". True only for a Legal-side person (and a Non-Legal Admin, whom the rule allows). For a Non-Legal Senior/Junior the removal already takes the request away. The finding could say so.
- legal-request.r.roles-widen-who-may-read's reportee half cannot be built until legal-request.r.a-junior-reports-to-one-named-senior has a store (f.2026-11-23-no-reporting-line-for-a-seniors-reportees). The slice planner should split the reportee half from the Legal-side narrowing.
- backend/docs/automations/gated-request-reads.md still describes the gate as "legal reads every request" with hard-coded role ids; the code now reads legalAccess. Stale doc (not book).

## Other parts / not placed
- None. All three ids placed.
