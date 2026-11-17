---
id: proof-review.feature-repository-add.round-3
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb906-r3
round: 3
status: done
---

# Proof review: feat.repository-add, round 3

Scope: the same 11 rows as rounds 1 and 2: the 10 draft rows that `feature_proofs.py list --slice` puts in slice
`slice.legal-repository-import-upload-progress` (the rows that prove its 7 rules), plus
`proof.repository-retry-re-read-drops-a-file-deleted-after-the-end`, and the states table rows of
screen.repository-upload-progress and screen.repository-upload-details.
`feature_proofs.py check --slice` was 0 on every P check (P20 to P30) at the start of this round.

Round 2 findings, re-checked from the rows as they are now:

| round 2 | now | why |
|---|---|---|
| pr2.01 | fixed | the card row now asks that, at the first reading after the first Batch file is a row and while the step name still shows, the bar is above 0 and below full, that it grows before Processing completed, and fails a bar that sits at 0 or at full then; a bar that stays empty and jumps to full at the end now fails. The bar is still not tied to the share of files checked: a new brother finding, pr3.01 |
| pr2.02 | fixed | the details row now asks, at every reading while the batch runs, that the subtitle's number equals the files listed under Files in process, and its fail if names a number that differs; a subtitle stuck at 3 fails once Slow C or Slow A leaves the list |
| pr2.03 | fixed | the action now has a run-time read that Slow A, Slow B and Slow C are all still in process before Show progress, and marks the row not runnable, not failed, if not |
| pr2.04 | fixed | no row change was asked; the question is in prd-work/findings/part-6-vault.md as F-2026-11-17-880488 (Cancel cannot be pressed while Upload details is open) |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 11 |
| proofs with a wrong build tried | 11 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-upload-card-shows-at-once-in-the-corner | (a) a bar that stays empty and jumps to full at Processing completed; (b) a bar driven by the clock or the time-left estimate, not by the files checked, that fills smoothly from 0 to full over the run | 14 slow 150-page scans keep the batch running for minutes and finish a few at a time, read every 5 s, so there is a reading with a Batch file in the list and the step name still showing; Aardvark and Zebra in two closed uploads with End dates T+400 and T+10 and two presses of the End date heading put Aardvark on top, so only a reset puts Zebra above it | (a) no: the bar at 0 while a Batch file is a row fails it, and it never grows before Processing completed; (b) yes: a time bar never shrinks, is above 0 and below full at the first-row reading, grows before the end and is full at the end, and no part compares its share with the files checked | fix |
| proof.repository-upload-a-file-in-process-shows-in-no-row | a build that shows an "In process" row only after a reload, counts the file in the Status chip, or adds the DPA only when the batch ends | Base MSA and Base DPA give the chip two Active counts before; the 1-page DPA passes while the 150-page MSA is still checked (run-time check, else not runnable); the second user reloads; Alpen is searched while in process | no: a row, a count change or a DPA that waits breaks a screen or stored part | pass |
| proof.repository-upload-an-added-file-under-another-filter-stays-out | an optimistic insert that puts each added file at the top of the list whatever the filter | the list is filtered to Expired holding Old Lease (End date T-30, Renewal None); the DPA's End date is two years after T, so it reads Active; readings every 2 s cover the run and after it | no: the DPA in the Expired list at any reading fails it | pass |
| proof.repository-upload-cancel-takes-back-what-was-added | a Cancel that hides the two added rows in the browser but leaves them stored, or lets the slow checks go on | the two 1-page DOCX pass while three 150-page scans are still checked, so 2 documents exist at Cancel; the slow imports' step is read every 10 s for 3 minutes; the second user reloads; stored documents with <tag> must be 0 | no: the stored read finds 2 documents, or a slow step moves | pass |
| proof.repository-upload-the-finished-card-and-upload-details | headings that open unfolded, a retry icon on the signature failure, Escape closing the modal, the failed files kept on the server | 3 signed files pass, Draft NDA has an empty counterparty block, Scan 0412 is 0 bytes, so the end is 3 of 5 with one failure per reason; three clicks on one heading test fold, unfold, fold back; Escape and the outside click are both tried; the stored read after the card's Close names both failed files | no: each wrong build breaks a screen or stored part | pass |
| proof.repository-upload-details-while-the-batch-runs | (a) a window that lists files once when opened; (b) a window that moves files live but keeps its subtitle at "3 files upload in process" until the batch ends; (c) a subtitle that counts the files not yet added (failed ones included) | Quick One, Quick Two pass and Draft NDA fails before Show progress, and a run-time read finds all three slow files in process then (else not runnable), so 3 are in process at open; Slow C's empty counterparty block makes it fail while the window is open, and Slow A passes while it is open; reads every 10 s with no reload until the end, when 2 of 6 failed (Draft NDA and Slow C) | no: (a) Slow C and Slow A must move at the first reading after their stored result; (b) and (c) the subtitle's number must equal the files under Files in process at every reading, which drops to 2 once Slow C or Slow A leaves | pass |
| proof.repository-retry-one-file-from-its-row-in-the-window | a row retry that resends the old 0-byte copy, opens a new batch, skips steps, or updates only the window | Kestrel DPA is replaced in SharePoint with a readable copy before the retry, so a right build adds it and a resend fails; the stored new import must hold the first batch value and every step from reading; card and subtitle both read; second user reads every 10 s | no: each wrong build breaks the stored steps, the batch value, the bytes or a count | pass |
| proof.repository-retry-every-file-left-from-the-footer | a footer Retry that fails every file without checking it, or retries Draft NDA, or keeps the first batch | Scan A is replaced with a readable signed copy and Scan B left at 0 bytes before Retry, so a right build ends "1 of 2 files added · 1 failed" with Scan A a document byte for byte; the stored read asks a new batch value and every step from reading, and no new import for Draft NDA | no: a check-nothing build fails Scan A's add; a wrong batch or a Draft NDA import fails the stored part | pass |
| proof.repository-upload-long-names-and-many-failed-files | a card whose Cancel or time left is pushed out at 390 px; a long name that pushes the retry icon out | 40 failed files with 226-character names and one 150-page scan keep the batch running; the running card is measured at 1280 px and at 390 px while Good is still checked, then the finished card and Upload details at both widths | no: a cut or pushed-out fact at either width fails it | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | a retry that cuts the file name or drops a key typed without a pause | the 64-character name is typed without a pause into the picker's search, the 0-byte file fails, is replaced with a readable copy, and the row retry makes a new import whose fileName is read; the document name is read after a reload | no: a cut or dropped character shows in the import or the document name | pass |
| proof.repository-retry-re-read-drops-a-file-deleted-after-the-end | a card that keeps its end count after a delete and a later row retry; a footer Retry in place of the row icon | the row's retry icon (retry-file) keeps the retry in the same batch, so the same card re-reads; Good 1 is deleted after the end and its Undo has gone, so the card reads 4 of 5 before the retry and "All 4 files added" after | no: "All 5" or "4 of 5" after the retry fails it | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.repository-upload-card-shows-at-once-in-the-corner | wrong-build-passes | (brother of pr2.01) the rule's bar is "a bar for the share of files checked", but every bar part checks only its shape over time (never shrinks, above 0 and below full at the first-row reading, grows before the end, full at the end); a bar driven by the clock or the time-left estimate meets all of them, so the share is never seen | at each reading, a run-time read counts this pick's imports that are added or not-added (F of 14); expected: the bar's filled share is at least F at the read before over 14 and at most F at the read after over 14; fail if: the bar's share is outside that span at any reading | yes |
| pr3.02 | proof.repository-retry-re-read-drops-a-file-deleted-after-the-end | not-runnable | the setup says "4 signed files" where every other row says "signed by both parties"; a tester who makes files signed by one party only makes a right build fail them at Checking signatures, so the card never reads "4 of 5" | write "Good 1 <tag>.pdf to Good 4 <tag>.pdf, each signed by both parties" | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-17-283404: proof.repository-upload-card-shows-at-once-in-the-corner checks only the bar's shape over time, never that it equals the share of files checked; a clock-driven bar passes | still open after round 3, the last review round; the fix is given in the finding (compare the bar with F of 14 imports checked at each reading); Vinay Khatri to decide in review-pack whether the writer adds it before the row is run |
