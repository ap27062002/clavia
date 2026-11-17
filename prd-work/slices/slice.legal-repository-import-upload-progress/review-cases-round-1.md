---
slice: slice.legal-repository-import-upload-progress
round: 1
status: done
checked: [legal-repository-document.delete.k.taken-back-by-cancel, legal-repository-import.check.k.waiting-documents-at-release, legal-repository-import.retry~legal-repository-import.history.none, legal-repository-document.delete.k.deleted-mid-batch-in-the-count, legal-repository-document.delete.k.delete-held-at-batch-end, legal-repository-document.delete.k.held-delete-then-retry-re-read, legal-repository-import.check~legal-repository-import.l.document, legal-repository-import.check~legal-repository-import.history.none, legal-repository-import.retry~legal-repository-import.l.started-by]
---

# Case review, round 1 (after the size check's send-back): slice.legal-repository-import-upload-progress

A fresh case reviewer (agents/case-reviewer.md) that answered no row and judged no hard part.

The size check (tasks-review.md, verdict send-back, goes_to decide-cases) sent the slice back, and "the
review rounds start again after it" (plan-tasks P15, LINE.md lesson 7). The three earlier rounds were
closed with `review_rounds.close` into `agreed/review-cases.2026-11-17/` (review-cases-round-1.md,
review-cases-round-2.md, review-cases.md), so this is round 1 again and its `checked:` list fixes the
sample for the next rounds.

Rows checked: 9. One-way rows checked: 2 of 2. No `no one is part way through` line names a row. The
other rows of sections 3 to 7 are 9; number 5 in file order is
legal-repository-import.retry~legal-repository-import.history.none. Also checked, as the brief asks: the
re-worded rows (deleted-mid-batch-in-the-count, delete-held-at-batch-end, held-delete-then-retry-re-read;
taken-back-by-cancel is one-way) and the new check rows (ripple and history). One more row was read
outside the sample (retry~started-by) because the check's Added write reaches its link.

Sources read: Import v13 (6af6f0e9f3a78544d06d173a_13), Check v14 (6af6f0ea2b51f02afcc91098_14), Delete
v11 (6af6f0ddf3a78544d06d13b3_11), List v12 (6af6f0d52b51f02afcc9084b_12), and
app/src/clavia/repository/RepositoryUploads.tsx.

## What was checked

- **legal-repository-import.check.k.waiting-documents-at-release** (unknown, one-way). The door is right
  and the case is real. But the question the PM will answer does not hold as written (r1.01), and
  section 4 still says nothing part way through is reached (r1.02).
- **legal-repository-document.delete.k.taken-back-by-cancel** (unknown, one-way). Door right. The
  question's ask still says Cancel has no op on the server (r1.03). Every option assumes Cancel can find
  a live document, which it finds only through a field set on waiting documents (r1.04).
- **legal-repository-import.retry~legal-repository-import.history.none** (sample number 5, keep). Holds:
  Import v13's retry writes only legal_repository_import rows ("The failed lines the retry replaces",
  "Retry all closed the old card: its added lines no longer name the person"); no history object.
- **legal-repository-document.delete.k.deleted-mid-batch-in-the-count** (keep, two-way). Holds. A made
  delete takes the import (Delete v11 importDel), the status counts the batch's lines (Import v13
  "total: n"), and "reachable only once each file is added as it passes" holds: every heldFor in List v12
  and Import v13 hides a waiting document.
- **legal-repository-document.delete.k.delete-held-at-batch-end** (keep, two-way). Wrong fact (r1.05):
  the reason keeps round 3's false sentence and adds a new "only" that is also false: a reload re-reads
  a finished card too.
- **legal-repository-document.delete.k.held-delete-then-retry-re-read** (keep, two-way). The retry case
  holds. It is the brother of r1.05: it names only the retry re-read (r1.06).
- **legal-repository-import.check~legal-repository-import.l.document** (keep, two-way). Holds for the
  link: the check still writes repositoryDocumentId on the import (Check v14 "The import: Added (an
  upload's, once its batch ends)"). Under the recommended answer of
  q.legal-repository-import-waiting-documents-at-release the check also keeps un-setting `waiting` on
  other documents of the batch at its end; that rides on r1.01.
- **legal-repository-import.check~legal-repository-import.history.none** (keep, two-way). Holds: Check
  v14 writes only legal_repository_import and legal_repository_document rows.
- **legal-repository-import.retry~legal-repository-import.l.started-by** (outside sample). Wrong for the
  change (r1.07): the book clears startedBy the moment an import turns Added, and the card reads its
  lines by startedBy.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-import.check.k.waiting-documents-at-release | wrong-fact | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "boolean done = n > 0 && !open" — The recommended option says batches started before release "finish the old way and no stored row is changed". That holds only if the build keeps every step that ends a waiting batch: Check v14's "Its batch's documents show together" and "Their imports: Added" (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "Its batch's documents show together"), Import v13's stall branch ("Nothing of it left to check: its documents show"), and the `if (isOn(d.waiting)) return true` line in every heldFor (Import, Check, Delete, List). The size check (f.3) plans to drop "Its batch's documents show together". Neither the row nor any option says these steps must stay. If they go, an old batch's passed imports stay In process with a document id, status never says done, the card spins for good, and the documents never show. Also false: "finish the old way". A batch running at release is mixed. Files checked before release wait; files checked after it show at once. Option 2's one-off move clears only `waiting`. It must also set those imports Added, or the batch still never ends. It must also run after every Check run that started on the old version has ended: a check mid-way through a long scan at release writes `waiting = true` after the move. Given Priya's 10-file upload is at file 6 when the new Check is released, files 1 to 5 are waiting and file 6 is mid-read on the old version. When file 6 passes after a one-off move ran, it is written waiting. Then nothing un-sets it, unless the batch-end step is kept. The decider must say, per option, what the build keeps or adds (batch-end reveal, import state, the waiting test in heldFor, in-flight old runs), and correct "finish the old way". | yes | open |
| r1.02 | legal-repository-import.check.k.waiting-documents-at-release | unclear | slice:cases.md "None: no touched action is on a thing that people part way through reach" — Section 4 now says the opposite of the new row. The row is a part-way case written as `other`, because the book has no reach row. The book is wrong here: book:part-6-vault/legal-repository-import/00-about.md "an import part way through stores none" is false at Check v14 (an In process import holds the id of its waiting document). book:part-6-vault/legal-repository-import/check.md "legal-repository-document.add when its batch ends" in section 1 still says the old rule, while check.r.a-pass-starts-the-add now says "at once". So "book says: silent" understates it: the book says both. Section 4's line should name the row, and the book fixes go through write-prd. | no | open |
| r1.03 | legal-repository-document.delete.k.taken-back-by-cancel | wrong-fact | slice:cases.md "Today Cancel does none of this: the Import automation has no cancel op" — The one-way question the PM will read is built on a false fact. Import v13 has the cancel op (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}"), and today.md t.14 now says "Cancel works on the server". The ask must say what Cancel does today: it deletes the batch's documents while they still wait. | yes | open |
| r1.04 | legal-repository-document.delete.k.taken-back-by-cancel | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "if (waits) { doc.batch = str(imp.batch); doc.waiting = true }" — Cancel finds a batch's documents only by the document's `batch` field (Import v13 "The batch's documents", filter properties_batch). Check v14 sets `batch` only on a waiting document. A build that stops setting `waiting` by dropping `waits` also stops setting `batch`. Then Cancel finds no live document and takes back nothing, whatever the PM picks. Every option of q.legal-repository-import-cancel-takes-back-a-used-document assumes Cancel can still find them. The row's reason, or a hard part, should say that `batch` must stay on every upload's document. | no | open |
| r1.05 | legal-repository-document.delete.k.delete-held-at-batch-end | wrong-fact | slice:cases.md "and it reads status no more once done" — The reason still holds the sentence the last round found false. Its new sentence is false too: "once done the card reads status again only while a retry from Upload details is not yet answered". On open and after a reload, the card reads status with no batch (fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload"). The server answers the person's newest card not yet closed (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed"). The card comes back with N from that read (fe:clavia/repository/RepositoryUploads.tsx "n: a.total,"). The book has this re-read: book:part-6-vault/legal-repository-import/00-about.md "back on the list the card shows again". Given Priya uploads 5 files and all pass, When she deletes one while the batch runs, the batch ends while her "<name> deleted." message shows, and she then reloads the page (which makes the delete at once, legal-repository-document.delete.r.when-the-delete-is-made), Then the card comes back as "All 4 files added", not the count kept from the end. dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count chose "Undo brings the document back with no change to the card", and its keeps_today repeats the "only while a retry" claim. The reason, the decision and its proof must cover the reload re-read. | yes | open |
| r1.06 | legal-repository-document.delete.k.held-delete-then-retry-re-read | unclear | fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload" — Brother of r1.05. The row and dec.2026-11-17.a-retry-re-read-drops-a-deleted-file name only the retry re-read. A reload re-reads the same way and drops the file the same way. Widen the row and its decision to every re-read of a finished card, or add a row for the reload. The retry answer itself holds. | no | open |
| r1.07 | legal-repository-import.retry~legal-repository-import.l.started-by | wrong-fact | book:part-6-vault/legal-repository-import/00-about.md "so it is cleared the moment the import turns Added or Not added" — outside sample. The card reads a person's lines by startedBy (Import v13 "The person's files", filter properties_startedBy). Today the code clears startedBy only when the card closes or a footer Retry closes it (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Retry all closed the old card: its added lines no longer name the person"). The row's reason says nothing of that clearing. With each file added as it passes, a build that follows the book clears startedBy on each file the moment it passes. That file then leaves its uploader's card mid-batch: N falls and "X of N files added" is wrong. The change reaches this link through the check's Added write, and no row covers it (legal-repository-import.check writes legal-repository-import.f.state, and the field rule clears legal-repository-import.f.started-by on that state). The decider must add the row (legal-repository-import.check on legal-repository-import.l.started-by), with a question or a book fix, and correct this row's reason. | yes | open |
