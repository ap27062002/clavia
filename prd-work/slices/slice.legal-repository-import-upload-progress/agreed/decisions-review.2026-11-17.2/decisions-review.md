---
slice: slice.legal-repository-import-upload-progress
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, round 2 of the review opened after the earlier one was closed into agreed/)
judged: 27ad4ebd8f19186bade7599d2d5a0796dc5bd73557528a757fba288bd03ed83a
status: done
---

# Decision review, round 2: slice.legal-repository-import-upload-progress

Four outcomes: the three two-way decisions dec.2026-11-17.a-deleted-batch-file-leaves-the-count,
dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count and dec.2026-11-17.a-retry-re-read-drops-a-deleted-file
(new since round 1, it answers q.legal-repository-import-a-re-read-after-a-held-delete), and the one-way question
q.legal-repository-import-cancel-takes-back-a-used-document, still open for the PM and not decided here.
Round 1 is kept as `decisions-review-round-1.md`. The older closed review stays in `agreed/decisions-review.2026-11-17/`.
`blind_doors.py` was run at the start of this round: round 1 had a blocking finding open, so it closed nothing
and only refreshed the 3 blind copies.

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 2 |
| two-way doors re-tested | 3 |
| pre-mortems written | 4 |

## Blind door tests
Written from the copies blind_doors.py refreshed at the start of round 2, before any decision page was opened.
The maker's door tests, read afterwards, are `no` on all 7 for all three decisions: no `wrong-door`.
check.py R9 lists no book decision of this slice to re-test.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-17.a-deleted-batch-file-leaves-the-count | no: nothing is stored; the card counts the import rows the made delete already cascaded away | no: a batch running when this lands reads the count it reads today (keeps_today); no queue or member moves | no: the delete is the Legal Admin's existing action; this pick only says how the card counts what it removed | no: a count on the uploader's own card; nothing leaves the app | no: no price, plan or charge | no: a file count; no name of a deleted document is shown | no: who may delete or read the card is unchanged |
| dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | no: nothing is stored; the finished card keeps the count it read at the end | no: the person inside a held delete keeps their message and Undo as today; the card is not changed under the uploader | no: the held delete and its Undo work as today; nothing new is erased | no: nothing leaves the app | no: no money | no: the uploader's own card counts a file they uploaded | no: no right or role changes |
| dec.2026-11-17.a-retry-re-read-drops-a-deleted-file | no: nothing is stored; each read counts the import rows already there | no: an uploader retrying from a finished card gets the re-read today's code already does; nothing is moved for them | no: nothing new is erased; the cascade is the existing delete's | no: a count on the uploader's own card | no: no money | no: a file count; no other person's data is shown | no: no right or role changes |

## What was checked
- **Reference quotes (question).** prd-work/pm/request-2026-11-17-repository-upload-one-by-one.md line 12 holds
  "Okay understood, let it be 1 by 1 and write to PRD": the PM's go for one-by-one adding, silent on a used
  document, as step 3 says. pm:answers.md "ask first, then the cancel voids" is found once; it is the
  request-signing cancel row, used only as the pattern for the fourth option. Fair.
- **Silent claims (all three decisions).** None of the three PM requests in `read` contains the word "delete"
  (grep). answers.md has no row on a delete or a re-read during an upload. Silent holds.
- **Step 4 code (all three).** app/src/clavia/repository/RepositoryUploads.tsx wantsStatus holds
  "return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0 || b.pending.length > 0)", and poll() patches the
  card with "status: answer". app/src/data/repositoryImport.ts parseStatus "total: num(out.total) || ls.length";
  the repo export backend/entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json has
  "List lines = asList(v('imports')).collect { row(it) }" and returns no `total`, so N is the lines' length.
  prd/part-6-vault/legal-repository-document/delete.md legal-repository-document.delete.r.when-the-delete-is-made
  and legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file exist and say what step 4 says.
- **Picks land.** All three have `changes: []` with a `keeps_today` that matches the code above; cases.md rows
  legal-repository-document.delete.k.deleted-mid-batch-in-the-count, legal-repository-document.delete.k.delete-held-at-batch-end
  and legal-repository-document.delete.k.held-delete-then-retry-re-read name their decision with answer `keep`;
  chg.md names all three under `decisions:`. No new use of another thing's id. No rule_text, so nothing added
  that no one chose.
- **The two ways to retry.** prd/part-6-vault/legal-repository-import/retry.md
  legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start: "a retry from its row belongs to the same
  batch, and the footer Retry's files make a new batch of their own, with its own card and summary", and
  legal-repository-import.retry.r.retry-all: "a new summary that counts only those files". The code agrees:
  RepositoryUploads.tsx retryAll "the card moves to the new batch; the old one's failed lines are gone on the
  server". Only a row retry sets `retrying` and makes the finished card re-read the old batch. See rv2.01.
- **Law.** The three decisions: a file count on the uploader's own card; n/a holds. The question: no personal data
  is copied or sent; the deletes-data, people-part-way and permissions doors are already `yes`, so the PM decides.

## Re-check of round 1
- **rv1.01 (part-way-missed), fixed.** The held-delete decision now names the re-read: its keeps_today says the
  finished card "reads status again only while a retry from Upload details is unanswered", its first option and
  pick hand the re-read to q.legal-repository-import-a-re-read-after-a-held-delete, step 6 names the retry state,
  and its Proof 1 holds "while Priya retries nothing". The re-read has its own decision
  (dec.2026-11-17.a-retry-re-read-drops-a-deleted-file), its own cases.md row and its own Given/When/Then.
  The three asks of rv1.01 are met. A stale sentence it quoted is still in two slice files: rv2.02.
- **rv1.02 (unclear), fixed.** Step 10 of the held-delete decision is now two proofs: "Proof 1, the delete is made
  after the end, no retry" and "Proof 2, Undo after the end".

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | part-way-missed | Round 1: a finished card with a failed file re-reads status on a retry, so a held delete made after the end changes N. Round 2: the decision names the retry re-read in keeps_today, its pick and step 6, and dec.2026-11-17.a-retry-re-read-drops-a-deleted-file decides it with a proof. | yes | fixed |
| rv1.02 | dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | unclear | Round 1: step 10 joined two runs that cannot both happen. Round 2: step 10 reads "Proof 1, the delete is made after the end, no retry" and "Proof 2, Undo after the end". | no | fixed |
| rv2.01 | dec.2026-11-17.a-retry-re-read-drops-a-deleted-file | weak-proof | Step 1 and step 10 say "retries the failed file from Upload details", which names two different actions. prd/part-6-vault/legal-repository-import/retry.md legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start: "a retry from its row belongs to the same batch, and the footer Retry's files make a new batch of their own, with its own card and summary"; legal-repository-import.retry.r.retry-all: "a new summary that counts only those files"; app/src/clavia/repository/RepositoryUploads.tsx retryAll "the card moves to the new batch". Only the row's retry icon sets `retrying` and re-reads the old batch (wantsStatus). A tester who presses the footer Retry, the one button of the footer, gets a new card for 1 file, not "All 4 files added", so the proof fails for a reason that has nothing to do with the pick; and the pick says nothing of the footer Retry. Step 1, the chosen words and step 10 must say the retry is from the file's row (legal-repository-import.retry.r.one-file-in-the-window), and the outcome should say the footer Retry is untouched by the delete because it reads a new batch. | yes | open |
| rv2.02 | dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | unclear | The sentence rv1.01 found wrong is still in the slice's inputs. cases.md row legal-repository-document.delete.k.delete-held-at-batch-end carries both the new reason ("once done the card reads status again only while a retry from Upload details is not yet answered") and the old one ("and it reads status no more once done"), so the row says two opposite things; hard-parts.md hp.a-batch-document-deleted-mid-run still says "the card reads status no more once done". The decision pages are right, so this does not change an outcome, but write-proofs and plan-tasks read these files: drop the old sentence from both. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-repository-import-cancel-takes-back-a-used-document failed. The likely reason:
  the PM took the recommended option, and a Legal Admin's share and counterparty fix were lost with no trace when
  the uploader cancelled. Does the outcome guard against it? Yes: the keep-untouched, keep-all and ask-first options
  are on the card with their words, the proof shows the loss under the recommended option, and the default is wait.
- It is 3 months later and dec.2026-11-17.a-deleted-batch-file-leaves-the-count failed. The likely reason: an
  uploader of 5 saw "All 4 files added" and filed a bug that a file was lost. Does the outcome guard against it?
  Yes: may_change_if names it (count it as added, "1 was deleted since"), and nothing stored has to move.
- It is 3 months later and dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count failed. The likely reason: a
  builder read hard-parts.md "the card reads status no more once done", took the re-read out of a done card, and a
  row retry stopped updating the summary. Does the outcome guard against it? Partly: the page and its keeps_today
  quote the re-read, but the slice files still hold the old sentence (rv2.02).
- It is 3 months later and dec.2026-11-17.a-retry-re-read-drops-a-deleted-file failed. The likely reason: the
  tester pressed the footer Retry, got a new card for 1 file, marked the proof failed, and the row retry that the
  pick is about was never tested. Does the outcome guard against it? No (rv2.01).

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | Step 1 and step 10 say "retries the failed file from Upload details", which names two different actions. prd/part-6-vault/legal-repository-import/retry.md legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start: "a retry from its row belongs to the same batch, and the footer Retry's files make a new batch of their own, with its own card and summary"; legal-repository-import.retry.r.retry-all: "a new summary that counts only those files"; app/src/clavia/repository/RepositoryUploads.tsx retryAll "the card moves to the new batch". Only the row's retry icon sets `retrying` and re-reads the old batch (wantsStatus). A tester who presses the footer Retry, the one button of the footer, gets a new card for 1 file, not "All 4 files added", so the proof fails for a reason that has nothing to do with the pick; and the pick says nothing of the footer Retry. Step 1, the chosen words and step 10 must say the retry is from the file's row (legal-repository-import.retry.r.one-file-in-the-window), and the outcome should say the footer Retry is untouched by the delete because it reads a new batch. | A proof-wording gap, not a wrong pick: the retry in dec.2026-11-17.a-retry-re-read-drops-a-deleted-file must be pressed on the file's row in Upload details (retry.r.one-file-in-the-window); the footer Retry starts a new batch and card. Carried into its proof row proof.repository-retry-re-read-drops-a-file-deleted-after-the-end in prd/proofs.md. Vinay Khatri to confirm in review-pack. |
