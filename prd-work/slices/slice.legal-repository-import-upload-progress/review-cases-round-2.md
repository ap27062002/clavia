---
slice: slice.legal-repository-import-upload-progress
round: 2
status: done
checked: [legal-repository-document.delete.k.taken-back-by-cancel, legal-repository-import.check.k.waiting-documents-at-release, legal-repository-import.retry~legal-repository-import.history.none, legal-repository-import.check~legal-repository-import.l.document, legal-repository-import.check~legal-repository-import.history.none, legal-repository-import.retry~legal-repository-import.l.started-by, legal-repository-document.delete.k.deleted-batch-file-in-the-count, legal-repository-import.check.k.started-by-cleared-at-card-close, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete~legal-repository-document.history.none]
---

# Case review, round 2: slice.legal-repository-import-upload-progress

A fresh case reviewer (agents/case-reviewer.md) that answered no row and judged no hard part. Round 1 of
this cycle is kept as review-cases-round-1.md; the older closed rounds stay in agreed/.

Rows checked: 10 (every row cases.md has). One-way rows checked: 2 of 2. No `no one is part way through`
line names a row. Round 1's `checked:` rows that cases.md still has: 6 of 9 (deleted-mid-batch-in-the-count,
delete-held-at-batch-end and held-delete-then-retry-re-read are gone, merged into
legal-repository-document.delete.k.deleted-batch-file-in-the-count). Rows the decider changed or added:
deleted-batch-file-in-the-count, started-by-cleared-at-card-close, taken-back-by-cancel,
waiting-documents-at-release, and the delete ripple row, whose reason now points at the new row. The
delete history row was read too, so the slice is checked whole.

Sources read: Import v13 (6af6f0e9f3a78544d06d173a_13), Check v14 (6af6f0ea2b51f02afcc91098_14), Delete
v11 (6af6f0ddf3a78544d06d13b3_11), List v12 (6af6f0d52b51f02afcc9084b_12),
app/src/clavia/repository/RepositoryUploads.tsx, UploadCornerCard.tsx, UploadDetailsDialog.tsx,
book part-6-vault/legal-repository-import/00-about.md, prd-work/findings/part-6-vault.md, and the two new
decisions.

## What was checked

- **legal-repository-import.check.k.waiting-documents-at-release** (unknown, one-way). Door right. The
  row, hard part and question block now say the batch is mixed and name every step option 1 must keep
  (Check's batch-end reveal and "Their imports: Added", Import's stall branch, the waiting test in every
  heldFor; found in all four: Import, Check, Delete, List). Option 2 now sets imports Added and waits for
  old-version runs. Traced the release race: an old run mid-scan at release writes its import In process
  with a document id; Check's "Its batch's documents show together" step is reached by whichever run
  sees no file left (`n_bLeft`: In process with no repositoryDocumentId), so under option 1 the waiting
  document is revealed. Still open: questions.md's batch table keeps the old recommended text with the
  false "finish the old way" (r1.01). New, non-blocking: the stall branch is no backstop when only
  waiting lines are left (r2.03).
- **legal-repository-document.delete.k.taken-back-by-cancel** (unknown, one-way). Door right. The ask
  and the reason now say what Cancel does today (Import v13 cancel plan: "nothing of the batch is kept:
  its documents (waiting, or one shown before the batch ended), the files still being checked, every
  line"), and that Cancel finds documents only by `batch` (`n_cnDoc` filters on batch alone; Check v14
  sets it only in `if (waits)`), with hp.cancel-finds-documents-by-batch as an S5 constraint. Holds.
- **legal-repository-document.delete.k.deleted-batch-file-in-the-count** (keep, two-way, decided). The
  answer holds and is today's code: N comes from the latest read (UploadCornerCard
  "cardTitle(b.status?.total || b.n, b.source)", Import v13 "List lines = mineAll.findAll"), the reload
  read picks the newest card not yet closed, a made delete erases an upload's import (Delete v11
  `importDel: (!clavia && imp.id) ? imp.id : 'none'`), and the card polls after done only while a retry
  is unanswered. Proof 2 now covers the reload. But the reason and the decision say the case is
  reachable only after the one-by-one build; it is reachable today (r2.02).
- **legal-repository-import.check.k.started-by-cleared-at-card-close** (keep, two-way, decided). The
  facts hold: Check v14 and the stall branch set state Added and never touch startedBy; it is cleared
  by `n_ackU` ("Who started its Added files is no longer kept") at card close and `n_rtAck` at a footer
  Retry. The door does not hold (r2.01).
- **legal-repository-import.retry~legal-repository-import.l.started-by** (keep, two-way). The answer
  holds for the new imports a Retry makes. The reason still says nothing of the clearing a footer Retry
  does to the old card's lines, which is now one of the two moments the new decision rests on (r2.04).
- **legal-repository-import.check~legal-repository-import.l.document** (keep, two-way). Holds: Check v14
  `n_impA` still writes repositoryDocumentId on the import; only when the document shows changes.
- **legal-repository-document.delete~legal-repository-import.l.document** (cascade, two-way). Holds:
  Delete v11 `n_idel` takes an upload's import on erase, scheduled `at: now + (secs + 2) * 1000L`.
- **History rows** (delete, retry, check: keep, none). Hold: Import v13, Check v14 and Delete v11 read
  and write only legal_repository_import, legal_repository_document, legal_intake_settings,
  legal_request and legal_document; no history or activity object, and Delete's description says it
  "writes no history".

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-import.check.k.waiting-documents-at-release | wrong-fact | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "boolean done = n > 0 && !open" — The recommended option says batches started before release "finish the old way and no stored row is changed". That holds only if the build keeps every step that ends a waiting batch: Check v14's "Its batch's documents show together" and "Their imports: Added" (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "Its batch's documents show together"), Import v13's stall branch ("Nothing of it left to check: its documents show"), and the `if (isOn(d.waiting)) return true` line in every heldFor (Import, Check, Delete, List). The size check (f.3) plans to drop "Its batch's documents show together". Neither the row nor any option says these steps must stay. If they go, an old batch's passed imports stay In process with a document id, status never says done, the card spins for good, and the documents never show. Also false: "finish the old way". A batch running at release is mixed. Option 2's one-off move must also set those imports Added and run after every old-version Check run has ended. The decider must say, per option, what the build keeps or adds, and correct "finish the old way". Round 2: the cases.md row, hp.waiting-documents-at-release and the question block in cases.md and questions.md are fixed (each option now says what is kept or added, option 2 sets imports Added after old runs end, the ask says the batch is mixed). Not fixed: the batch table at the top of questions.md, the line the person reads first, still gives the old recommended text, slice:questions.md "so batches started before release finish the old way and no stored row is changed", which differs from the question's own `recommended:` and keeps the false words. | yes | open |
| r1.02 | legal-repository-import.check.k.waiting-documents-at-release | unclear | slice:cases.md "None: no touched action is on a thing that people part way through reach" — Section 4 said the opposite of the new row, and the book says both rules on waiting. Round 2: section 4 now names the row (slice:cases.md "That case is the `other` row legal-repository-import.check.k.waiting-documents-at-release"), the row's `book says` names the contradiction, and the book fix is written as F-2026-11-17-418302 in prd-work/findings/part-6-vault.md, routed out of slice by hp.stale-book-sentences-on-waiting. | no | fixed |
| r1.03 | legal-repository-document.delete.k.taken-back-by-cancel | wrong-fact | slice:cases.md "Today Cancel does none of this: the Import automation has no cancel op" — the question said Cancel had no server op. Round 2: the ask now reads slice:cases.md "Today Cancel takes the batch back: it deletes the batch's files, documents and lines", matching Import v13 (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}"); the row's reason says the same; hp.cancel-has-no-backend-op is dropped. | yes | fixed |
| r1.04 | legal-repository-document.delete.k.taken-back-by-cancel | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "if (waits) { doc.batch = str(imp.batch); doc.waiting = true }" — Cancel finds documents only by `batch`, set only on a waiting document. Round 2: the row's reason, hp.cancel-finds-documents-by-batch (kept, with a proof) and questions.md section 4 now say the build must keep setting `batch` on every upload's document. Re-read: Import v13 `n_cnDoc` still filters the document read on batch alone. | no | fixed |
| r1.05 | legal-repository-document.delete.k.delete-held-at-batch-end | wrong-fact | slice:cases.md "the card shows the count from its latest status read, which happens while the batch runs, on open, after a reload and while a retry is unanswered" — round 1 found the old row's reason false: a reload re-reads a finished card (fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload"). Round 2: the row is gone, merged into legal-repository-document.delete.k.deleted-batch-file-in-the-count, whose reason names every read; dec.2026-11-17.the-upload-card-counts-from-its-latest-read replaces dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count, its keeps_today names the reload, and its proof 2 is the reload case. | yes | fixed |
| r1.06 | legal-repository-document.delete.k.held-delete-then-retry-re-read | unclear | fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload" — brother of r1.05: the row named only the retry re-read. Round 2: merged into legal-repository-document.delete.k.deleted-batch-file-in-the-count, which covers every re-read; the retry case is the new decision's proof 4. | no | fixed |
| r1.07 | legal-repository-import.retry~legal-repository-import.l.started-by | wrong-fact | book:part-6-vault/legal-repository-import/00-about.md "so it is cleared the moment the import turns Added or Not added" — no row covered the check's Added write reaching startedBy, which the card reads lines by. Round 2: the row legal-repository-import.check.k.started-by-cleared-at-card-close is added with a question and a decision, and the book's sentence is written as F-2026-11-17-418303. The retry row's reason is still silent on the clearing (r2.04, non-blocking); the new row's door is r2.01. | yes | fixed |
| r2.01 | legal-repository-import.check.k.started-by-cleared-at-card-close | wrong-door | book:part-6-vault/legal-repository-import/00-about.md "It has no other use, so it is cleared the moment the import turns Added or Not added" — startedBy is a field the book marks personal (its `personal` cell is yes), and this sentence is the book's rule for how long that personal id is kept. The row and dec.2026-11-17.started-by-is-cleared-when-the-card-closes pick a longer keep: until the card closes or a footer Retry moves it. That is not bounded: a finished card that is never closed comes back on every reload (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed"), so its Added imports keep the uploader's id for as long as their documents live. Changing how long a personal field is kept is a privacy door, which CLAUDE.md says a person decides; a make-decisions agent decided it two-way, and its door_tests answer "law or privacy: no" because the code does it today. Today's code is not the book: the book's rule says otherwise and the code disagrees with it. The question also misses options a person should see: clear startedBy when the batch ends (the card's counts are fixed by then), or keep the book's sentence and have the card read a batch's lines by batch, not by startedBy (the card already holds its batch; only the reload read needs startedBy). The row must be one-way with the question put to the PM, or the decision must show why no privacy door is crossed. | yes | open |
| r2.02 | legal-repository-document.delete.k.deleted-batch-file-in-the-count | wrong-fact | slice:cases.md "Reachable only once each file is added as it passes: today a batch's documents wait on no list until it ends" — false for most of what the row covers. Today, when the batch ends, Check v14 shows its documents (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "Its batch's documents show together") while the card stays up, finished, until its uploader closes it. Given Priya's 5 files all pass and her card reads "All 5 files added", When Lena deletes one of the 5 documents, her message goes, the erase takes its import (be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json "importDel: (!clavia && imp.id) ? imp.id : 'none'"), and Priya reloads, Then today's code already shows "All 4 files added". The retry re-read (fe:clavia/repository/RepositoryUploads.tsx "A card's polling goes on while its batch is checked, or files retried in Upload details are not yet answered.") is reachable today the same way. Only a delete before the batch ends needs the one-by-one build. The same false sentence is in dec.2026-11-17.the-upload-card-counts-from-its-latest-read (keeps_today and section 4), and its proofs say "Each proof first lets the one-by-one build add files as they pass", so the after-the-end cases, which can run today, wait on a build they do not need. The answer itself holds; the reason, the decision text and the proof preamble must say which parts are reachable today. | yes | open |
| r2.03 | legal-repository-import.check.k.waiting-documents-at-release | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "reveal: !again && waits ? b : 'none'" — option 1 counts "the stall check" among the steps that finish a waiting batch, and questions.md section 4 says Import's stall branch "does the same for a stuck batch". The stall plan returns nothing at all when no line of the batch is still being checked (it first keeps only In process lines with no document id, and stops when there are none), and it reveals waiting documents only when it also fails stuck files. A batch whose only In process lines are waiting ones (the last run's "Its batch's documents show together" or "Their imports: Added" step failed; both run with stepError CONTINUE) is never revealed by the stall check: the card spins and the documents never show. Today's hole, but option 1 leans on the stall branch as a backstop for batches running at release. The row or hard part should say the stall branch covers stuck checks only, or the build should widen it. | no | open |
| r2.04 | legal-repository-import.retry~legal-repository-import.l.started-by | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Retry all closed the old card: its added lines no longer name the person" — brother of r2.01, and the rest of r1.07: the reason ("the footer's Retry still sends the uploader's own files, named as theirs") is silent on the footer Retry clearing startedBy on the old card's Added lines, which is one of the two moments dec.2026-11-17.started-by-is-cleared-when-the-card-closes now rests on. The answer (keep, for the new imports) holds; the reason should name the clearing. | no | open |
