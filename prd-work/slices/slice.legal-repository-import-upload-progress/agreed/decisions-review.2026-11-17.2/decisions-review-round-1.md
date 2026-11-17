---
slice: slice.legal-repository-import-upload-progress
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, round 1 after the round-2 review was closed into agreed/)
judged: 2a73513612365f5287c5fed55c66d9e009123da01956ed747d978b7c99e01c65
status: done
---

# Decision review, round 1: slice.legal-repository-import-upload-progress

Three outcomes: the two two-way decisions dec.2026-11-17.a-deleted-batch-file-leaves-the-count and
dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count, and the one-way question
q.legal-repository-import-cancel-takes-back-a-used-document (still open for the PM; not decided here).
This is round 1 of a new review: the round 2 review, whose last round handed rv2.01 and rv2.02 to the person,
passed and was closed by step 5 (`scripts/blind_doors.py`) into
`agreed/decisions-review.2026-11-17/`, because the maker then changed questions.md and both decision pages
(make-decisions SKILL.md step 5 and "A slice that needs a fresh review after it passed ... runs steps 5 and 8").

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 1 |
| two-way doors re-tested | 2 |
| pre-mortems written | 3 |

## Blind door tests
Written from the copies `blind_doors.py` wrote at the start of this review, before either decision page was
opened. The maker's door tests, read afterwards, are `no` on all 7 for both: no `wrong-door`.
R9 lists no book decision of this slice to re-test.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-17.a-deleted-batch-file-leaves-the-count | no: nothing is stored; the card counts the import rows the delete already cascades away | no: a batch running when it lands reads the same count it reads today (keeps_today); no queue or member is moved | no: the delete is the person's own existing action; this pick only says how the card counts what it already removed | no: a count on the uploader's own card, nothing leaves the app | no: no price, plan or charge | no: a file count; a deleted file leaves Upload details, so no name of a deleted document is shown | no: who may delete is not changed; the uploader reads only their own batch |
| dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | no: nothing is stored; the finished card keeps the count it read at the end | no: the person inside a held delete keeps their message and Undo as today; the card does not change under them | no: the held delete and its Undo work as they do today; nothing new is erased | no: nothing leaves the app | no: no money | no: the uploader's own card counts a file they uploaded; no other person's data is shown | no: no right or role changes |

## What was checked
- **Reference quote (question).** prd-work/pm/request-2026-11-17-repository-upload-one-by-one.md line 12 holds
  "Okay understood, let it be 1 by 1 and write to PRD"; it is the PM's go for one-by-one adding and is silent on
  a used document, as step 3 says. Step 5's pm:answers.md "ask first, then the cancel voids" is the
  q.legal-request-signing-cancel-voids row (Apoorva Ankit, 2026-11-03): a different action, used only as a
  pattern for the fourth option. Fair.
- **Silent claims (both decisions).** None of the three PM requests in `read` contains "delete"; answers.md has
  no row on a delete during an upload. Silent holds for both.
- **Old rv2.01 / rv2.02 (closed review).** rv2.01: the held delete now has its own decision; the first
  decision is narrowed to "a delete made before the batch ends (its message gone)", and its step 6 points to
  the other. Fixed. rv2.02: step 10 now reads "her \"<name> deleted.\" message goes with no Undo, and only then do
  the other 3 pass and the batch end". Fixed. Old rv2.04: option 4 now carries the kept card's words
  ("Upload cancelled. N shared or changed documents were kept."). Fixed. Old rv2.03 (the repo export builds
  "<n> added") is now addressed in the first decision's step 4 (the live UAT card reads the book's shape;
  the export may be stale): no finding.
- **Step 4 links (first decision).** prd/part-6-vault/legal-repository-document/delete.md
  legal-repository-document.delete~legal-repository-import.l.document is `cascade`, "the import the document
  came from is deleted with it, for good"; the status counts import rows (total falls back to the lines'
  length, app/src/data/repositoryImport.ts parseStatus "total: num(out.total) || ls.length"). Right.
- **Step 4 code quote (second decision).** The quoted line is cut. The whole line,
  app/src/clavia/repository/RepositoryUploads.tsx wantsStatus, is
  "return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0 || b.pending.length > 0)", under the comment
  "A card's polling goes on while its batch is checked, or files retried in Upload details are not yet answered".
  So a finished card does read status again: see rv1.01.
- **Picks land.** Both have `changes: []` with `keeps_today`; cases.md rows
  legal-repository-document.delete.k.deleted-mid-batch-in-the-count and
  legal-repository-document.delete.k.delete-held-at-batch-end name their decision, with answer `keep`. No new
  use of another thing's id: the cascade link row exists. No rule_text, so nothing added that no one chose.
- **Law.** Both decisions: a file count on the uploader's own card; n/a holds. The question: no personal
  data is copied or sent; the deletes-data and permissions doors are already `yes`, so the PM decides.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | part-way-missed | The pick says "the card does not change when the delete is made later", and keeps_today and cases.md row legal-repository-document.delete.k.delete-held-at-batch-end say the finished card "reads status no more". Not so for a finished card with a failed file: app/src/clavia/repository/RepositoryUploads.tsx wantsStatus "return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0 \|\| b.pending.length > 0)" polls again after done while a file retried in Upload details is unanswered (legal-repository-import.retry.r.one-file-in-the-window), and poll() patches the card with the new answer (status: answer), whose N is the import lines still held. State missed: Priya's batch of 5 ends "4 of 5 files added · 1 failed" while Lena's delete of one added file is held; Lena's message goes (delete made, import cascaded); Priya then retries the failed file. The next status read has 4 lines, so the card's count changes then (to "All 4 files added" if the retry passes), the opposite of the pick, and step 10 (all 5 pass, no retry) never reaches it. Step 6 must name this state, the choice must say what the card shows on a read after done (drop the file then, or keep the end count), and step 10 needs a proof for it. | yes | open |
| rv1.02 | dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count | unclear | Step 10 joins two runs that cannot both happen: "still reads so after Lena's message goes; and if Lena presses Undo before her message goes". A tester runs it as two proofs (no Undo; Undo); write-proofs should split it. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-repository-import-cancel-takes-back-a-used-document failed. The likely
  reason: the PM took the recommended option, and a Legal Admin's share and counterparty fix were lost with no
  trace when the uploader cancelled. Does the outcome guard against it? Yes: the keep-used, keep-all and
  ask-first options are on the card with their words, the proof shows the loss, and the default is wait.
- It is 3 months later and dec.2026-11-17.a-deleted-batch-file-leaves-the-count failed. The likely reason: an
  uploader of 5 saw "All 4 files added" and filed a bug that a file was lost. Does the outcome guard against
  it? Yes: may_change_if names it (count it as added, "1 was deleted since"), and nothing stored has to move.
- It is 3 months later and dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count failed. The likely reason:
  a finished card with a failed file was retried after a held delete was made, the card's N dropped from 5 to
  4 under the uploader, and the tests, which promised "the card does not change", never ran that path. Does
  the outcome guard against it? No (rv1.01).
