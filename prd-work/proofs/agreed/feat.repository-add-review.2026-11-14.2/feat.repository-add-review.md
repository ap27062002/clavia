---
id: proof-review.feature-repository-add.round-3
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-repo-upload-r3
round: 3
status: done
---

# Proof review: feat.repository-add, round 3

Scope: the 16 draft rows `proof.repository-upload-*` and the states rows of screen.repository-upload-menu,
screen.repository-upload-progress and screen.repository-sharepoint-picker, for slices
slice.legal-repository-import-add-from-device and slice.repository-upload-progress-close. Judged from the
book alone (add-from-device.md, legal-repository-import 00-about.md, add-from-connection.md, retry.md,
legal-repository-document 00-about.md and add.md). A fresh reviewer: wrote no row and reviewed neither
round 1 (feat.repository-add-review-round-1.md) nor round 2 (feat.repository-add-review-round-2.md).
This is the last round: the 2 blocking findings still open are handed to the person under Open findings.

Round 2 re-check:
- pr2.01 fixed: the first tab is never reloaded or left; the reload and the 12-row read happen in a second
  tab, and the tabs are named the same in action and expected. The fix brings a new fault, pr3.01.
- pr2.02 to pr2.05, pr2.07 fixed: every reload of an upload tab waits until each chosen file's send is
  answered, and the expected says no leave warning shows at that reload.
- pr2.06, pr2.08 fixed: the 1,200-file row waits for every send before the reload and before the 1,200
  imports are counted; the row allows for files already Added at the reload.
- pr2.09 fixed as asked: only "no Added line, no document, no import left" for files handed past the
  chooser. But with unsigned files that leaves a build with no type check passing, pr3.02.
- pr2.10 fixed: the long name has single spaces only; counted again with a 6-letter tag: 64 (60 without
  .pdf) and 226 (222 without .pdf); the long-content row's names are 230 characters.
- pr2.11, pr2.12 fixed: the request route records every send of Scan 0412's and Draft NDA's bytes from the
  press, so a faked retry (a message with no re-send) fails the `run:` part; the 10 s hold and 200 ms reads
  remove the timing luck. pr3.03 notes a weaker part that remains (not blocking).
- pr2.13 fixed: the 5 s read became a 200 ms read plus the recorded re-send.
- pr2.14 to pr2.19 fixed: after every reload the Name heading is pressed once, so the list is A to Z
  (legal-repository-document.r.every-heading-sorts-and-blanks-go-last: ascending on the first click) before
  "above Aardvark Lease <tag>" is read; the SharePoint row too.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 16 |
| proofs with a wrong build tried | 16 |
| rules and journey steps checked against their row | 9 |
| findings, blocking | 2 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-upload-three-files-each-become-an-in-process-import | (a) In process rows placed by the sort, not pinned; (b) one batch value per person or per day; (c) In process rows shown to every Legal user; (d) rows pinned on the client only, lost after a reload | 2 seed documents made by upload, list sorted A to Z so Aardvark Lease is first and Alpen, Birch, Kestrel would sort below it; 3 files of 3 types in one choice, so N = 3 and 3 imports, 1 new batch not the seed's, startedBy Ana; 150-page scans keep them In process past the send wait; Ben on a second browser reads after his reload; the book's add-from-device.k.time says the imports are made the moment the files are chosen, so the 5 s read of 3 in-process imports follows the book | no: (a) and (d) fail "above Aardvark Lease" before and after the reload and new sort; (b) fails "not the seed files' batch"; (c) fails Ben's read | pass |
| proof.repository-upload-one-file-reads-in-the-singular | "Uploading 1 files" or "1 file. They show"; Cancel with nothing chosen makes an empty batch or opens a card; the row not pinned | Cancel first with no file, then exactly 1 file so N = 1; the 150-page scan stays In process past the send wait; list sorted A to Z after the reload | no: the exact words, the Cancel parts (no card, no import) and the row above Aardvark Lease catch each | pass |
| proof.repository-upload-a-second-upload-is-a-batch-of-its-own | the second choice joins the first batch; only the newest card updates; Upload is off while a batch runs | first batch of 10 long scans still In process when 2 more are chosen within 30 s; 2 batch values read; both cards read in the untouched first tab at the end; but the second tab is opened only after all 12 sends are answered (up to 10 minutes), and Orion SOW and Fjord MSA are signed 2-page PDFs, which may be Added by then | the wrong builds are caught, but a right build can fail "exactly 12 In process rows" and "fewer than 12 In process rows" in the second tab (pr3.01) | fix |
| proof.repository-upload-two-people-upload-the-same-file | batch key from the time cut to the second, shared by both; one person sees the other's In process row; the second file overwrites the first | one test presses Open in both browsers in the same second, createdOn read within 1 s of each other; a name no other row uses; each a 150-page scan, so both are In process after the send wait; naming "(1)" is legal-repository-document.add's numbering rule | no: 2 batch values, each sees exactly 1 row, and 2 documents with 2 names are all read | pass |
| proof.repository-upload-leaving-while-files-are-sent | (a) no warning; (b) unsent files dropped as soon as the warning shows, even on Stay; (c) imports left In process for files never sent; (d) every file of the batch dropped on Leave | a route lets 01 to 05 through and holds 06 to 10; reload then Stay; 06 released after Stay and answered; tab closed with 07 to 10 still held | no: two warnings read; 6 documents and no import of any state for 07 to 10 catch (b), (c) and (d) | pass |
| proof.repository-upload-the-file-chooser-offers-only-pdf-doc-and-docx | the input asks for the 3 types, but nothing behind it refuses another type, so a file that reaches the page some other way (Windows' chooser offers All files) is checked like any other | 9 items, 3 accepted; Rates <tag>.xlsx and Scan 0412 <tag>.jpg set on the input past the type list; but neither file is signed, so the signature check refuses both on a build with no type check, and "no document, no import left" holds | yes: a build with no accepted-type check passes (pr3.02) | fix |
| proof.repository-upload-a-sharepoint-folder-brings-only-its-pdf | the folder itself or its sub-folder Old gets an import; Rates.xlsx copied in; the sub-folder's files brought in | the folder holds exactly 1 PDF, 1 spreadsheet and a sub-folder with a signed PDF; add-from-connection.r.what-a-folders-other-files-show gives no import to "folders inside it", and the PM's answer skips sub-folders; Lease is a 150-page scan, so the 5 s read finds it In process | no: the message and card count 1, the card lines and the import read name only Lease, and no document Old Lease; Rates is only weakly held apart (pr3.04) | pass |
| proof.repository-upload-1200-files-past-2-gib-in-one-choice | a cap at 500 or 1,000 files, or 1 GB, 2 GB or 2 GiB; the files split into batches of a fixed size | 1,200 files of 1,800,000 bytes, 2,160,000,000 bytes, past 1,000 files and past 2 GiB by 12,516,352 bytes; the import count is read once every send is answered; the reload count allows rows already Added | no: 1,200 imports in one batch and 1,200 documents are read; a cap above 1,200 files and 2.16 GB cannot be caught by any one row | pass |
| proof.repository-upload-a-64-character-file-name-is-kept-whole | the name cut at 64, 100, 128 or 200; the extension dropped from the In process row; the typed name losing a key | 64-character name typed without a pause in Windows' File name box, and a 226-character name picked, both counted with a 6-letter tag (60 and 222 without .pdf), single spaces only; both 150-page scans, so both In process after the send wait; read in fileName, on the card line, the In process Name cell after a reload and sort, and the document Name | no: every place reads the whole name in order | pass |
| proof.repository-upload-close-while-checking-hides-the-card-until-the-batch-is-done | the card comes back at the first failure; Close stops the imports; the card comes back only after a reload; added documents wait for the card | 6 files: 4 pass, Draft NDA fails at the signature check, Scan 0412 fails at Reading in seconds, Long Scan (150 pages) passes last after minutes, so at least one 500 ms reading falls after the first failure and before the last pass | no: "no card in any reading while the count is above 0" catches the early return; documents appearing while hidden catch the wait | pass |
| proof.repository-upload-close-on-a-finished-card-drops-the-failed-files | the result shows at the first failure; the bar goes back; Close keeps the failed files for a later retry or on the server | readings every 500 ms while the count is above 0 (at least 3); the result read only at count 0; Close, then 2 minutes of readings, a page change and a reload | no: the readings, the bar parts and the stored reads of the two failed files catch each | pass |
| proof.repository-upload-skip-drops-the-failed-files-and-keeps-the-added | Skip closes the card but keeps Scan 0412 retryable; Skip removes the added documents | finished card with 4 added and 2 not added; Skip; 2 minutes of readings; reload; stored count of this run's documents | no: card never back, exactly 4 documents, no import or document of the failed files | pass |
| proof.repository-upload-a-group-retry-closes-the-card-for-good | (a) Retry shows "failed again" with no re-send; (b) the card opens again for the batch; (c) Draft NDA retried too | Scan 0412 is random data, so it fails again; the route records every send of its bytes and Draft NDA's from the press and holds the first 10 s; the table is read every 200 ms | no: (a) fails the `run:` part (exactly one re-send); (b) the readings; (c) the route and the reads; see pr3.03 for a weaker stored part | pass |
| proof.repository-upload-a-group-retry-that-passes-says-uploaded-successfully | the retry skips the check and adds the file at once; the message reads "failed again"; Draft NDA retried | the route corrupts only the first send of a readable signed scan, so the first try is Could not be read and the re-send passes; 5 files so the result is 3 added and 2 not added, as the book's example | no: the exact message, Scan 0412 as a document, 4 documents and no Draft NDA catch each; a retry with no check at all fails the random-data rows, which share the build | pass |
| proof.repository-upload-retry-all-closes-the-card-and-retries-only-the-unreadable | Retry all retries the Not signed group too; more than one message; no real re-send | two groups, only one retryable file; the route records sends of both files' bytes; reads every 200 ms; "no reading holds more than 1 new import" | no: the `run:` part and the reads catch each | pass |
| proof.repository-upload-long-names-and-many-lines-on-the-card | a fixed-width line that cuts long names with no hover; a card that grows past the window; Retry all shown with nothing to retry | 18 files, more lines than fit; two names of 230 characters; read and measured at 1280 px and 390 px wide; the 12 failures are all Not signed, so nothing can be retried | no: the measured spill, hover or wrap, reach of the last line and file, and "Retry all does not show" catch each | pass |

States: screen.repository-upload-menu (normal rows real; empty, error, deleted-item and long-content n/a with
real reasons: the menu holds fixed words, names no record and makes no call), screen.repository-upload-progress
(empty n/a with its reason; error rows really reach Not added lines; deleted-item n/a, a line names a file not
a record; long-content row measured at 1280 px and 390 px with more items than fit) and
screen.repository-sharepoint-picker (Microsoft's own screen; it picks files, not a linked record of this app,
so no picker rows of writer step 19b apply). No finding.

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.repository-upload-a-second-upload-is-a-batch-of-its-own | not-runnable | brought in by the round 2 fix: the second tab is opened only after all 12 sends are answered (up to 10 minutes), then must show "exactly 12 In process rows" before and after its reload; Orion SOW and Fjord MSA are signed 2-page PDFs whose checks can end in seconds, so a right build may show 10 and fail; the stored read is "taken with the first reading", which names no reading | make Orion SOW and Fjord MSA 150-page scans like the Batch Docs; open, sort, reload and read the second tab right after the second Open, with no wait for the sends (the second tab sends nothing, so its reload raises no leave warning); name the reading the stored 2-batch read is taken with | yes |
| pr3.02 | proof.repository-upload-the-file-chooser-offers-only-pdf-doc-and-docx | wrong-build-passes | the files handed past the chooser are unsigned, so the signature check refuses them on any build; "no document, no import left" then holds for a build with no accepted-type check at all; a person can reach this path (Windows' chooser offers All files), and legal-repository-import.c.accepted-type says image scans are not accepted | make Scan 0412 <tag>.jpg a scan of a letter with both signature blocks filled, so only an accepted-type check keeps it out; keep the expected: no document of it, no Added line, no import left | yes |
| pr3.03 | proof.repository-upload-a-group-retry-closes-the-card-for-good | weak-expected | "every reading that holds a new import ... shows it in-process, startedBy Ana, the first upload's batch" is true when no reading holds one, so a retry that re-sends the bytes but makes no import passes that part; the same holds in the pass-path and Retry all rows; the "new import of the same batch" is legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, which is not in this scope, and the `run:` part already catches a faked retry | for the retry rule's own rows: require at least one reading that holds the new import (the 10 s hold makes it readable when the import is made before the send) | no |
| pr3.04 | proof.repository-upload-a-sharepoint-folder-brings-only-its-pdf | weak-expected | Rates.xlsx is unsigned, so its "no document" holds on a build that copies it in; the import read names no moment, so an import made and refused in a second can be missed; the message count and the card lines still catch a build that brings it in | read the imports every 200 ms from the confirm until Lease is checked | no |
| pr3.05 | proof.repository-upload-close-while-checking-hides-the-card-until-the-batch-is-done | weak-expected | "the 6 In process rows are still at the top, above the seed documents" is read with the default newest-first sort, which puts new rows on top anyway; pinning is legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top, not this row's rule | none needed here; the upload rows read pinning under an A to Z sort | no |
| pr3.06 | proof.repository-upload-the-file-chooser-offers-only-pdf-doc-and-docx | weak-expected | "after the first Open ... exactly 3 In process rows" names no time, and the 3 files are 2-page documents | say "within 5 s of Open", as the other rows do | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-14-584147: the second-batch row's second tab is read only after a 10-minute send wait, when the 2-page second batch may already be Added, so a right build fails "exactly 12 In process rows" | round 3 is the last review round; the writer must change the row's files and the second tab's timing, and a fresh round cannot follow |
| pr3.02 | F-2026-11-14-583765: the file chooser row's files handed past the chooser are unsigned, so a build with no accepted-type check passes | round 3 is the last review round; the writer must make the .jpg a signed scan, and what the card shows for such a file is still an open book question (writer gap 5) |
