---
slice: slice.legal-activity-messages-column
kind: today-check
checker: today-checker-lb326
made_at: 2026-11-10T19:20:00Z
status: done
---

# Today check: who sees a line under Messages and who may reply to it

Sample from `check.py --sample`: t.02, t.03, t.06, t.08 (4 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | intakeRecords.ts:2501 is the store `where`; useLegalRead (2222) sends only `parameters` {request_id, offset, limit} to the gated call, so `internal EQUAL false` reaches the direct read alone; the gated rows are then narrowed by `reachesViewer` (2560), and GATED_READS.activity is set (gatedReads.ts:43) |
| t.03 | yes | yes | yes | only 6ae7293a..._3.json on disk, no other version anywhere in backend/; the quote is deploymentNotes/description text, but the Fetch records node's filter is the code: non-legal gets `internal EQUAL false` OR (internal MISSING AND ev in submit/status/team/version/field/assign), no mentions read; RequesterPortal.tsx:95 names v5; the callable calls version "-1", so what the tenant runs is not proved by disk |
| t.06 | yes | yes | yes | reachesViewer (1704-1713) shows an internal reply only to someone it names or its writer; the portal's only replyTo caller (RequesterPortal.tsx:362) sends no mentions; caveat: Add Note v7 code still copies `p.mentions` onto a reply, so a caller that passed mentions would widen it; no app caller does |
| t.08 | yes | yes | yes | round 2: reworded claim re-opened; quote still at RequesterPortal.tsx viewerId line, reachesViewer tests only the reader's own id, Junior/Senior are Legal roles only (playbookAccess.ts:64, members.ts:87), and the server half now names its dependence on v5 not on disk (t.03), so it holds; round 1 was holds no because the join failed on the v3 export. Small leftover: d.03's today column still reads 'every Non-Legal reader gets every line that names them' without the v5 limit |
