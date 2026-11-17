# Evidence: size check round 1, the highest saved versions of the slice's automations

Read by lb906-size-checker (S5) under the plan as written in tasks.md (judged hash in tasks-review.md).
The worktree's backend copy (lb-906) holds Import v10, Check v11 and Delete v8 only. The main checkout's
backend copy (/Users/vinaykhatri/Desktop/legal-brain/backend/entities/WORKFLOW_DEFINITION), synced
2026-11-17T08:09Z ("LB-894 read-only investigation"), holds higher versions of all three.

```evidence
id: ev.r1-size-check-highest-versions.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: saved versions on disk of Legal Repository | Import (6af6f0e9f3a78544d06d173a), Check (6af6f0ea2b51f02afcc91098) and Delete (6af6f0ddf3a78544d06d13b3), in the lb-906 worktree and in the main checkout, and the steps of the highest one that touch cancel and the batch-end hold
tool: python3 and grep (a local read of the saved automation files; no tenant call)
call: ls backend/entities/WORKFLOW_DEFINITION | grep <id> in both checkouts; json.load each file, list entity.nodes titles; grep -c cancel
seen:
  - lb-906 worktree: 6af6f0e9f3a78544d06d173a_10.json, 6af6f0ea2b51f02afcc91098_11.json, 6af6f0ddf3a78544d06d13b3_8.json (cachedAt 2026-11-14T05:58Z, solution-refresh)
  - main checkout: also 6af6f0e9f3a78544d06d173a_13.json (83 nodes), 6af6f0ea2b51f02afcc91098_14.json (88 nodes), 6af6f0ddf3a78544d06d13b3_11.json (37 nodes), cachedAt 2026-11-17T08:09Z
  - Import v10: 0 occurrences of "cancel"
  - Import v13: op list "cancel (stop a batch still processing: nothing of it is kept)"; node n_cnQ "Cancel an upload still processing?"; n_cnImp "The batch's files, the caller's own" (legal_repository_import, page limit 5000); n_cnDoc "The batch's documents" (legal_repository_document by batch, limit 5000); n_cnPlan "Still processing? What goes"; n_cnGoQ "Already finished?" (refuses); n_cnFile "The file" (delete stored file); n_cnDelD "Its documents"; n_cnDelI "Its lines"; n_cnStop answers message "Upload cancelled. Nothing was added."
  - Import v13 stall branch: "Nothing of it left to check: its documents show", "Their imports: Added"
  - Check v14, node "The document it becomes ...": "// an upload's files are added together when its batch ends: until then the document waits, on no list, and its import stays In process" / "if (waits) { doc.batch = str(imp.batch); doc.waiting = true }"
  - Check v14 nodes: "Take it: one check at a time per file", "The import: Added (an upload's, once its batch ends)", "Marked Added?", "The import was marked Added?", "Its batch's files still being checked", "The batch's last file?", "Its batch's documents show together" (UNSET properties.waiting, page limit 1000), "The document is taken back"
  - Check v14 and Import v13 heldFor: "// a document waiting for its upload to end is on no list yet, for anyone / if (isOn(d.waiting)) return true"
  - List automation 6af6f0d52b51f02afcc9084b: v8 in lb-906, v12 in the main checkout
at: 2026-11-17T15:10:00+05:30
```

```evidence
id: ev.r1-size-check-highest-versions.2
proof: none (a plan reading, not a proof run)
kind: stored
control: ev.r1-size-check-highest-versions.1
counts: occurrences of "cancel" in Import v10 (the version the plan quotes), the subject where the claim "no cancel op" holds
tool: grep
call: grep -n cancel backend/entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | wc -l
seen:
  - 0 (the same probe on v13 finds the cancel op, so the probe sees)
at: 2026-11-17T15:10:00+05:30
```
