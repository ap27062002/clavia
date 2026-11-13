# Evidence: size check, round 3

Read by the round-3 size checker (S5) under the plan as written in tasks.md, judged hash
675f7503b1ae6799529ea4eb7a507418e2367180349675a82eacd3e51f7ea829.

```evidence
id: ev.size-check-count.3
proof: none (a plan reading, not a proof run)
kind: stored
counts: rows to cover, section 4 rows, tasks by kind, rows per build task, build items, proofs named by test tasks, rows neither built nor in section 4
tool: python3 (a local parse of tasks.md, escaped pipes kept inside cells)
call: read the ROWS TO COVER comment, section 3 task rows (kind, item, rows, proofs) and section 4 rows; set differences
seen:
  - 102 rows to cover, 102 distinct; 30 in section 4; 72 to build
  - 150 tasks: 27 backend, 16 frontend, 107 test
  - at most 3 rows on any build task; 17 build items (16 automations, 1 code app)
  - 54 proofs named by tests; 53 with a -stored and a -screen twin, 1 (proof.a-comparison-takes-v1-as-it-stands) with one task
  - 0 rows neither built nor in section 4; 0 rows both built and in section 4; 0 built rows outside the list
  - range by the size sum: build max(17, ceil(72/3)=24) = 24 to max(17, 72 x 2 = 144) = 144; tests 54 to 107; total 78 to 251
at: 2026-11-11T07:10:00+05:30
```

```evidence
id: ev.size-check-reconnect-pause.3
proof: none (a plan reading, not a proof run)
kind: stored
counts: places in code and inventory that mark a Word session paused (or record what queues while a connector token is expired), and places that re-authorise a SharePoint connection from the app
tool: python3 regex scan, grep -rn
call: scan the 88 files in backend/entities/WORKFLOW_DEFINITION and prd-work/inventory-2026-11-11/inventory.json for /paused|\bpause\b/i, /not syncing/i, /reconnect/i, /queued|\bqueue\b/i; read SharePoint v26 (6ae5fdc8bd879d1920878b09_26.json) at readFailed; read app/src/data/intakeRecords.ts LegalEditorFile; read app/src/clavia/settings/ConnectorDetailPage.tsx connect
seen:
  - backend workflows: paused 0 files, not syncing 0, reconnect 0, queue 0 (of 88)
  - inventory.json: paused 0, not syncing 0, reconnect 0, queue 0
  - SharePoint v26: "Anything else (a throttle, an outage, an expired token, a wrong site) is a failed read: nothing changes"; readFailed gives action 'failed'; the download-failed path writes only editorFile.syncTriedAt
  - LegalEditorFile (app/src/data/intakeRecords.ts) has syncError (set after 5 failed writes or a newer upload) and no paused or queued field
  - app/src paused/pause hits on the request page and documents: 0 about Word sessions (3 hits, all typing pauses or icons)
  - ConnectorDetailPage.tsx connect: sets a local connectorStore status ("st: 'on'") and calls no platform connection; 0 re-authorise calls anywhere in app/src
  - tasks.md: task:sharepoint-reconnect-catches-up-each-version starts "once the connection is authorised again" and "marks each session live again"; task:document-row-shows-not-syncing-and-reconnect shows the band "per version whose Word session is paused" and its Reconnect "calls SharePoint's reconnect op"; no task writes a paused mark and no task re-authorises
  - prd/proofs.md line 109 (proof.reconnecting-v1s-word-file-catches-up-in-order): setup "the tester revokes that test connection's token in SharePoint, so the connector reads it as expired"; action "presses Reconnect ... and signs in to the test SharePoint account"; expected "before Reconnect the 'Not syncing, reconnect' band shows"
at: 2026-11-11T07:10:00+05:30
```
