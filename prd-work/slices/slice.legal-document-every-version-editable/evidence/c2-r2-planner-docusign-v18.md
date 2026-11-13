# Evidence: the planner's reading of DocuSign v18, cycle 2 round 2

Read by task-planner-lb561b (S5 fix pass) to re-point the two DocuSign tasks (size check c2r2, f.1).

```evidence
id: ev.c2r2-planner-docusign-v18.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: the steps of Legal Intake | DocuSign v18 and what each does on op send; the saved copies of the automation it calls (6af2bb475a29e6a9be4f9408)
tool: python3 and grep (a read-only local read of the main checkout's Nebula sync; no tenant call)
call: read /Users/sujal.aggarwal/Desktop/legal-brain/backend/entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_18.json; grep -rl 6af2bb475a29e6a9be4f9408 in that backend and in this worktree's backend and app/src; count it in prd-work/inventory-2026-11-11/inventory.json
seen:
  - v18 (deployedVersion 18, note "LB-521: use the DocuSign connection chosen in Settings › Signing as it is") has 8 steps: n_start (setup documents "[{documentId, v}], v the version sent (default the latest)"), n_settings (legal_intake_settings, limit 1), n_conn (active DocuSign connections, size 50), n_args (Groovy: picks the chosen connection, copies every start param through unchanged and adds dsConnectionId), n_has (connected?), n_work (CALL_WORKFLOW "On that connection (DocuSign actions)", automationId 6af2bb475a29e6a9be4f9408, synchronous, parameters = n_args params), n_done (returns n_work's ok, error, envelopeId, docusignEnvelopeId, synced, deferred), n_none (returns the connection error)
  - no step of v18 picks a version, reads a Word session or names a comparison
  - 6af2bb475a29e6a9be4f9408: found only in v18's n_work and in .nebula/solution-map.md, solution-chart.md and wiring.json of the main checkout (wiring name null); no WORKFLOW_DEFINITION file in either backend; 0 in this worktree; 0 in inventory.json
at: 2026-11-11T20:40:00+05:30
```
