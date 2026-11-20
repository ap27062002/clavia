---
id: proof-review.repository-add.round-3
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb906-r1-fresh
round: 3
status: done
---

# Proof review: feat.repository-add, round 3

Scope: the 27 rows that `feature_proofs.py` reaches with `--slice prd-work/slices/slice.legal-repository-import-upload-card-hides-and-notifies` (25 from round 2 plus the 2 new rows). 10 are draft. Rows were read against the slice's chg.md section 3. The 17 agreed rows are unchanged since their last review (P24 is 0). `check --slice`: every P check (P20 to P30) blocks 0. This is the last round. pr3.01 and pr3.02 were fixed by the writer in this round and re-checked here; no blocking finding is left.

## 0. Round 2 findings, re-checked
| finding | state | evidence |
|---|---|---|
| pr2.01 | fixed | the refused-part row "holds the add-files call for Part 3 <tag>.pdf unanswered ... until the card is gone, then answers it", and holds Part 5's "until the card is gone after that second press" |
| pr2.02 | fixed | expected: "within 1 s of the second press the card is gone, and it stays gone at every reading until Part 5 <tag>.pdf's answer"; fail if "the card stays after the second press or shows again before Part 5's answer" |
| pr2.03 | fixed, with a new fault | proof.repository-upload-a-refused-first-part-brings-the-hidden-card-back holds First 1's call until the card is gone and expects the card back with its words; its hedge lets a wrong build pass (pr3.01) |
| pr2.04 | fixed | proof.repository-upload-a-refusal-naming-her-running-upload-switches-the-card-to-it: two tabs, tab B's first call held until its card is gone, the real server refuses it; expected: tab B's card is tab A's upload, 'Uploading 6 files', with Cancel, at tab A's stored step, holding W |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 27 |
| proofs with a wrong build tried | 27 |
| rules and journey steps checked against their row | 13 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words | (a) a refusal brings the card back only when it is open; (b) a card brought back by an error can no longer be hidden; (c) the refused file is retried by itself and added; (d) other fallback words | Part 3's call is held unanswered until the card is gone after the first ×, and Part 5's until it is gone after the second ×, so both refusals reach a hidden card; 5 slow scans keep the batch running | no for (a): each answer is given only after the card is gone; no for (b): "within 1 s of the second press the card is gone, and it stays gone ... until Part 5's answer"; no for (c): no import ever made for Part 3 or Part 5; no for (d): exact words | pass |
| proof.repository-upload-a-refused-first-part-brings-the-hidden-card-back | (a) a refused first part stops the whole choice, so First 2 is never sent and no batch starts; (b) the finished card counts only the batch's imports, reading 'All 1 file added' and dropping the refused file; (c) the × is not drawn until the first call answers; (d) the card stays hidden after the refusal | First 1's call is held unanswered until the × has been pressed and the card is gone, so the refusal reaches a hidden card before any batch exists; First 2's call is let through, so its acceptance starts the batch ("the first call the server accepts starts the batch") and its 150-page scan keeps it running while she presses Show progress | no for (a): Show progress is pressed only once a step name shows, and the stored parts need First 2's import in a batch of its own and its document at the end; no for (b): the finished card must read exactly '1 of 2 files added · 1 failed'. That count is the book's: N is the files chosen (the card titled 'Uploading N files' shows at once, before any call), and the sentence makes a refused part's file Not added, Could not be read, so it is a failed file though it never got an import; the refused-part row lists such files in Upload details the same way; no for (c) and (d): × pressed within 2 s of Open, card back within 3 s with the words | pass |
| proof.repository-upload-a-refusal-naming-her-running-upload-switches-the-card-to-it | (a) tab B shows the words but keeps a card of its own 2 files; (b) the switched card shows a stale or blank step; (c) the server's answer holds no words and the card shows none | tab A's 6 slow scans run; tab B, not reloaded, still has Upload on; tab B's first call is held until its card is gone, then the real server refuses it because tab A's upload runs (not runnable if the server accepts) | no for (a) and (b): the card must read 'Uploading 6 files', with Cancel, at tab A's stored step; no for (c): the expected now reads 'holding the words W, or The files could not be added. when W is empty', with a fail if to match | pass |
| proof.repository-upload-the-card-hides-with-its-x-and-the-notice-shows-on-the-list | the × shows the notice at once; Upload stays off after a hidden batch ends; a short failed read loses the end; old tooltip; focus on the body | 5 slow scans and a 0-byte file make the batch end "5 of 6 · 1 failed" minutes after the ×; a 10 s block of reads while hidden; focus put on the × with Tab | no: no notice before the end, Upload on with the finished card, card stays hidden and the notice comes after the 10 s block, tooltip and focus in fail if | pass |
| proof.repository-upload-a-hidden-card-comes-back-after-a-minute-of-failed-reads | failed time summed across blocks; only dropped calls counted, 503 answers read as no news; the first block's words kept in the third block; a fixed 3-s tick assumed | 40 s dropped, a read through, 75 s of 503 with words, a read through, × again, 75 s of 503 with no words; T measured before the first block | no: no card before 60 s - T after B0 (a summed total would show it about 20 s in), card back with "Status read refused for test <tag>", then with "The upload could not be read." in the third block, not before 60 s - T after B1 (so a × that no longer hides fails too) | pass |
| proof.repository-upload-card-shows-at-once-in-the-corner | the × drawn with other tooltip words; Upload on while a batch runs or off after Processing completed; the card pushes the list down | 14 slow scans; the list sorted by End date first; row positions noted to the pixel | no: unchanged since round 1, still holds against the new sentences | pass |
| proof.repository-upload-cancel-takes-back-what-was-added | Cancel leaves the quick documents stored; Upload off after Cancel until a reload; slow files go on | 2 quick DOCX read added while 3 slow scans run | no: 0 stored documents, no slow import moves in 3 minutes, Upload opens the menu before any reload | pass |
| proof.repository-drive-pick-a-folder-of-three | Upload turned off only for a device batch | a SharePoint batch of 2 runs while she presses Upload | no: no menu while running; menu after Processing completed | pass |
| proof.repository-drive-google-drive-pick-keeps-a-long-file-name | the same, for Google Drive | a slow Google Drive scan runs while she presses Upload | no: the same two Upload parts | pass |
| proof.repository-menus-calendars-and-dialogs-use-standard-keys | delete dialog Escape deletes or loses focus; switcher takes no arrows or Escape opens another document | two documents added so the switcher lists two; the delete dialog opened from the row's ⋯ with keys | no: stored Birch NDA kept, list still shows it, focus read after each Escape, Birch NDA still open after the switcher's Escape | pass |
| proof.repository-upload-two-people-upload-the-same-file | each card lists both people's files | second test user; both press Open in the same second | no (agreed, unchanged) | pass |
| proof.repository-upload-a-64-character-file-name-is-kept-whole | a dropped key in the typed name | 64 characters typed with no pause, read after reloads | no (agreed, unchanged) | pass |
| proof.repository-upload-one-file-runs-the-six-steps-in-order | steps skipped or out of order | a listener catches every step write | no (agreed, unchanged) | pass |
| proof.repository-upload-the-finished-card-and-upload-details | marks swapped; sections unfolded at first | 3 good, 1 unsigned, 1 0-byte file | no (agreed, unchanged) | pass |
| proof.repository-upload-the-notice-on-another-page-and-its-status-link | notice before the end, or with a timer | she leaves for Intake with no × | no (agreed, unchanged) | pass |
| proof.repository-upload-the-notice-closed-with-its-x-keeps-the-card-for-the-list | the notice's × drops the finished card | she closes the notice on the details page, then comes back | no (agreed, unchanged) | pass |
| proof.repository-upload-no-notice-while-the-card-is-open | a notice on top of the open card | she stays on the list pressing nothing | no (agreed, unchanged) | pass |
| proof.repository-upload-details-while-the-batch-runs | View all shows only five | 7 slow files cross five by two | no (agreed, unchanged) | pass |
| proof.repository-retry-one-file-from-its-row-in-the-window | the retry reuses the first copy | the file is replaced in SharePoint before the retry | no (agreed, unchanged) | pass |
| proof.repository-retry-every-file-left-from-the-footer | the footer Retry reuses the first card | 6 files, 2 failed, footer press | no (agreed, unchanged) | pass |
| proof.repository-upload-the-card-shows-on-the-list-only | the card comes back stale after Intake | a run-time read finds one import in process on her return | no (agreed, unchanged) | pass |
| proof.repository-upload-long-names-and-many-failed-files | the × or Show progress pushed out at 390 px | 40 files with 226-character names at 1280 px and 390 px | no (agreed, unchanged) | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | the retry cuts the name | a 64-character 0-byte file retried | no (agreed, unchanged) | pass |
| proof.repository-add-a-passed-file-is-added-at-once-while-the-rest-is-checked | the add waits for the batch's end | a quick PDF passes while a slow scan runs | no (agreed, unchanged) | pass |
| proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file | the card counts a deleted document | a document of the ended batch deleted, then a retry | no (agreed, unchanged) | pass |
| proof.repository-upload-card-undo-before-the-erase-keeps-the-file | Undo brings back the row only | Undo inside the message's time, read at 60 s | no (agreed, unchanged) | pass |
| proof.repository-upload-card-a-row-retry-re-reads-the-count | an old count after another person's delete | second test user deletes Good 1 before the retry | no (agreed, unchanged) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.repository-upload-a-refused-first-part-brings-the-hidden-card-back | wrong-build-passes | the book settles the hedge "Show progress if the card offers it, else View details". The new sentence: "the first call the server accepts starts the batch, and every later call joins it", and each call is made "once that file is sent and the call before it has answered". So after First 1 is refused, First 2's call is made and, once accepted, starts the batch, which runs for minutes (a 150-page scan). Show progress is on the card "while the batch is processing" (screen.repository-upload-progress.show-progress); View details is only on the finished card (screen.repository-upload-progress.view-details). Nothing in the row reads First 2. A build that stops the whole choice on a refused first part (First 2 never sent, the card ends "0 of 2 files added" with View details) passes through the "else" branch | drop the hedge: once the card is back and shows a step name, she presses Show progress; add "stored: an import is made for First 2 <tag>.pdf, in process, in a batch of its own, and when it ends a document First 2 <tag> exists"; fail if: "First 2 <tag>.pdf is not sent or not added, or the card offers no Show progress while First 2 is checked" | no: fixed in this round: the hedge is gone; she presses Show progress once a step name shows; stored: First 2's import in a batch of its own and its document at the end; the finished card reads '1 of 2 files added · 1 failed'; fail if First 2 is not sent or not added, or '0 of 2' |
| pr3.02 | proof.repository-upload-a-refusal-naming-her-running-upload-switches-the-card-to-it | weak-expected | "holding the words W" says nothing when the server's answer has no words; the sentence then gives "The files could not be added." | expected: "holding the words W, or 'The files could not be added.' when W is empty" | no: fixed in this round: expected and fail if now name 'The files could not be added.' when W is empty |
