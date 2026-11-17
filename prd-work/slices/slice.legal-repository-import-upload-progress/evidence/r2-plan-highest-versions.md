# Evidence: plan round 2, the highest saved versions the re-plan reads

Read by lb906-task-planner-2 (S5, re-plan after the size check's send-back, tasks-review-round-1.md).
sync_items.py cannot run in this worktree (no /ua:setup here, as in round 1). The automation copies read are the
main checkout's sync of 2026-11-17 13:39, now present in this worktree too: the same file names and versions
sit in both backend/entities/WORKFLOW_DEFINITION folders.

```evidence
id: ev.r2-plan-highest-versions.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: saved versions on disk of the slice's automations in the lb-906 worktree and in the main checkout, and in the highest version of each, the steps that hold, finish or read a waiting document, the steps Cancel uses, and the page limit of each of those steps (the rows a step may read or update, not what it answers)
tool: python3 and grep (a local read of the saved automation files; no tenant call)
call: ls backend/entities/WORKFLOW_DEFINITION | grep <id> in both checkouts; json.load each highest file and list entity.nodes titles; grep -n waiting on the highest version of every automation; grep -n '"limit"' with the node title after it
seen:
  - both checkouts hold Import 6af6f0e9f3a78544d06d173a_13, Check 6af6f0ea2b51f02afcc91098_14, Delete 6af6f0ddf3a78544d06d13b3_11, List 6af6f0d52b51f02afcc9084b_12, Update 6af6f0d8f3a78544d06d12fe_12, Timer 6af6f0ec2b51f02afcc911ad_10; none higher
  - Check v14 n_add: "boolean waits = !clavia && str(imp.batch)" / "if (waits) { doc.batch = str(imp.batch); doc.waiting = true }" / "impState: waits ? 'in-process' : 'added'"
  - Check v14 n_impA "The import: Added (an upload's, once its batch ends)" sets state from impState, repositoryDocumentId, documentName, finishedOn, unsets step and file; it never unsets startedBy
  - Check v14 batch-end steps: n_bLeft "Its batch's files still being checked", n_bEnd "The batch's last file?", n_bDocs "Its batch's documents show together" (UNSET waiting, update page limit 1000, file line 5029), n_bImps "Their imports: Added" (update page limit 1000, file line 5096); n_bDocs and n_bImps run with stepError CONTINUE
  - Check v14 n_wOkQ "The import was marked Added?" no -> n_undo "The document is taken back"
  - Import v13 stall: n_slPlan "reveal: !again && waits ? b : 'none'"; n_slRvD "Nothing of it left to check: its documents show" (update page limit 1000, line 2620); n_slRvI "Their imports: Added" (update page limit 1000, line 2682)
  - Import v13 cancel: n_cnImp "The batch's files, the caller's own" (page limit 5000, line 3717); n_cnDoc "The batch's documents", by properties_batch (page limit 5000, line 3767); n_cnPlan "nothing of the batch is kept: its documents (waiting, or one shown before the batch ended)"; n_cnDelD "Its documents" deletes by id; answer "Upload cancelled. Nothing was added."
  - Import v13 status n_st: "boolean waiting = x.state == 'in-process' && str(x.repositoryDocumentId)"; it already counts an Added line as added whenever the import says so
  - Import v13 startedBy: n_ackU "Who started its Added files is no longer kept" (on Close), n_rtAck "Retry all closed the old card: its added lines no longer name the person"; n_bimp "The person's files" reads by properties_startedBy (page limit 5000, line 4096)
  - heldFor "if (isOn(d.waiting)) return true" in the highest version of List v12, Get v12, Update v12, Delete v11, Download v10, Timer v10, Filing v0, Import v13 and Check v14
  - Timer v10 also shows the waiting documents of a batch none of whose files is still being checked ("shows the waiting documents of any upload none of whose files is still being checked")
  - book: "accept any number of files, of any total size, in one upload or pick" (part-6-vault/legal-repository-import), so a batch can pass a page of 1000 or 5000
  - app/src/clavia/repository/RepositoryUploads.tsx re-reads the list whenever a status read changes a line's state ("if (statesChanged(at.status?.lines ?? [], answer.lines) || answer.done !== !!at.status?.done) calls.rereadList()"), so a file Added mid-batch joins the list with no app change
at: 2026-11-17T16:10:00+05:30
```
