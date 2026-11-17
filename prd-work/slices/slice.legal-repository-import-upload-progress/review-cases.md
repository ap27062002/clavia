---
slice: slice.legal-repository-import-upload-progress
round: 3
status: done
checked: [legal-repository-document.delete.k.taken-back-by-cancel, legal-repository-import.check.k.waiting-documents-at-release, legal-repository-import.check.k.started-by-cleared-at-card-close, legal-repository-import.retry~legal-repository-import.history.none, legal-repository-import.check~legal-repository-import.l.document, legal-repository-import.check~legal-repository-import.history.none, legal-repository-import.retry~legal-repository-import.l.started-by, legal-repository-document.delete.k.deleted-batch-file-in-the-count, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete~legal-repository-document.history.none]
---

# Case review, round 3 (the last round): slice.legal-repository-import-upload-progress

A fresh case reviewer (agents/case-reviewer.md) that answered no row and judged no hard part. Round 1 is
kept as review-cases-round-1.md, round 2 as review-cases-round-2.md; the older closed rounds stay in agreed/.

Rows checked: 10 (every row cases.md has). One-way rows checked: 3 of 3 (taken-back-by-cancel,
waiting-documents-at-release, started-by-cleared-at-card-close). No `no one is part way through` line names
a row. Round 1's `checked:` rows that cases.md still has: 6 of 6. Rows the decider changed since round 2:
started-by-cleared-at-card-close (now unknown, one-way, with a question), the retry~started-by ripple row,
waiting-documents-at-release (stall-branch caveat), deleted-batch-file-in-the-count (reachable-today
sentence). The delete ripple row and the three history rows were read again, so the slice is checked whole.

Sources read: Import v13 (6af6f0e9f3a78544d06d173a_13), Check v14 (6af6f0ea2b51f02afcc91098_14), Delete
v11 (6af6f0ddf3a78544d06d13b3_11), List v12 (6af6f0d52b51f02afcc9084b_12),
app/src/clavia/repository/RepositoryUploads.tsx, book part-6-vault/legal-repository-import/00-about.md,
prd/proofs.md, cases.md, hard-parts.md, questions.md, and
prd/decisions/dec.2026-11-17.the-upload-card-counts-from-its-latest-read.md. The decision
dec.2026-11-17.started-by-is-cleared-when-the-card-closes is gone from prd/decisions/.

## What was checked

- **legal-repository-import.check.k.waiting-documents-at-release** (unknown, one-way). Door right. The
  batch table in questions.md now carries the same recommended text as the question block in cases.md and
  questions.md; "finish the old way" is in no slice or book file (r1.01 fixed). The row's reason and the
  first option in questions.md section 5 now say the stall branch reveals waiting documents only when it
  also fails stuck files (Import v13 "reveal: !again && waits ? b : 'none'", found) and that Check v14's
  batch-end steps run with stepError CONTINUE (n_bDocs "Its batch's documents show together" and n_bImps
  "Their imports: Added", both `stepError: CONTINUE`, read). r2.03 fixed.
- **legal-repository-document.delete.k.taken-back-by-cancel** (unknown, one-way). Unchanged since round 2,
  and still holds: Import v13 `n_cnImp` ("The batch's files, the caller's own") reads by batch and
  startedBy, the documents by batch alone; Check v14 sets `batch` only in its waiting branch.
- **legal-repository-import.check.k.started-by-cleared-at-card-close** (unknown, one-way). The door is
  right now: privacy, put to the PM, and the decision that called it two-way is gone (r2.01 fixed). But
  the question's options 2 and 3 and its door_tests miss that startedBy is the ownership check on every
  read and write of the card, not only the reload read (r3.01, blocking). Close clears at most 1000 Added
  lines (r3.03). A draft proof row still names the deleted decision and asserts option 1 (r3.04).
- **legal-repository-import.retry~legal-repository-import.l.started-by** (keep, two-way). The reason now
  names n_rtAck's clearing ("Retry all closed the old card: its added lines no longer name the person",
  found) and points at the open question for the rest. r2.04 fixed. n_rtAck filters batch = oldBatch,
  startedBy = caller and state added, and unsets startedBy; the failed lines go by n_rtDrop. Holds.
- **legal-repository-document.delete.k.deleted-batch-file-in-the-count** (keep, two-way, decided). The
  row's reason, the decision's keeps_today and its proof preamble now say a delete after the batch ends
  happens today, and proofs 1 to 3 are marked "(today)". Section 4 of the decision still opens with the
  false sentence round 2 named (r2.02, still open). The reload these proofs lean on is a code fact the
  book's own reload paragraph denies, under an open question (r3.02). Proof 3's numbers check: 5 files,
  1 failed, 1 of the 4 deleted and erased, then the retry passes: N = 4, 4 added, "All 4 files added".
- **legal-repository-document.delete~legal-repository-import.l.document** (cascade, two-way). Holds:
  Delete v11 "importDel: (!clavia && imp.id) ? imp.id : 'none'" (found) takes an upload's import on erase.
- **legal-repository-import.check~legal-repository-import.l.document** (keep, two-way). Holds: Check v14
  still writes repositoryDocumentId on the import ("doc.batch = str(imp.batch); doc.waiting = true", found).
- **History rows** (delete, retry, check: keep). Hold: none of Import v13, Check v14 or Delete v11 writes a
  history or activity object.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-import.check.k.waiting-documents-at-release | wrong-fact | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "boolean done = n > 0 && !open" — The recommended option said batches started before release "finish the old way and no stored row is changed", true only if the build keeps every step that ends a waiting batch. Round 2: fixed in the row, hp.waiting-documents-at-release and both question blocks; the batch table of questions.md still held the old text. Round 3: the batch table now reads slice:questions.md "so a batch running at release ends as before and no stored row is changed at release", the same as the block's `recommended:`; no slice or book file holds "finish the old way". | yes | fixed |
| r1.02 | legal-repository-import.check.k.waiting-documents-at-release | unclear | slice:cases.md "That case is the `other` row legal-repository-import.check.k.waiting-documents-at-release" — section 4 said the opposite of the row. Fixed in round 2; re-read in round 3, still holds. | no | fixed |
| r1.03 | legal-repository-document.delete.k.taken-back-by-cancel | wrong-fact | slice:cases.md "Today Cancel takes the batch back: it deletes the batch's files, documents and lines" — the question had said Cancel had no server op. Fixed in round 2; re-read against Import v13 (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}") in round 3, still holds. | yes | fixed |
| r1.04 | legal-repository-document.delete.k.taken-back-by-cancel | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" — Cancel finds documents only by `batch`, set only on a waiting document. Fixed in round 2 (row reason, hp.cancel-finds-documents-by-batch, questions.md section 4); still holds. | no | fixed |
| r1.05 | legal-repository-document.delete.k.deleted-batch-file-in-the-count | wrong-fact | fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload" — the old row (delete-held-at-batch-end) missed the reload re-read. Fixed in round 2 by the merged row and dec.2026-11-17.the-upload-card-counts-from-its-latest-read; the merged row's reason still names every read. | yes | fixed |
| r1.06 | legal-repository-document.delete.k.deleted-batch-file-in-the-count | unclear | fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload" — brother of r1.05 (the retry re-read). Fixed in round 2; the retry case is the decision's proof 3. | no | fixed |
| r1.07 | legal-repository-import.retry~legal-repository-import.l.started-by | wrong-fact | book:part-6-vault/legal-repository-import/00-about.md "so it is cleared the moment the import turns Added or Not added" — no row covered the check's Added write reaching startedBy. Fixed in round 2 by the row legal-repository-import.check.k.started-by-cleared-at-card-close; its door was r2.01, now fixed. | yes | fixed |
| r2.01 | legal-repository-import.check.k.started-by-cleared-at-card-close | wrong-door | book:part-6-vault/legal-repository-import/00-about.md "It has no other use, so it is cleared the moment the import turns Added or Not added" — the row was decided two-way by an agent though it sets how long a personal field is kept. Round 3: the row is `unknown`, door one-way, with q.legal-repository-import-started-by-cleared-at-card-close for the PM (slice:cases.md "How long a personal field is kept is a privacy door: a person decides"); its door_tests say "law or privacy: yes"; dec.2026-11-17.started-by-is-cleared-when-the-card-closes is gone from prd/decisions/; the question now offers clear-at-batch-end and read-by-batch. The door holds. What the new options leave out is r3.01. | yes | fixed |
| r2.02 | legal-repository-document.delete.k.deleted-batch-file-in-the-count | wrong-fact | book:decisions/dec.2026-11-17.the-upload-card-counts-from-its-latest-read.md "Reachable only once each file is added as it passes: today a batch's documents wait on no list until it ends" — Round 2 named this sentence in the row's reason, the decision's keeps_today, its section 4 and its proof preamble. Round 3: the row's reason (slice:cases.md "A delete after the batch ends happens today"), keeps_today and the proof preamble ("Proofs 1 to 3 run on today's code") are fixed. Section 4 of the decision, "What our code does today", still opens with the false sentence, word for word, and so contradicts its own keeps_today and its proofs 1 to 3 in the same page. Today Check v14 shows the batch's documents at its end (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "Its batch's documents show together") and the finished card stays until closed; a delete after the end, and the reload and retry re-reads after it, run on today's code. The page a builder and write-proofs read first still says the case cannot happen today. Open after the last round. | yes | question: q.legal-repository-import-a-deleted-file-reachable-today |
| r2.03 | legal-repository-import.check.k.waiting-documents-at-release | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "reveal: !again && waits ? b : 'none'" — option 1 leaned on the stall branch as a backstop. Round 3: the row's reason and questions.md section 5 now say slice:cases.md "The stall branch is no full backstop" and that the batch-end steps run with stepError CONTINUE (Check v14 n_bDocs and n_bImps read: both CONTINUE). | no | fixed |
| r2.04 | legal-repository-import.retry~legal-repository-import.l.started-by | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Retry all closed the old card: its added lines no longer name the person" — the reason was silent on the footer Retry's clearing. Round 3: the reason now quotes n_rtAck and points at q.legal-repository-import-started-by-cleared-at-card-close for the rest. | no | fixed |
| r3.01 | legal-repository-import.check.k.started-by-cleared-at-card-close | wrong-fact | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "The batch's lines, the caller's own" — the question says startedBy is how "the card finds a person's files", and options 2 and 3 only move the card's read to the batch. In Import v13 startedBy is the caller check on every op of the card, not only its read: the status read (`n_bimp` "The person's files": startedBy = caller, nothing else), the per-file retry (`n_rtImp`: batch and startedBy), Cancel (`n_cnImp` "The batch's files, the caller's own": batch and startedBy), Close (`n_ack` "The card was closed: its not-added lines go": batch, startedBy and not-added; `n_ackU`), Retry all (`n_rtDrop`, `n_rtAck`), and the one-upload-at-a-time gate (`n_busy` "The person's files still in process"). And the reload read picks "their newest card not yet closed" by finding batches among the lines that still hold startedBy, so "not yet closed" is stored as nothing but startedBy. Given option 3 (startedBy cleared the moment an import turns Added or Not added) and Priya's batch ends "4 of 5 files added · 1 failed" (1 Could not be read), When she reloads, Then no line names her, so the finished card does not come back; When instead she keeps the page and clicks the file's retry icon, Then n_rtImp finds no line and the retry fails; When she presses Close, Then n_ack deletes nothing, and the Not added line, with its file name, stays on the server for good, against legal-repository-import.r.where-a-not-added-line-is-held. Option 2 (cleared at batch end) breaks the same retry, Close and reload after the end. Reading "a batch's lines by batch instead of startedBy" drops the caller check: any signed-in person who sends a batch id reads, retries or cancels that batch's lines (file names, document ids). So the options, as the PM reads them, leave out that they need a new stored "card closed" mark and an owner check that is not startedBy, and the door_tests are wrong for options 2 and 3: "stored data: no, the same startedBy field is kept or cleared; no new field" and "permissions: no, the same person sees the same card". A PM choosing the privacy-shortest option would be choosing a lost reload, broken retry and Close, and an open read, none of which the question names. The row stays one-way and unknown; the question's facts must be fixed before it goes to the PM. | yes | question: q.legal-repository-import-started-by-cleared-at-card-close |
| r3.02 | legal-repository-document.delete.k.deleted-batch-file-in-the-count | unclear | book:part-6-vault/legal-repository-import/00-about.md "the card does not show again and those files cannot be retried" — the book's own reload paragraph (under legal-repository-import.r.where-a-not-added-line-is-held, `status: unknown`, open q.legal-repository-import-where-a-not-added-line-is-held) says a finished card does not come back after a reload; the code brings it back (fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload", `phase: a.done ? 'done' : 'checking'`). The row's reason and dec.2026-11-17.the-upload-card-counts-from-its-latest-read rest on the code's version: proofs 1, 2 and 5 read the count from a finished card "back after the reload". The row's `book says` cell and the decision name neither the contradiction nor the open question, so if engineering answers that question the book's way, proofs 1, 2 and 5 fail while the answer (count from the latest read) still holds. The row or decision should name q.legal-repository-import-where-a-not-added-line-is-held as what the reload proofs wait on. Brother of r3.01: the same reload return is what makes option 1 of the startedBy question "no time limit". | no | open |
| r3.03 | legal-repository-import.check.k.started-by-cleared-at-card-close | unclear | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Who started its Added files is no longer kept" — `n_ackU` (and `n_rtAck`) unset startedBy with `"page": {"limit": 1000, "offset": 0}`, while the card's read takes up to 5000 lines (`n_bimp` limit 5000) and hp.big-batch-in-upload-details names a 1200-file batch. Given a batch of 1200 files all added, When the uploader presses Close, Then at most 1000 lines lose startedBy; the other 200 keep her id, and since "not yet closed" is stored as startedBy, the closed card comes back after a reload with 200 lines. Option 1 says the id is cleared "When the card closes ... as the code does today", and the question's proof says "after she closes it none of them names her"; both hold only up to 1000 added lines. outside sample: a scale fact the question should carry, not a change of door. | no | open |
| r3.04 | legal-repository-import.check.k.started-by-cleared-at-card-close | unclear | book:proofs.md "dec.2026-11-17.started-by-is-cleared-when-the-card-closes" — outside sample. The draft proof row proof.repository-upload-card-a-passed-file-stays-counted-until-close still names the deleted decision as its source and asserts option 1 of an open one-way question ("at that moment Quick <tag>.docx's import still names actor.lawyer as the one who started it"; "fail if: ... startedBy is still set after Close"). Until the PM answers q.legal-repository-import-started-by-cleared-at-card-close, its stored parts are a guess; write-proofs should point it at the question and hold its startedBy parts (prd-work/proofs/feat.repository-add-review.md pr1.07 says the same). Not a cases.md fault. | no | open |

## After this last round

Two blocking findings are open: r2.02 and r3.01. The validator's C14 will block until the main session
does what case-reviewer.md section 5 and SKILL.md step 5 say: write each one's question in cases.md
section 8 and set the finding's status to `question: <q id>`. What to write:

- **r3.01**: no new question; the question is q.legal-repository-import-started-by-cleared-at-card-close,
  already in cases.md section 8 and questions.md. Set r3.01's status to
  `question: q.legal-repository-import-started-by-cleared-at-card-close`, and before the PM sees it, fix the
  question in both places (make-decisions, S3): the `ask` says startedBy is the owner check on every card
  op (status read, per-file retry, Cancel, Close, Retry all, the one-upload gate) and that "not yet closed"
  is stored only as startedBy; options 2 and 3 each add "needs a new stored mark of a closed card and an
  owner check that is not startedBy; without them the finished card is lost on reload, the retry and Close
  find no line, and anyone with a batch id could read the batch"; door_tests change to "stored data: yes,
  options 2 and 3 add a closed-card mark" and "permissions: yes, options 2 and 3 replace the owner check".
  Fold in r3.03 (option 1 clears at most 1000 Added lines) and r3.02 (the reload return that makes option 1
  "no time limit" is itself open as q.legal-repository-import-where-a-not-added-line-is-held).
- **r2.02**: the wrong sentence is in a two-way decision, so it is a two-way question for make-decisions,
  not the PM. Add to cases.md section 8:
  `id: q.legal-repository-import-a-deleted-file-reachable-today`,
  `ask: dec.2026-11-17.the-upload-card-counts-from-its-latest-read section 4 says a batch's deleted document is reachable only after the one-by-one build; its keeps_today, the row's reason and proofs 1 to 3 say a delete after the batch ends happens today. Which does the decision say?`,
  `options: Reachable today after the batch ends; only a delete before the end waits on the one-by-one build (recommended) | Reachable only after the one-by-one build`,
  `door: two-way`, `who: make-decisions agent`,
  `blocks: [legal-repository-document.delete.k.deleted-batch-file-in-the-count]`, `status: open`; and set
  r2.02's status to `question: q.legal-repository-import-a-deleted-file-reachable-today`. Its answer is
  the one-sentence fix of section 4.
