# Evidence: size check round 3, what hides a document a check makes after Cancel

Read by lb906-size-checker-round-3 (S5) under the plan as written in tasks.md (judged hash in tasks-review.md),
on the highest saved versions in this worktree: Check 6af6f0ea2b51f02afcc91098_14, Import 6af6f0e9f3a78544d06d173a_13,
List 6af6f0d52b51f02afcc9084b_12.

```evidence
id: ev.r3-size-check-cancel-window.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: the steps of Check v14 a passed upload file runs from the step that makes its document to the step that takes it back when Cancel came first, which of them read or write storage, and what the List v12 row filter hides
tool: python3 (json.load of the saved automation files, walking nodes and edges; no tenant call)
call: json.load backend/entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json; list node id, index, title, resourceName for n_docC to n_undo and the edges between them; read the code of n_add, n_wOk, n_bEnd; json.load 6af6f0d52b51f02afcc9084b_12.json and read the code around heldFor(it, uid, now)
seen:
  - n_add (Check v14): "boolean waits = !clavia && str(imp.batch)" / "if (waits) { doc.batch = str(imp.batch); doc.waiting = true }"; the plan's task:check-adds-each-file-as-it-passes says "n_add stops setting waiting on the document"
  - order after the document is made: n_docC index 59 "The document, with its custom fields" (create_record legal_repository_document) -> n_cOk 60 "Made?" -> n_cOkQ 61 -> n_same2 -> n_mv1Q -> n_mv1 65 "Renamed to the number its place gives it" (update_records) -> n_same3 66 "Copies of the same name, checked once more" (fetch_records) -> n_dup2 67 -> n_mv2Q 68 -> n_mv2 69 "Renamed again" (update_records) -> n_impA 70 "The import: Added (an upload's, once its batch ends)" (update_records, filter id = importId) -> n_wOk 71 "Marked Added?" (return [ok: isOn(v('matched')) ? 'yes' : 'no']) -> n_wOkQ 72 -> no -> n_undo 79 "The document is taken back" (delete_records by n_docC id)
  - so a document whose import Cancel took away while its check ran is stored from n_docC until n_undo, across at least three storage calls (n_same3, n_impA, and n_mv1 or n_mv2 when the name is taken)
  - List v12 row filter: "List raw = asList(v('docs')).collect { row(it) }.findAll { it.id && !heldFor(it, uid, now) && accessOf(it, uid, admin) }"; heldFor: "if (isOn(d.waiting)) return true" then deleteHeldAt; nothing else hides a fresh document (no read of its import's state)
  - today (v14) that document holds waiting, so heldFor hides it from every list in the window; with the plan's n_add it holds no waiting and no deleteHeldAt, so its owner (the uploader) and a Legal Admin see it on their list until n_undo runs
  - book: legal-repository-import.r.cancel-adds-nothing "check no more of its files, keep nothing of them, and show \"Upload cancelled. Nothing was added.\""
at: 2026-11-17T16:24:00+05:30
```
