---
id: proof-review.repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb906-r1-fresh
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

Scope: the 25 rows that `feature_proofs.py` reaches with `--slice prd-work/slices/slice.legal-repository-import-upload-card-hides-and-notifies` (24 from round 1 plus the new proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words). 8 are draft. Rows were read against the slice's chg.md section 3 as it stands now: legal-repository-import.r.hiding-the-card defines a part (one file, its own add-files call; the first accepted call starts the batch), a refusal (the call answers with an error or fails; the file is Not added, Could not be read), the words the card comes back with ("The files could not be added." and "The upload could not be read." when the answer has none), and the switch to another running upload. The 17 agreed rows are unchanged since their last review (P24 is 0) and are judged briefly. `check --slice`: every P check (P20 to P30) blocks 0.

## 0. Round 1 findings, re-checked
| finding | state | evidence |
|---|---|---|
| pr1.01 | fixed | the hide row's expected: "no notice shows at any reading from the × until a run-time read finds no import in process"; fail if "the notice shows before the batch ends" |
| pr1.02 | fixed | the hide row: "with the finished card showing she presses Upload"; expected "Upload is on and opens screen.repository-upload-menu"; fail if "Upload stays off once the finished card shows" |
| pr1.03 | fixed | the hide row blocks the status reads for 10 s while hidden; expected "during and after the 10 s of failed reads no card, message or error shows, and the batch goes on", and the notice parts still follow at the end |
| pr1.04 | fixed | the failed-reads row's second block answers HTTP 503 with words, and a third block answers 503 with no words |
| pr1.05 | fixed | the test measures T from the call log over 30 s; the window is 60 s - T to 60 s + T + 2 s after B0 (and B1) |
| pr1.06 | fixed, with new gaps | chg.md section 3 now defines part, refusal and words; F-2026-11-19-806480 closed; the new refused-part row proves a later part. The first-part case and the switch clause of the same sentence have no row (pr2.03, pr2.04) |
| pr1.07 | fixed | the menus row now opens the switcher (arrows, Escape, no other document, focus back) and the delete dialog (Escape, stored document kept, focus back on ⋯) |
| pr1.08 | fixed | `screen.repository-upload-progress` error now names the failed-reads row and the refused-part row |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 25 |
| proofs with a wrong build tried | 25 |
| rules and journey steps checked against their row | 13 |
| findings, blocking | 4 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words | (a) a refusal brings the card back only when it is open, so a hidden card ignores it; (b) once an error has brought the card back, the × no longer hides it; (c) the refused file is retried by itself and added; (d) the fallback words are some other text | the test answers Part 3's and Part 5's add-files calls itself, with words and with none; 5 slow scans keep the batch running; she presses × after Part 1 is accepted and again after the card is back | yes for (a): nothing holds Part 3's or Part 5's call until after the ×; parts are sent one after another as each file is sent, so a fast send can refuse Part 3 while the card still shows, and the card then "shows again" with the words whatever the hidden logic does (pr2.01); yes for (b): no part checks the card went after the second ×, and a card that stays up still "shows again" after Part 5 (pr2.02); no for (c): no import or document is ever made for Part 3 or Part 5; no for (d): exact words read | fix |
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
| pr2.01 | proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words | seeded-wrong | the rule's condition is "refused while the card is hidden". Each part's call is made "once that file is sent and the call before it has answered", so Part 3's call can come seconds after Part 1 is accepted, before she presses ×; Part 5's can come before the second ×. Then the refusal reaches an open card, and a build that ignores refusals while hidden passes | the test holds Part 3's add-files call unanswered until the × has been pressed and the card is gone, then answers it; the same for Part 5 after the second ×; expected adds "the card is hidden when the answer is given" | yes |
| pr2.02 | proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words | weak-expected | nothing checks the second × hides the card. A build where a card brought back by an error can no longer be hidden passes: the card is up when Part 5 is refused, so "the card shows again" holds | add: "screen: within 1 s of the second press the card is gone, and stays gone until the answer for Part 5"; fail if: "the second × does not hide the card" | yes |
| pr2.03 | (rule) legal-repository-import.r.hiding-the-card: "If a part, the first or a later one, is refused while the card is hidden" | missing-proof | the writer's reason ("no × before the batch exists") does not hold in the book: legal-repository-import.r.choosing-files-shows-the-card-at-once shows the card "at once" when files are chosen, the card has its round × (r.progress-is-one-card-per-batch), and proof.repository-upload-card-shows-at-once-in-the-corner itself expects the × within 2 s of Open, before a 150-page scan is sent and its add-files call answered. The sentence names the first part on purpose. A build that brings the card back only for a later part passes | add to the refused-part row, or a new row: she chooses the files, presses × as soon as the card shows, the test holds Part 1's add-files call until the card is gone, then answers it with an error with words; expected: the card comes back with those words, and Part 1 is listed under Could not be read | yes |
| pr2.04 | (rule) legal-repository-import.r.hiding-the-card: "when the refusal names another upload of the uploader's that is running, the card switches to that upload" | missing-proof | the writer's reason ("Upload is off while one runs") holds inside one page only. The slice's case legal-repository-import.check.k.two-browser-tabs says "each browser tab acts alone", so a second tab opened before the first upload has Upload on, and its first part is refused because another upload of hers runs; that is the refusal the clause is about. With the × shown at once (pr2.03), it can come while the card is hidden. A build that brings the card back with the words but does not switch, so Cancel is not one press away, passes | a row: actor.lawyer has the Repository list open in two tabs; in tab A she starts a slow upload and leaves it running; in tab B she chooses files, presses × as soon as the card shows, and the server's refusal of the first part (held by the test until the card is gone) names tab A's upload; expected: tab B's card comes back showing tab A's upload (its title and Cancel), with the refusal's words; stored: tab B's files make no import | yes |
