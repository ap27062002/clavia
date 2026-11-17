---
slice: slice.legal-repository-import-upload-progress
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, round 2; it wrote no decision and no question of this slice)
judged: 915b079766aed6b151cc17f3006ecc37d037ded7b79730aee5a1cac052b45c50
status: done
---

# Decision review, round 2: slice.legal-repository-import-upload-progress

Two outcomes: the one-way question q.legal-repository-import-cancel-takes-back-a-used-document (still open,
for the PM; not decided here) and the new two-way decision dec.2026-11-17.a-deleted-batch-file-leaves-the-count.
Round 1 is kept as `decisions-review-round-1.md`.

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 2 |
| two-way doors re-tested | 1 |
| pre-mortems written | 2 |

## Blind door tests
Written from `blind-doors/dec.2026-11-17.a-deleted-batch-file-leaves-the-count.md` before the decision page
was opened. The maker's door tests, read afterwards, are `no` on all 7 too: no `wrong-door`.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-17.a-deleted-batch-file-leaves-the-count | no: nothing is saved; the card counts the batch's import rows that exist, and no row changes shape | no: a batch running when it lands already loses the import with the delete today (cascade), so the count it sees does not change | no: the pick erases nothing; the delete is the existing action with its own rules | no: no email, message or outside call; the card is in the app | no: a count of files | no: a count, no personal data shown or kept | no: who may delete and who sees the card are unchanged |

## What was checked
- **Step 4 code quote (decision).** `backend/entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json`
  holds "List lines = asList(v('imports')).collect { row(it) }", and the status answer has no `total`, so
  `app/src/data/repositoryImport.ts` parseStatus falls back to "total: num(out.total) || ls.length": N is
  the number of import rows the server still holds. Right, once the import row is gone.
- **Silent claim (decision).** The three PM requests in `read` hold no "delete"; answers.md has no answer on a
  delete during an upload. Silent holds.
- **Reference quote (question).** Unchanged from round 1: "Okay understood, let it be 1 by 1 and write to PRD". Right.
- **Door (decision).** Two-way agrees with the blind row. R9 lists no book decision to re-test.
- **Pick lands.** row_answer keep; cases.md row legal-repository-document.delete.k.deleted-mid-batch-in-the-count
  names the decision; check.py D26 passes on keeps_today. But keeps_today holds only after the delete is made
  (rv2.01).
- **Round 1 re-check.** rv1.01: step 10 now has "Ben, a Legal Admin and so an Editor" (an Editor may use Share,
  legal-repository-document.r.viewer-and-editor) and "corrects its counterparty to \"Orbit Ltd\"": fixed.
  rv1.02: a fourth option "Ask the uploader first ... Cancel opens a dialog naming them" is offered, with
  step 5 citing pm:answers.md "ask first, then the cancel voids": fixed. rv1.03: the second and third options
  now carry the card's words ("Upload cancelled. N documents were kept because they were shared or changed."
  and "Upload cancelled. N files were added before it stopped."): fixed; the new fourth option has the same gap
  (rv2.04).
- **Law.** Both n/a hold: a count holds no personal data; the take-back copies and sends nothing.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-repository-import-cancel-takes-back-a-used-document | weak-proof | Round 1: a Viewer cannot share. questions.md step 10 now reads "When Ben, a Legal Admin and so an Editor, shares \"Orbit SOW\" with Lena and corrects its counterparty to \"Orbit Ltd\"", and the Then covers Ana, Ben and Lena. | yes | fixed |
| rv1.02 | q.legal-repository-import-cancel-takes-back-a-used-document | missing-option | Round 1: no ask-first option. questions.md options now hold "Ask the uploader first: when a document of the batch was shared or changed, Cancel opens a dialog naming them, and the uploader chooses to take them back too or keep them", and step 5 cites pm:answers.md "ask first, then the cancel voids". | yes | fixed |
| rv1.03 | q.legal-repository-import-cancel-takes-back-a-used-document | unclear | Round 1: options 2 and 3 gave no card words. They now read "Upload cancelled. N documents were kept because they were shared or changed." and "Upload cancelled. N files were added before it stopped." | no | fixed |
| rv2.01 | dec.2026-11-17.a-deleted-batch-file-leaves-the-count | part-way-missed | The delete is not made when Delete is pressed: prd/part-6-vault/legal-repository-document/delete.md legal-repository-document.delete.r.when-the-delete-is-made "hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first ... and until then keep the document stored". So while "<name> deleted." still shows, the import row still exists and the status still counts it (lines come from v('imports')). A batch that ends inside the hold reads "All 5 files added", and the file leaves N only on a later read, if the finished card reads again at all. keeps_today ("a deleted document's import is cascaded away, so the file already leaves N") is true only after the hold. Step 6 must name the held-delete state (and Undo after the batch ended) and say what the finished card shows. | yes | open |
| rv2.02 | dec.2026-11-17.a-deleted-batch-file-leaves-the-count | weak-proof | Step 10 "When Lena, a Legal Admin, deletes one of the 2 and the batch ends with all files passed / Then Priya's card reads \"All 4 files added\"" never says the "<name> deleted." message has gone (the delete made) before the last file passes. With the hold (rv2.01), a tester who deletes and lets the batch end at once sees "All 5 files added", so the proof fails or passes by timing, not by the pick. The Given/When must fix the order: the message goes, then the batch ends. | yes | open |
| rv2.03 | dec.2026-11-17.a-deleted-batch-file-leaves-the-count | unclear | The proof's Then reads the card's words, but the saved export builds a different line: 6af6f0e9f3a78544d06d173a_10.json "String result = open ? '' : ((added + ' added') + (notAdded ? (' · ' + notAdded + ' not added') : ''))", and finishedOf shows "status.result" when it is set. If the live automation matches the export, the card reads "4 added", not "All 4 files added" (legal-repository-import r.the-finished-card), whatever the pick. The export may be stale; S1 or S5 should confirm. Not this decision's fault. | no | open |
| rv2.04 | q.legal-repository-import-cancel-takes-back-a-used-document | unclear | The new fourth option gives no card words for the uploader who chooses to keep the shared or changed documents ("Upload cancelled. Nothing was added." is then wrong). If the PM picks it, the words are a follow-up. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-repository-import-cancel-takes-back-a-used-document failed. The likely
  reason: the PM took the recommended option and a Legal Admin's share and counterparty fix were lost with
  no trace when the uploader cancelled. Does the outcome guard against it? Yes now: the ask-first and
  keep-the-used options are on the card (rv1.02 fixed) and the proof shows the loss (rv1.01 fixed); the PM chooses.
- It is 3 months later and dec.2026-11-17.a-deleted-batch-file-leaves-the-count failed. The likely reason:
  Lena deleted a document seconds before the batch ended, the delete was still held with Undo showing, and
  Priya's card said "All 5 files added" for a document that then vanished from the list; or the uploader of 5
  saw "All 4" and thought one was lost. Does the outcome guard against it? The second, yes (may_change_if). The
  first, no (rv2.01, rv2.02).

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | The delete is not made when Delete is pressed: prd/part-6-vault/legal-repository-document/delete.md legal-repository-document.delete.r.when-the-delete-is-made "hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first ... and until then keep the document stored". So while "<name> deleted." still shows, the import row still exists and the status still counts it (lines come from v('imports')). A batch that ends inside the hold reads "All 5 files added", and the file leaves N only on a later read, if the finished card reads again at all. keeps_today ("a deleted document's import is cascaded away, so the file already leaves N") is true only after the hold. Step 6 must name the held-delete state (and Undo after the batch ended) and say what the finished card shows. | Fixed by the maker after round 2, not re-reviewed (make-decisions allows 2 rounds): dec.2026-11-17.a-deleted-batch-file-leaves-the-count is narrowed to a delete made before the batch ends and its step-10 proof now lets the delete message go first; the held-delete-at-batch-end case is its own two-way decision, dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count, which keeps today's code. Vinay Khatri to confirm in review-pack. |
| rv2.02 | Step 10 "When Lena, a Legal Admin, deletes one of the 2 and the batch ends with all files passed / Then Priya's card reads \"All 4 files added\"" never says the "<name> deleted." message has gone (the delete made) before the last file passes. With the hold (rv2.01), a tester who deletes and lets the batch end at once sees "All 5 files added", so the proof fails or passes by timing, not by the pick. The Given/When must fix the order: the message goes, then the batch ends. | Fixed by the maker after round 2, not re-reviewed (make-decisions allows 2 rounds): dec.2026-11-17.a-deleted-batch-file-leaves-the-count is narrowed to a delete made before the batch ends and its step-10 proof now lets the delete message go first; the held-delete-at-batch-end case is its own two-way decision, dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count, which keeps today's code. Vinay Khatri to confirm in review-pack. |
