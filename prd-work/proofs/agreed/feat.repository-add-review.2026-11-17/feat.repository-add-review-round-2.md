---
id: proof-review.feature-repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb906-r2
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

Scope: the same 11 rows as round 1: the 10 draft rows that `feature_proofs.py list --slice` puts in slice
`slice.legal-repository-import-upload-progress` (the rows that prove its 7 rules), plus
`proof.repository-retry-re-read-drops-a-file-deleted-after-the-end` (asked by the slice's rv2.01), and the states
table rows of screen.repository-upload-progress and screen.repository-upload-details.
`feature_proofs.py check --slice` was 0 on every P check (P20 to P30) at the start of this round.

Round 1 findings, re-checked from the rows as they are now:

| round 1 | now | why |
|---|---|---|
| pr1.01 | fixed | Aardvark Lease and Zebra NDA are now added in two uploads, each closed before the next, with a run-time read that Zebra is newer by Created on; the End date sort's second press (A to Z first, screen.intake-list.column-sort) puts Aardvark on top, so the reset to newest first is seen |
| pr1.02 | open (pr2.01) | the bar's share is now measured, but "grows at least once over the run" is met by a bar that stays empty and jumps to full at Processing completed |
| pr1.03 | fixed | Slow C fails at Checking signatures and Slow A passes while the window is open, each read at the first reading after its stored result, with no reload; the subtitle's count while running is a brother gap, filed as pr2.02 |
| pr1.04 | fixed | Scan A is replaced with a readable copy before the footer Retry, so a right build ends "1 of 2 files added · 1 failed" with Scan A a document byte for byte, and the new card's title wording is not asserted |
| pr1.05 | fixed | the running card is measured at 1280 px and 390 px while Good is still checked, and the finished card and Upload details at both widths after the end |
| pr1.06 | fixed | the deleted-item cell of screen.repository-upload-progress names the three delete rows, and all three are in proofs.md |
| pr1.07 | open, not blocking (pr2.04) | no row can press Cancel while the modal is open; still a book question, and not yet in `prd-work/findings/part-6-vault.md` |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 11 |
| proofs with a wrong build tried | 11 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-upload-card-shows-at-once-in-the-corner | (a) a build that keeps the End date sort; (b) a bar that stays at 0 while files are checked and jumps to full when the card reads Processing completed | Aardvark and Zebra are added in two closed uploads, so Zebra is newer by Created on (checked at run time); End dates T+10 and T+400 and two presses of the heading (A to Z, then turned round) put Aardvark on top, so only a reset puts Zebra above it; 14 slow 150-page scans keep the batch running for minutes, read every 5 s | (a) no: Zebra above Aardvark fails it; (b) yes: the bar never shrinks, is below full while checked, grows once (at the end) and is full at the end, so every bar clause holds | fix |
| proof.repository-upload-a-file-in-process-shows-in-no-row | a build that shows an "In process" row only after a reload, or counts the file in the Status chip, or adds the DPA only when the batch ends | Base MSA and Base DPA give the chip two Active counts before; the 1-page DPA passes while the 150-page MSA is still checked (run-time check, else not runnable); the second user reloads; Alpen is searched while in process | no: a row, a count change or a DPA that waits breaks a screen or stored part | pass |
| proof.repository-upload-an-added-file-under-another-filter-stays-out | an optimistic insert that puts each added file at the top of the list whatever the filter | the list is filtered to Expired holding Old Lease (End date T-30, Renewal None); the DPA's End date is two years after T, so it reads Active; readings every 2 s cover the run and after it | no: the DPA in the Expired list at any reading fails it | pass |
| proof.repository-upload-cancel-takes-back-what-was-added | a Cancel that hides the two added rows in the browser but leaves them stored, or lets the slow checks go on | the two 1-page DOCX pass while three 150-page scans are still checked, so 2 documents exist at Cancel; the slow imports' step is read every 10 s for 3 minutes; the second user reloads; stored documents with <tag> must be 0 | no: the stored read finds 2 documents, or a slow step moves | pass |
| proof.repository-upload-the-finished-card-and-upload-details | headings that open unfolded, a retry icon on the signature failure, Escape closing the modal, the failed files kept on the server | 3 signed files pass, Draft NDA has an empty counterparty block, Scan 0412 is 0 bytes, so the end is 3 of 5 with one failure per reason; three clicks on one heading test fold, unfold, fold back; Escape and the outside click are both tried; the stored read after the card's Close names both failed files | no: each wrong build breaks a screen or stored part | pass |
| proof.repository-upload-details-while-the-batch-runs | (a) a window that lists files once when opened; (b) a window that moves files live but keeps its subtitle at "3 files upload in process" until the batch ends | Quick One, Quick Two pass and Draft NDA fails before Show progress (run-time check), so 3 slow files are in process at open; Slow C's empty counterparty block makes it fail while the window is open, and Slow A passes while it is open; reads every 10 s with no reload until the end, when the end subtitle is "2 of 6 files could not be added." (Draft NDA and Slow C) | (a) no: Slow C and Slow A must move at the first reading after their stored result; (b) yes: the subtitle is read only at open and at the end | fix |
| proof.repository-retry-one-file-from-its-row-in-the-window | a row retry that resends the old 0-byte copy, opens a new batch, skips steps, or updates only the window | Kestrel DPA is replaced in SharePoint with a readable copy before the retry, so a right build adds it and a resend fails; the stored new import must hold the first batch value and every step from reading; card and subtitle both read; second user reads every 10 s | no: each wrong build breaks the stored steps, the batch value, the bytes or a count | pass |
| proof.repository-retry-every-file-left-from-the-footer | a footer Retry that fails every file without checking it, or retries Draft NDA, or keeps the first batch | Scan A is replaced with a readable signed copy and Scan B left at 0 bytes before Retry, so a right build ends "1 of 2 files added · 1 failed" with Scan A a document byte for byte; the stored read asks a new batch value and every step from reading, and no new import for Draft NDA | no: a check-nothing build fails Scan A's add; a wrong batch or a Draft NDA import fails the stored part | pass |
| proof.repository-upload-long-names-and-many-failed-files | a card whose Cancel or time left is pushed out at 390 px; a long name that pushes the retry icon out | 40 failed files with 226-character names and one 150-page scan keep the batch running; the running card is measured at 1280 px and at 390 px while Good is still checked, then the finished card and Upload details at both widths | no: a cut or pushed-out fact at either width fails it | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | a retry that cuts the file name or drops a key typed without a pause | the 64-character name is typed without a pause into the picker's search, the 0-byte file fails, is replaced with a readable copy, and the row retry makes a new import whose fileName is read; the document name is read after a reload | no: a cut or dropped character shows in the import or the document name | pass |
| proof.repository-retry-re-read-drops-a-file-deleted-after-the-end | a card that keeps its end count after a delete and a later row retry; a footer Retry in place of the row icon | the row's retry icon (retry-file) keeps the retry in the same batch, so the same card re-reads; Good 1 is deleted after the end and its Undo has gone, so the card reads 4 of 5 before the retry and "All 4 files added" after | no: "All 5" or "4 of 5" after the retry fails it | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.repository-upload-card-shows-at-once-in-the-corner | wrong-build-passes | (pr1.02 still open) "grows at least once over the run" is met by the jump to full at Processing completed, so a bar that stays empty while all 14 files are checked passes every bar clause; the rule's "a bar for the share of files checked" is never seen while the batch runs | expected: at the first reading after the first Batch file is a row in the list, while the card still shows its step name, the bar's filled share is above 0 and below full; and it grows at least once at readings before the card reads Processing completed; fail if: the bar is empty at every reading before Processing completed | yes |
| pr2.02 | proof.repository-upload-details-while-the-batch-runs | wrong-build-passes | (brother of pr1.03) the rule's running subtitle is "N files upload in process", and its example makes N the files still in process (6 files, 2 added, 1 failed: "3 files upload in process"); the row reads the subtitle only at open and at the end, so a subtitle stuck at "3 files upload in process" while Slow C and Slow A leave Files in process passes | expected: at every reading while the batch runs, the subtitle's number equals the number of files listed under Files in process (2 after the first of Slow C or Slow A leaves; the wording for one file is not checked, the book does not give it); fail if: the subtitle's number differs from the files in process at any reading | yes |
| pr2.03 | proof.repository-upload-details-while-the-batch-runs | not-runnable | the run checks at run time that the quick files end while the slow ones run, but not that Slow C has not already failed when Show progress is pressed; if it fails early, "3 files upload in process" fails a right build | add to the setup: a run-time read when Show progress is pressed finds all three slow imports in process, and the row is marked not runnable, not failed, if not | no |
| pr2.04 | proof.repository-upload-cancel-takes-back-what-was-added | weak-expected | (pr1.07 still open) Cancel's "close Upload details if open" cannot be reached, since the modal closes only by Close or Retry (legal-repository-import.r.upload-details-closes-only-by-close-or-retry); it is a book question, not a row fault, and it is not yet in `prd-work/findings/part-6-vault.md` | no row change; send the question to write-prd (add_finding.py) | no |
