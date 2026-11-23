---
id: proof-review.feature-repository-add.round-3
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb926-r3
round: 3
status: done
---

# Proof review: feat.repository-add, round 3

Scope: the same 90 rows `feature_proofs.py` gives for the feature (89 draft, 1 agreed). `check` at the start: every P
check 0. Full pass on the six rows the writer changed for round 2's findings:
proof.repository-clavia-an-envelope-of-two-lands-once, proof.repository-status-and-source-show-their-icons,
proof.repository-upload-the-file-chooser-offers-only-pdf-doc-and-docx,
proof.repository-upload-1200-files-past-2-gib-in-one-choice,
proof.repository-clavia-a-document-shows-its-request-as-a-link and
proof.repository-add-clavia-import-skips-the-signature-check (now draft again). The other 84 rows passed round 2
unchanged; their lines below are carried from round 2 with its verdict, not reviewed again.
Read: round 2 (`feat.repository-add-review-round-2.md`); legal-repository-document.add.r.sets-the-owner-and-who-may-see-it,
r.access-by-source-and-share, r.no-owner-without-a-legal-assignee, r.a-clavia-documents-viewers-are-copied-once,
f.owner, f.shared-with, r.a-clavia-document-shows-its-request ("to anyone who can open the document"),
r.no-access-to-the-request-shows-a-message (still `unknown`), r.the-read-says-what-the-request-is;
legal-repository-import.check.r.the-six-steps-in-order and check.r.a-clavia-file-skips-the-signature-check.

Round 2 findings, checked again:
- pr2.01: fixed. actor.legal-admin assigns <rq> to actor.lawyer before the upload, and a stored part reads each
  document's owner as actor.lawyer.
- pr2.02: fixed. Meera assigns <rq> to Ana before the upload; the request number is noted at run time.
- pr2.03: fixed. The three accepted files are 150-page scans with no text layer, read within 5 s of Open, with a
  run-time read that marks the part not runnable if any is already done.
- pr2.04: fixed. Read A before N and read B when the scroll ends bracket the count; both ends included.
- pr2.05 (not blocking): fixed. Raj, a Legal Junior on nothing of the request, is a Viewer by Share and reads the
  same linked Request line; he never presses it, so the row stays clear of the unknown no-access rule.
- pr2.06 (not blocking): fixed. The setup says Ana is the request's assignee before every signer completed. The row
  is draft again, so it had a full pass, which found pr3.01.

Brothers of pr3.01 among the six rows: none. The other rows that read imports by polling (the envelope row every
10 s, the file-chooser row once) count imports or read one moment, not a short step.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 90 |
| proofs with a wrong build tried | 90 |
| rules and journey steps checked against their row | 10 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-clavia-an-envelope-of-two-lands-once | (a) the right build of round 2 with the lawyer neither owner nor Viewer; (b) owner set to the sender or to the requester; (c) the combined envelope PDF as the certificate; (d) a republished event or a later fetch adds or replaces a certificate, or rewrites the request or lastUpdated; (e) a check-then-insert with no lock | actor.legal-admin now assigns <rq> to actor.lawyer in its assignee picker before she uploads, so under legal-repository-document.add.r.sets-the-owner-and-who-may-see-it she is the owner of both documents and sees them under r.access-by-source-and-share; the race: Connect held and the fetch paused until a run-time read finds 0 imports after the second signer, then the released event and a hand-run fetch go in the same second; ids, SHA-256, request and lastUpdated read before the two republishes | no: the new 'each document's owner is actor.lawyer's user id' part and fail-if catch (b); both readers can now see the rows, so a right build passes; (c), (d), (e) are caught as in round 2. pr2.01 fixed | pass |
| proof.repository-clavia-a-document-shows-its-request-as-a-link | (a) the Request line shown to Editors only; (b) shown as plain text to a person who may not open the request; (c) the read hard-codes may-open; (d) the link opens in the same tab; (e) a second call for the request | Raj, a Legal Junior on nothing of the request, is made a Viewer by Share alone by the owner (legal-repository-document.share); the rule shows the line 'as a link ... to anyone who can open the document', and the no-access rule (still unknown) is about the press, which Raj never makes, so the row asks only what is decided | no for (a), (b), (d), (e): Raj's part and its fail-if catch an Editors-only or plain-text line; (c) stays unreachable while the no-access rule waits for its question, as round 2 said. pr2.05 fixed | pass |
| proof.repository-clavia-an-older-document-shows-a-dash-for-request | the read and Download decide 'has a certificate' from Source = Clavia; the Request line shows 'RQ-' or a raw id for a blank request; the dash is a link | old data written straight to the store, Source clavia, created 14 Nov 2026 before 19 Nov, no request and no certificate, owner actor.lawyer so she sees it; the read is read for its certificate fact and Download is pressed once | no: a Source-based certificate flag shows a menu or Download certificate, which the fail-if names, and the read part catches it at the api; one press must save the stored file at once | pass |
| proof.repository-clavia-no-legal-assignee-lands-with-no-owner | owner set to the sender, to the non-Legal assignee or to the name-only assignee; the non-Legal assignee copied in as a Viewer; a Viewer can still edit | request A no assignee, request B assigned by actor.legal-admin to actor.requester (non-Legal), request C given a name alone through legal-activity.legal-intake-update-field (the book says it stores a name alone for a member with no user), said to be old data; actor.lawyer on each deal team so the Viewer copy is real; actor.legal-admin sends, so 'owner = sender' would show | no: blank owner on all three, Pat Ledger the tag never owner or Viewer, actor.requester not a Viewer, and actor.legal-admin's edit with the lawyer's read-only page catch each | pass |
| proof.repository-an-end-date-change-reworks-the-seven-years | the clock fixed at the first expiry (Ext erased); a new End date always restarts the clock, even on a terminated-in-force document; the warning decided from the old End date; the status warning shown on a terminated document | Ext at T-7y-10d is past its 7 years and confirmed, so it holds eraseNotBefore, then moves to T+2y; Back at T-3y moves to T-8y, past them, so the retention warning must show; Ended is set Terminated while in force on T (End date T+800), so T-8y must not move its clock; the status warning fires only on a hand-set status, and legal-repository-document.f.status-by-hand is a choice of active or expired only, which picking Terminated clears (legal-repository-document.set-terminated.r.terminated-ends-it-that-day), so Ended holds none and no status warning is right | no: each wrong build warns, erases or saves differently; the writer's 'Terminated is not a hand-set status' matches the book | pass |
| proof.repository-a-confirmed-status-warning-saves-like-the-field | the confirm closes the warning but leaves the calendar open; the confirmed save shows the Status-style message with no person; the current value or Escape saves or warns | Expired is picked by hand on a document whose End date is T+2y, so the next End date change must open the status warning; L1 is read before, so 'lastUpdated later than L1' and 'unchanged after' are both real | no | pass |
| proof.repository-upload-card-shows-at-once-in-the-corner | the card appears after the first server answer (more than 2 s); the list keeps the End date order; the time-left line keeps 'We'll notify you'; the × has no tooltip; Upload stays on while the batch runs | 14 scans of 150 pages keep the batch running for minutes; the list is put in End date order first and Zebra is checked to be the newer, so the default order is told apart from the End date order | no | pass |
| proof.repository-upload-a-file-in-process-shows-in-no-row | the DPA's document is made only when the MSA ends; the DPA joins the list as soon as it passes; the two rows join at different readings | a 1-page DOCX and a 150-page scan; a run-time read confirms the DPA's import is Added while the MSA is in process, else not runnable | no | pass |
| proof.repository-upload-cancel-takes-back-what-was-added | cancel stops the slow files but keeps the two quick documents made behind the scenes; cancel raises the upload notice | the quick imports are read Added, each with a document id, while the three slow ones are in process, before the press | no: 'legal_repository_document holds 0 documents whose Name holds <tag>' and the 3-minute top-right read catch them | pass |
| proof.repository-upload-the-finished-card-and-upload-details | both reason headings share one mark; the window grows when a heading opens | the setup makes one not-signed and one unreadable file, so both headings show | no: the marks and the height to the pixel are read | pass |
| proof.repository-upload-details-while-the-batch-runs | the label shows with no reason above it; added quick files stay listed; Retry runs while the batch runs | Draft NDA fails first while three scans run; Slow C fails later in view, so the 'files move as they fail' path is read | no | pass |
| proof.repository-upload-hiding-the-card-then-the-notice-on-the-list | the × cancels; the card comes back when she returns from Intake; the notice goes on a timer; 'status' does not bring the card back | the × is pressed at the second step of three 150-page scans, and the return to the list is checked to happen while an import is still in process | no | pass |
| proof.repository-upload-notice-on-intake-and-its-close | (a) 'status' only shows the card where it is pressed, or does nothing off the list; (b) the notice raised for every Legal user; (c) a notice closed with × comes back; (d) the details page counted as the Repository list, so no notice there | batch 1 ends while she sits on Intake, actor.legal-admin watches his Intake page every 2 s; × then 1 minute on Intake and 1 minute on the list; batch 2 (Slow D, Slow E) ends on Intake and 'status' is pressed there; batch 3 (Slow F) ends while she is on screen.repository-details, which the book says replaces the list and where the card does not show | no: 'status' must open the list with the finished card and close the notice; the second user must see no notice; the × is read on Intake and the list; the details page must show the notice | pass |
| proof.repository-upload-no-notice-while-the-card-is-open | the notice is raised for every batch end, also with the card open | she stays on the list with the card open and never presses ×, read every 2 s for 2 minutes after the end | no | pass |
| proof.repository-upload-details-shows-five-files-then-view-all | View all opens a new window; the choice is kept after the dialog closes; the count reads the batch total (9) | Scan 0 fails at once while the 8 scans run, so the label shows and 8 is more than 5; a run-time read at the end checks the 8 are still in process | no | pass |
| proof.repository-retry-one-file-from-its-row-in-the-window | the file retried from its row waits for some batch end to join the list; the retry starts at a later step | the 0-byte file is replaced by a readable scan before the retry, so a full re-check passes | no: the 10 s list reading and the stored steps catch both | pass |
| proof.repository-retry-every-file-left-from-the-footer | Scan A joins the list as soon as it passes in the footer retry; Draft NDA is carried into the new run | Scan A is made readable and Scan B left at 0 bytes, so the new run ends 1 of 2 | no | pass |
| proof.repository-upload-long-names-and-many-failed-files | the round × is pushed off the card by a long name; reason marks missing | names longer than their box and more failed files than fit, read at 2 widths | no | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | the retried import cuts the 64-character name | the name is typed whole and the retried import's fileName is read | no | pass |
| proof.repository-add-a-passed-file-is-added-at-once-while-the-rest-is-checked | passed files are added only when the batch ends; Alpen shows in the list before the end | a 1-page PDF beside a 150-page scan; not runnable only if the scan is out of process first | no | pass |
| proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file | the card keeps reading All 5 after a delete and a reload | a delete of one of 5 added files after the batch ended, then the erase window passes | no | pass |
| proof.repository-upload-card-undo-before-the-erase-keeps-the-file | Undo brings the row back but the import is erased, so the card reads All 4 | Undo before the message goes; read 60 s after | no | pass |
| proof.repository-upload-card-a-row-retry-re-reads-the-count | the card adds the retried file to its first count (All 5) | another person deletes Good 1 after the end, then a row retry adds Scan | no | pass |
| proof.repository-upload-card-every-file-deleted-shows-no-card | a '0 files' card shows after every file is deleted | both files deleted after the end, the reload after the erase window | no | pass |
| proof.repository-all-n-clears-only-the-filters | All N also clears the search, the group or the sort | D3 alone matches SharePoint, NDA and Later, so the button's count and the clear are told apart | no | pass |
| proof.repository-chips-offer-only-values-in-use | a chip lists every value of the type, used or not | two pending leases are in process, so an in-process value must not count | no | pass |
| proof.repository-status-and-source-show-their-icons | (a) one icon for every source; (b) Clavia or Google Drive drawn with no icon; (c) a right build in which Ana cannot see D9; (d) a Source count read from all documents of the tenant | Meera (actor.legal-admin) assigns <rq> to Ana before Ana uploads harbour-nda.docx, so Ana owns the Clavia document D9 and it lands on her list; <rq> is noted at run time, not a fixed RQ-1801; D1, D2, D4, D5, D6 by Upload Files (Device upload 5), D3 by SharePoint, D8 by Google Drive, D9 by Clavia: 8 documents, counts 1, 5, 1, 1; the run stops if the Repository is not empty first | no: each source and status is on a named row, the four icons must differ and match the menu; the wait now ends in a right build. pr2.02 fixed | pass |
| proof.repository-ticks-or-within-a-chip-and-across-chips | ticks in one chip combine with AND | MSA and DPA ticks add D2; Active removes it | no | pass |
| proof.repository-chip-menus-open-and-close | two menus open at once; a menu holds a search box | each close path is pressed in turn | no | pass |
| proof.repository-end-date-windows-from-today | windows count from the server's date or from the loaded rows only | D1 ends T, D5 on day 90, D6 on day 91; the 6 oldest are never loaded as rows | no | pass |
| proof.repository-today-is-the-browsers-own-date | today taken from the server's clock | two browser time zones a day apart around P | no | pass |
| proof.repository-custom-range-picked-backwards-includes-both-ends | the range drops an end day | the two picks are D6's and D3's end days, picked backwards | no | pass |
| proof.repository-custom-range-starts-over-goes-back-and-replaces | a third click extends the range | T-15, T-12, T-20 clicked in that order | no | pass |
| proof.repository-grouped-by-type | a second group level; Other forced last | five types seeded, Other among them | no | pass |
| proof.repository-grouped-by-counterparty-hides-empty-groups | empty group headers stay after a filter | Expired leaves only Birch Labs | no | pass |
| proof.repository-group-header-says-name-and-count | accessible name gives only the number | counts 1 and 2 seeded | no | pass |
| proof.repository-every-heading-sorts-blanks-last | blanks first on the reverse sort | D4 has no End date or counterparty | no | pass |
| proof.repository-nothing-matches-says-why | one empty message for both causes | SharePoint plus Terminated match nothing; zzqx matches nothing | no | pass |
| proof.repository-search-name-counterparty-and-type | search reads the name only | D1 and D5 match by counterparty only, D7 by type only | no | pass |
| proof.repository-long-text-is-cut-and-shows-on-hover | a long name wraps and makes its row taller | 83- and 60-character names, read at 1280 and 390 px | no | pass |
| proof.repository-list-scrolls-in-batches-of-25 | a tie at the batch edge repeats or skips a row | 30 Active documents tie across row 25 | no | pass |
| proof.repository-shared-address-opens-the-same-list | the address holds no filter or search | Active and batch set before the copy | no | pass |
| proof.repository-a-failed-read-and-a-re-sort | a failed second read empties the table | the test fails the second read once | no | pass |
| proof.repository-upload-two-people-upload-the-same-file | the old 'Files in process' heading drawn; the file listed twice, or a label drawn with no reason above it; the name cut | Quill MSA <tag>.pdf is a 150-page scan read within 5 s of Open, so it is still being checked; no file has failed, so the book's 'Uploading · N files' label must not show | no: the row now reads the file with its spinner and no label, as legal-repository-import.r.the-failed-files-summary-words says (pr1.07, pr1.09, pr1.11, pr1.12 fixed) | pass |
| proof.repository-upload-leaving-while-files-are-sent | no leave warning while bytes are still sent | the test holds the bytes of files 7 to 10 | no | pass |
| proof.repository-upload-the-file-chooser-offers-only-pdf-doc-and-docx | (a) the input accepts any type or image types; (b) a folder input; (c) a right build whose checks finish before Upload details is read; (d) the .xlsx or .jpg handed past the chooser becomes a document; (e) the card counts more than 3 | the three accepted files are now 150-page scans with no text layer, so Recognising text runs for minutes, and Upload details is read within 5 s of Open with a run-time read of the three imports at that moment; any already added or failed makes the part not runnable, never failed; no file has failed, so no reason heading and no 'Uploading · N files' label are right | no: the input's type list, the macOS chooser read by a person, the stored read of the two forced files and the 3-file card each catch their wrong build; a fast right build is now marked not runnable, not failed. pr2.03 fixed | pass |
| proof.repository-upload-a-sharepoint-folder-brings-only-its-pdf | the old 'Files in process' heading drawn; the file listed twice, or a label drawn with no reason above it; the name cut | Lease <tag>.pdf is a 150-page scan read within 5 s of the confirm; no file has failed, so the book's 'Uploading · N files' label must not show | no: the row now reads the file with its spinner and no label, as legal-repository-import.r.the-failed-files-summary-words says (pr1.07, pr1.09, pr1.11, pr1.12 fixed) | pass |
| proof.repository-upload-1200-files-past-2-gib-in-one-choice | (a) a cap at 1,000 files or at 2 GiB; (b) the batch split in two; (c) a right build whose files pass while she scrolls; (d) a count of the whole batch shown as N; (e) a file listed twice | 1,200 files of 1,800,000 bytes, 2,160,000,000 bytes in all, cross both 1,000 and 2 GiB; read A just before N is read and read B the moment the scroll ends bracket the files still being checked; files only leave the list during the scroll, so the scrolled count lies between 1,200 less B's done and 1,200 less A's done | no: a cap stops short of 1,200 imports and 1,200 documents; a split shows as two batch values; a count of 1,200 for N falls outside the range once read A finds a done file; a right build lands inside the range. pr2.04 fixed | pass |
| proof.repository-upload-a-64-character-file-name-is-kept-whole | the old 'Files in process' heading drawn; the file listed twice, or a label drawn with no reason above it; the name cut | both MSAs are 150-page scans, read within 5 s and again after the bytes are sent; no file has failed, so the book's 'Uploading · N files' label must not show | no: the row now reads the file with its spinner and no label, as legal-repository-import.r.the-failed-files-summary-words says (pr1.07, pr1.09, pr1.11, pr1.12 fixed) | pass |
| proof.repository-add-one-document-per-passed-import | two documents for one import; the import keeps the file | one file, read at a 72% type confidence | no | pass |
| proof.repository-add-clavia-import-skips-the-signature-check | (a) a build that runs Checking signatures for under 2 s on a Clavia file; (b) a right build whose Checking for duplicates or Matching step lasts under 2 s; (c) a second Birch NDA document on the shared tenant | Ana is now said to be the request's assignee before every signer completed, so she owns the document and sees it (pr2.06 fixed); but the steps are read by a run-time copy of the one current step every 2 s, and Birch NDA's length is not given, so nothing makes any step last longer than one reading gap | yes: (a) passes, since a short Checking signatures between two readings is never seen; and (b) a right build fails 'each appear at least once' when a quick step falls between readings (pr3.01); the plain name 'Birch NDA' is shared with other rows (pr3.02) | fix |
| proof.repository-add-a-retry-is-checked-in-full | the retry skips the signature check | the 0-byte file is made readable before the retry | no | pass |
| proof.repository-add-no-one-overrides-a-refusal | a Legal Admin may add a refused file anyway | the uploader is a Legal Admin, the role most likely to get an override | no | pass |
| proof.repository-add-not-signed-by-all-is-not-added | a hand-signed scan is refused for lacking a certificate | one file with an empty block, one hand-signed scan with no e-signature certificate | no | pass |
| proof.repository-add-unreadable-is-not-added | a password-protected file is added | a 0-byte file and a locked PDF | no | pass |
| proof.repository-upload-one-file-runs-the-six-steps-in-order | a step skipped; 'Step 1 of 6' shown | a 150-page scan, read every 500 ms | no | pass |
| proof.repository-upload-an-added-file-under-another-filter-stays-out | the added Active file shows in the Expired view | Expired is ticked before the upload | no | pass |
| proof.repository-retry-a-file-that-fails-again | a file that failed again can be retried again | two 0-byte files retried from their rows | no | pass |
| proof.repository-retry-only-the-uploader-sees-the-card | another Legal user sees the card or retries by a call | actor.legal-admin reads his list and sends his own retry call | no for the card; it reads no notice for the other person (see pr1.06's brother note) | pass |
| proof.repository-retry-from-the-keyboard-and-where-focus-goes | Escape closes the window; focus lands on the body | keys only, two retryable files | no | pass |
| proof.repository-upload-the-card-shows-on-the-list-only | the card shows on Intake; processing pauses away | 6 scans; she leaves at the first step name | no | pass |
| proof.repository-add-every-incoming-file-is-checked | an unsigned draft is added | a draft with both blocks empty, uploaded alone | no | pass |
| proof.repository-drive-pick-a-folder-of-three | the picker asks for the person's own sign-in; a non-accepted file imported | the person has never signed in to SharePoint; the folder holds an xlsx and a sub-folder | no | pass |
| proof.repository-drive-google-drive-pick-keeps-a-long-file-name | the old 'Files in process' heading drawn; the file listed twice, or a label drawn with no reason above it; the name cut | the file is a 150-page scan, so it is still being checked when Show progress is pressed; no file has failed, so the book's 'Uploading · N files' label must not show | no: the row now reads the file with its spinner and no label, as legal-repository-import.r.the-failed-files-summary-words says (pr1.07, pr1.09, pr1.11, pr1.12 fixed) | pass |
| proof.repository-drive-cancelling-a-picker-adds-nothing | cancel still makes imports | files ticked in each picker before its cancel | no | pass |
| proof.repository-drive-a-file-removed-before-the-copy | the whole pick fails when one file is gone | the tester deletes one file between pick and confirm | no | pass |
| proof.repository-add-a-duplicate-is-added-under-a-number | an identical file is refused or linked | First, Same (byte for byte) and Other (another counterparty), one at a time | no | pass |
| proof.repository-add-a-number-is-given-once-and-the-gap-is-filled | a counterparty change renames (2); the new copy takes (3) | (1) deleted and (2)'s counterparty changed before the fourth upload | no | pass |
| proof.repository-add-two-duplicates-in-one-batch-the-first-to-finish | the number follows the choice order | the DOCX finishes first though chosen second | no | pass |
| proof.repository-add-the-fields-it-reads-and-what-it-drops | the confidence is stored; a low match keeps its guess | a side letter reads below 50% | no | pass |
| proof.repository-add-counterparty-names-are-kept-as-read | ACME Corp. is merged into Acme Corp | both spellings seeded | no | pass |
| proof.repository-add-the-owner-and-who-sees-a-new-document | the owner is not the uploader; a Viewer can edit by a call | J1 shared, J2 not, then Everyone | no | pass |
| proof.repository-clavia-viewers-are-copied-once | Viewers follow the request's later changes | the deal team and assignee change after landing | no | pass |
| proof.repository-status-is-worked-out-and-ends-the-day-after | Expired on the End date itself | documents ending T and T-1 | no | pass |
| proof.repository-a-passing-day-writes-nothing | a read writes Last updated | the document expired by date T-255 days ago | no | pass |
| proof.repository-the-seven-years-and-the-erase | the erase ignores the 24 hours | eraseNotBefore set by hand to one minute ago, said so | no | pass |
| proof.repository-files-keep-their-format | a DOC turned into a PDF | DOCX, DOC and PDF with kept SHA-256 | no | pass |
| proof.repository-only-legal-roles-and-where-it-sits | a Non-legal person reads the list by a call | a Non-legal Junior sends both calls | no | pass |
| proof.repository-a-document-has-its-own-address | the address opens the list | J2 has no access; the document is deleted after | no | pass |
| proof.repository-a-field-dropdown-saves-at-once | the same value saves; a Save button | Mutual NDA picked again, then DPA | no | pass |
| proof.repository-details-shows-nine-fields-in-order | a Renewal line; names on one line | two counterparty names and Terminated set | no | pass |
| proof.repository-a-blank-counterparty-is-not-a-name | a blank name saved | the box emptied and Enter pressed | no | pass |
| proof.repository-two-people-change-one-document | last write wins | the admin's save is answered before the stale page saves | no | pass |
| proof.repository-the-group-button-and-collapse-all-look | the browser's title tooltip used | grouped by Counterparty, pointer rested on Collapse all | no | pass |
| proof.repository-the-list-and-details-from-the-keyboard | the first Escape leaves the page | the Type dropdown open when Escape is pressed | no | pass |
| proof.repository-menus-calendars-and-dialogs-use-standard-keys | Escape saves | keys only | no | pass |
| proof.repository-retry-the-last-failed-file-leaves-none | the subtitle reads '0 of 2 could not be added.' | the only failed file retried | no | pass |
| proof.repository-details-viewer-shows-signed-file-as-is | the viewer re-renders the file | agreed row; quick pass only | no | pass |
| proof.repository-sharepoint-picks-through-the-organization-connection | the picker uses the person's own account | neither person has a connection of their own; then the settings row points nowhere | no | pass |
| proof.repository-status-set-by-hand-is-stored-and-wins | a hand pick is shown but not stored | seven picks in a row, each read back | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.repository-add-clavia-import-skips-the-signature-check | wrong-build-passes | the steps are read as a run-time copy of the one current step every 2 s, and the setup gives Birch NDA no length, so nothing makes a step outlast one gap. A build that runs Checking signatures on a Clavia file for under 2 s passes 'never Checking signatures'; and a right build whose Checking for duplicates or Matching type and counterparty takes under 2 s fails 'each appear at least once'. legal-repository-import.check.r.the-six-steps-in-order writes each step on the import as it starts, so every write is there to be read | read every write of the import's current step, not samples of it: the object's field history for the import, or a record-change listener on the test tenant that logs each step value with its time; expected: the logged steps are exactly the five, in order, with no Checking signatures. If the tenant keeps no such log, mark the 'never Checking signatures' part not runnable, not passed. As a second guard, make Birch NDA a long image-only scan (sent to the signers as a PDF under DocuSign's size limit) and read every 500 ms, as proof.repository-upload-one-file-runs-the-six-steps-in-order does | yes |
| pr3.02 | proof.repository-add-clavia-import-skips-the-signature-check | weak-expected | the document is the plain 'Birch NDA', a name other rows of proofs.md also use, with no <tag>; on a shared test tenant a leftover or parallel Birch NDA of the same counterparty and type makes this one 'Birch NDA (1)' (legal-repository-document.add.r.a-duplicate-is-added-with-a-number), or lets another Clavia Birch NDA satisfy the list read; the setup also gives no recipe for the request, the envelope or test signers whose inboxes the tester owns | name the request document Birch NDA <tag> and count only this run's records, and give the setup the same recipe as proof.repository-clavia-an-envelope-of-two-lands-once: actor.requester files <rq>, actor.legal-admin assigns it to Ana, Ana uploads and sends it to a test signer the tester owns | no |

## Open findings

| finding | what | why left open |
|---|---|---|
| pr3.01 | signature-check row sampled the step every 2 s (F-2026-11-19-289360) | fixed in the row after round 3; a fresh extra-round check confirmed it; handed to the person by the 3-round cap, and the person chose to agree |
