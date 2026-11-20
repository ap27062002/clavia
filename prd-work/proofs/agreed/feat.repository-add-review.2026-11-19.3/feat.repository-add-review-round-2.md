---
id: proof-review.repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb906-r2
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

Read with `--slice prd-work/slices/slice.legal-repository-import-upload-card-hides-and-notifies`: 37 rows reach the slice's 12 rules. `feature_proofs.py check --slice` gives every P check 0. Changed since round 1: the-notice-closed-with-its-x-keeps-the-card-for-the-list, an-end-read-after-a-reload-raises-no-notice, a-batch-that-ends-outside-the-shell-raises-no-notice, a-new-upload-replaces-a-waiting-finished-card, details-a-new-reason-does-not-move-focus and details-while-the-batch-runs, each reviewed afresh. The other 31 rows are as in round 1.

F-2026-11-19-817724: proof.repository-upload-a-batch-that-ends-outside-the-shell-raises-no-notice now takes no side. No reload happens, and no failed file has a line held only in the page. The book rule legal-repository-import.r.the-card-shows-on-the-list-only ("the card shows again ... when they come back to the list", from any other page of the app) and k.end-outside-the-shell both say the finished card shows. The Ours note speaks only of a reload, and of failed files lost by it.

## Re-check of round 1
| finding | state | evidence |
|---|---|---|
| pr1.01 | fixed | leg 2 hides the card, holds the same tab on about:blank through the end, comes back in that tab, and expects no notice |
| pr1.02 | fixed | Out 3 passes; the list part reads 'All 3 files added' with a tick and no View details, which both sides of the conflict give |
| pr1.03 | fixed | Show progress on the new card expects no Could not be read heading and no Wait 2; the corner is read 30 s after the new card's Close |
| pr1.04 | fixed | the setup's run-time guard: Focus 1 to Focus 6 all in process when Focus 7 fails, else not runnable |
| pr1.05 | fixed | Could not be read is opened again before the end and expected still open, chevron up, at the first reading after Processing completed |
| pr1.06 | still open, narrowed | the parts are added, but no reading is made to land while 1 to 5 files are in process (pr2.01) |
| pr1.07 | fixed | the run deletes Play <tag> when the row ends |
| pr1.08 | fixed | focus read every 250 ms for 3 s after the notice shows |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 37 |
| proofs with a wrong build tried | 37 |
| rules and journey steps checked against their row | 12 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-upload-the-notice-closed-with-its-x-keeps-the-card-for-the-list | the notice takes focus on mount or after its show animation, sits outside the tab order, or its × drops the finished card | the card is left open and she stays on screen.repository-details, a Shell page that is not the list (k.end-on-a-document-page), so the end raises the notice there; focus is read before it shows and every 250 ms for 3 s after, so a focus steal made after a short animation is read; Shut 3 is 0 bytes and the provider stays mounted, so the waiting card holds a failed file to retry | no | pass |
| proof.repository-upload-a-hidden-card-stays-hidden-after-a-reload | the hide flag lives in the card's React state, so the reload brings the card back; or the × acks the batch (hp.x-must-not-ack), so after the reload nothing is rebuilt and no notice ever comes; or a rebuilt batch is treated as unwatched and raises no notice | the × is pressed after every file is sent and the reload happens while a run-time read finds an import in process, so the batch ends after the reload with the page watching (the hidden half of k.end-after-a-reload); all 4 files pass, so 'All 4 files added' does not touch F-2026-11-19-817724 | no: the reload-time readings catch a card, and the end-time notice catches an ack and a silent rebuild | pass |
| proof.repository-upload-an-end-read-after-a-reload-raises-no-notice | a hide flag in session storage that only a watching page drops: a hidden batch that ends while the tab is off the app, then a return in the same tab, finds flag plus done and raises the notice; or every rebuilt done batch raises the notice | leg 1: card open, the batch ends with no tab open, then a new tab; leg 2: card hidden with ×, the same tab sits on about:blank until a run-time read finds neither import in process, then comes back in that same tab, so session storage still holds the flag of a batch that ended unwatched; nothing about the finished card is asserted, so F-2026-11-19-817724 is not touched | no: leg 2 catches the flag-plus-done notice and leg 1 the rebuilt-done notice | pass |
| proof.repository-upload-the-notice-shows-on-intake-after-a-reload-there | the provider boots the engine only when the Repository screen asks, so after a reload on Intake nothing polls and no notice comes | the reload is on Intake while a run-time read finds an import in process, and she never opens the Repository, so only a Shell-wide boot can see the end | no: the notice part fails | pass |
| proof.repository-upload-a-batch-that-ends-outside-the-shell-raises-no-notice | the provider sits above the Shell so the notice shows on the playbook page; coming back into the Shell raises a notice for the rebuilt end; or the finished card is lost once the provider unmounts | 3 slow scans that all pass; she stays on screen.playbook-details-page, outside the Shell, through the end, then Intake, then the list; with no failed file, nothing the card shows depends on a line held only in the page, and no reload happens: the book rule legal-repository-import.r.the-card-shows-on-the-list-only says the card shows again on coming back from any other page of the app, and k.end-outside-the-shell says the same, so both sides of F-2026-11-19-817724 agree here | no | pass |
| proof.repository-upload-a-new-upload-replaces-a-waiting-finished-card | the old finished card is queued behind the new one and comes back after the new Close; or Wait 2 is merged into the new Upload details | the waiting card is made by closing the notice with × on Intake (Wait 2 is 0 bytes, so it holds a failed file), then Upload over it on the list; Show progress on the new card reads its Upload details, and the corner is read for 30 s after the new card is closed | no | pass |
| proof.repository-upload-a-choice-sent-in-parts-raises-one-notice-at-its-real-end | the notice keys on the server batch reading done, which it does between parts; or it fires again when the batch flips back | Part C's add-files call is held until a run-time read finds Part A and Part B no longer in process and 60 s more, so the server batch reads done while a part is still to come; the card is hidden, so the notice is the only signal | no: the readings during the hold catch an early notice and "once" catches a second | pass |
| proof.repository-upload-a-retry-run-after-a-hidden-batch-has-its-own-x-and-notice | a notice-shown or hide flag kept on the card key is carried into the footer Retry run, so it starts hidden or raises no notice | the first batch is hidden with × and ends with its notice shown, then status and the footer Retry move the same card to a new batch; the retry run is hidden again and must end on its own | no: "within 2 s shows, not hidden" and the retry's own notice catch both | pass |
| proof.repository-upload-details-counts-files-not-names | N is the batch size (9), or batch size less added (7), or mergeLines drops a repeated name (5) | Google Drive keeps two files named Signed <tag>.pdf; a run-time guard makes the read at exactly 2 added, 1 failed, 6 in process, so 9, 8, 7 and 5 all differ from 6 | no | pass |
| proof.repository-upload-details-a-new-reason-does-not-move-focus | the first reason heading mounts with autoFocus, or the list re-keys View all and focus drops to the body | focus is on View all before any file fails; the run-time guard makes sure Focus 1 to Focus 6 are all in process when Focus 7 fails, so 6 stay, the link stays, and a right build has no reason to move focus | no | pass |
| proof.repository-upload-a-sharepoint-card-keeps-its-title-after-a-reload | the rebuild hard-codes source device-upload and titles the card 'Uploading 3 files' | a SharePoint folder of 3 slow scans and a reload while a run-time read finds an import in process | no | pass |
| proof.repository-upload-the-card-hides-with-its-x-and-the-notice-shows-on-the-list | the × hides in card state only, or a blip brings it back, or focus falls to the body (agreed, unchanged; brief) | 6 files with one of 0 bytes, × by keyboard, 10 s of blocked reads, Intake and back while in process, then the end on the list | no | pass |
| proof.repository-upload-a-hidden-card-comes-back-after-a-minute-of-failed-reads | the failed-read clock never resets or counts the 40 s block (agreed, unchanged; brief) | two blocks timed against T, the measured read gap, with a pass-through between | no | pass |
| proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words | a refused later part stays silent while hidden (agreed, unchanged; brief) | Part 3 answered with test words and Part 5 with none, while hidden | no | pass |
| proof.repository-upload-a-refused-first-part-brings-the-hidden-card-back | the batch is tied to the first call, so a refused first part loses the second file (agreed, unchanged; brief) | First 1's call held and answered with an error after the × | no | pass |
| proof.repository-upload-a-refusal-naming-her-running-upload-switches-the-card-to-it | a busyBatch refusal shows the hidden card of its own 2 files (agreed, unchanged; brief) | tab B uploads while tab A's 6 files run, and the server's own refusal is read | no | pass |
| proof.repository-upload-the-notice-on-another-page-and-its-status-link | the notice has a timer, or status opens the list with no card (agreed, unchanged; brief) | the end happens while she stays on Intake with the card open | no | pass |
| proof.repository-upload-no-notice-while-the-card-is-open | a notice fires on every end (agreed, unchanged; brief) | she keeps the card open on the list through the end, then visits Intake | no | pass |
| proof.repository-upload-the-card-shows-on-the-list-only | the card shows on Intake, or returns with a stale step (agreed, unchanged; brief) | Intake and back while a run-time read finds an import in process | no | pass |
| proof.repository-upload-card-shows-at-once-in-the-corner | the card waits for the first status read, or has words after the time left (agreed, unchanged; brief) | 14 files, readings every 250 ms from Open | no | pass |
| proof.repository-upload-one-file-runs-the-six-steps-in-order | the card shows Step n of 6 or a step goes back (agreed, unchanged; brief) | a listener on the step's writes and readings every 500 ms | no | pass |
| proof.repository-upload-the-finished-card-and-upload-details | the dialog grows as a reason opens, or the mark is Intake's pale one (agreed, unchanged; brief) | 3 good, 1 unsigned, 1 of 0 bytes, measured after each click | no | pass |
| proof.repository-upload-details-while-the-batch-runs | the dialog remounts at the end and folds every reason; or View all N files or Show fewer stays at four in process | Could not be read is opened again before the end and read at the first reading after Processing completed; the 7 slow files fall as they are added, read every 10 s, but nothing makes a reading land while 1 to 5 are still in process: if the 6 signed slow scans end within one 10 s gap the first reading with five or fewer is at the end, when the link is gone anyway | the remount is caught; a link left at four passes when the files end together (pr2.01) | fix |
| proof.repository-upload-long-names-and-many-failed-files | a name pushes its spinner out at 390 px (agreed, unchanged; brief) | 40 files with 226-character names, 33 failed, measured at 1280 px and 390 px | no | pass |
| proof.repository-upload-cancel-takes-back-what-was-added | a cancel raises the notice, or keeps passed documents (agreed, unchanged; brief) | Cancel after two quick files are added while three slow ones run | no | pass |
| proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file | the card counts a deleted document after a row retry (agreed, unchanged; brief) | delete Done 1, then retry the scan | no | pass |
| proof.repository-upload-card-undo-before-the-erase-keeps-the-file | Undo is ignored by the recount (agreed, unchanged; brief) | delete and Undo Done 1, then retry the scan | no | pass |
| proof.repository-upload-card-a-row-retry-re-reads-the-count | the count is kept in the page, not read again (agreed, unchanged; brief) | a second user deletes Good 1 before the retry | no | pass |
| proof.repository-upload-two-people-upload-the-same-file | one batch for both people (agreed, unchanged; brief) | two browsers press Open in the same second | no | pass |
| proof.repository-upload-a-64-character-file-name-is-kept-whole | a key dropped in a typed name (agreed, unchanged; brief) | 64 characters typed with no pause, then reloads | no | pass |
| proof.repository-drive-pick-a-folder-of-three | the skipped files are imported, or Upload stays on (agreed, unchanged; brief) | a SharePoint folder of a PDF, a DOCX, an XLSX and a subfolder | no | pass |
| proof.repository-drive-google-drive-pick-keeps-a-long-file-name | the source title is lost or the name cut (agreed, unchanged; brief) | a 64-character name picked in Google's picker | no | pass |
| proof.repository-retry-one-file-from-its-row-in-the-window | the row retry reuses the old import (agreed, unchanged; brief) | the SharePoint file is replaced before the retry | no | pass |
| proof.repository-retry-every-file-left-from-the-footer | the footer retry reuses the first batch (agreed, unchanged; brief) | one replaced file and one left at 0 bytes | no | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | the retry's import cuts the name (agreed, unchanged; brief) | a 64-character name that fails and is retried | no | pass |
| proof.repository-add-a-passed-file-is-added-at-once-while-the-rest-is-checked | documents are made only at the batch's end (agreed, unchanged; brief) | one quick file and one slow scan, stored reads every 5 s | no | pass |
| proof.repository-menus-calendars-and-dialogs-use-standard-keys | Escape leaves focus on the body (agreed, unchanged; brief) | keys only, through the Upload menu, Type, End date, switcher and delete dialog | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.repository-upload-details-while-the-batch-runs | wrong-build-passes | the new part "at the first reading with five or fewer files being checked, neither link shows" holds by luck: the 6 signed slow scans are the same kind of file and may end within one 10 s gap, so the first reading with five or fewer is at the batch's end, when the link is gone in any build. A build that keeps 'View all 4 files' or 'Show fewer' at four in process then passes (rest of pr1.06) | add to the setup's run-time guard: a reading of the window is taken while a run-time read finds 1 to 5 slow files in process, and the row is marked not runnable, not failed, if none is; or read the window every 2 s from the first slow file added to the end | yes |
| pr2.02 | proof.repository-upload-an-end-read-after-a-reload-raises-no-notice | weak-expected | the setup now holds Late 1 to Late 4, but leg 1's action says "chooses the 2 files" and "none of the 2" without naming them | write "chooses Late 1 <tag>.pdf and Late 2 <tag>.pdf" in leg 1 | no |
