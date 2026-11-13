# Evidence: size check after the PM's LB-561 answers, cycle 2 round 2

Read by size-checker-lb561-c2r2 (S5) under the plan as written in tasks.md, judged hash
dd0e4351aa52db89384be4cf7399826d135a853bc59d360e373426a7ee9ee6e3.

```evidence
id: ev.c2r2-size-check-docusign-moved.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: the highest saved version of Legal Intake | DocuSign (6ae5ad4f6db84f2d75f8c4c9), the steps it holds, and how often the code the plan quotes appears in it
tool: python3 and grep (a local read of the saved automation files; no tenant call)
call: list 6ae5ad4f6db84f2d75f8c4c9_<n>.json in this worktree and in the main checkout's Nebula sync (/Users/sujal.aggarwal/Desktop/legal-brain/backend, synced 2026-11-11 18:34); walk the n_ steps of the highest; count the quoted strings; count 6af2bb475a29e6a9be4f9408 in prd-work/inventory-2026-11-11/inventory.json
seen:
  - this worktree: highest DocuSign is v12; the main checkout's sync: v18 (deployedVersion 18, note "LB-521: use the DocuSign connection chosen in Settings > Signing as it is")
  - v18 has 8 steps: n_start, n_settings, n_conn, n_args, n_has, n_work, n_done, n_none; n_work is CALL_WORKFLOW "On that connection (DocuSign actions)", automationId 6af2bb475a29e6a9be4f9408
  - in v18: 0 of "int v = num(it.v) != null ? (num(it.v) as int) : n", 0 of "but Signing refused it", 0 of "comparison"
  - 6af2bb475a29e6a9be4f9408: 0 files in either backend/entities/WORKFLOW_DEFINITION; 0 mentions in inventory-2026-11-11/inventory.json; 1 row in backend/.nebula/solution-map.md (Legal Intake | DocuSign calls it)
  - the same sync also has newer versions of other build items (Add v30, SharePoint v31, Doc API v5, Change v3, Word Comments v27, Export v5, Compare v12, Signing v17, Editor Sync v8); each quote the plan cites for those was found again (count 1 or more) in that newer version
at: 2026-11-11T20:10:00+05:30
```
