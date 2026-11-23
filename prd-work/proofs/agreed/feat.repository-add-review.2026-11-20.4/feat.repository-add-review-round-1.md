---
id: proof-review.repository-add.round-1
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-2026-11-20-lb926-add-r1
round: 1
status: done
---

# Proof review: feat.repository-add, round 1

Scope: the rows `feature_proofs.py list/check prd --feature feat.repository-add --slice
prd-work/slices/slice.legal-repository-document-certificate` reaches, which are the rows `agree --slice` agrees: 8 rules,
all with a row, 14 rows (13 agreed, 1 draft). `check --slice`: P20 to P30 all 0. Full pass on the one draft row,
proof.repository-details-a-clavia-document-shows-its-request-as-a-link, against the rule sentences on this branch
(the book's, which the slice's chg.md section 3 carries word for word for legal-repository-document.r.the-read-says-what-the-request-is
and legal-repository-document.r.every-call-is-checked-at-the-server). The 13 agreed rows were checked for a current
hash only and keep the lines of the review that agreed them. The other 96 rows of the feature are outside this slice;
they are listed at the end, not in section 2, because 10 of them are stale on the whole-feature check and 6 are drafts
nobody has reviewed, so a whole-feature `agree` with this file must refuse.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 14 |
| proofs with a wrong build tried | 14 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 1 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-a-clavia-document-shows-its-request-as-a-link | (a) the document's read carries the request number and access but not the certificate fact, and the page makes a second call (a files or certificate lookup) before it draws Download, or when Download is pressed; (b) the read hard-codes "may open the request" true for everyone; (c) Request drawn only for the owner; (d) Request drawn on every document, or from a non-empty request field on any Source; (e) the link opens in the same tab, or the page reloads; (f) the page asks the request's page or Intake's gate a second time for the number or the access; (g) the line shows the request's title or id in place of N | Kestrel DPA <tag> lands through a real Intake request (requester files, Legal Admin assigns to actor.lawyer, she sends for signature, two test signers sign), so it holds a request and a certificate the way users make them; N is read at run time from Intake; actor.lawyer, the assignee and owner, may open N under both legal-request.r.who-may-read-a-request and legal-request.r.roles-widen-who-may-read; actor.legal-admin may open it under both (an Admin sees every request) and is not the owner; Plain <tag>, a Device upload, is the other-source case; the call log runs from the row press until the Request field and Download are drawn. Walked: the-read-says-what-the-request-is gives N, exists, may open, has a certificate for her; a-clavia-document-shows-its-request gives the line above Source as a link opening Intake in a new tab, for both readers | (a) yes: the run part names only calls "that read the request or ask whether she may open it", the row never presses Download, and no part reads the Download menu, so a second certificate call passes (pr1.01); (b) yes, but no decided reader may not open the request (pr1.02); (c) no: the Legal Admin is not the owner; (d) no: Plain shows no Request line; (e) no: two tabs read, first unchanged; (f) no: the run part; (g) no: Request reads N | fix |
| proof.repository-clavia-a-document-shows-its-request-as-a-link | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-19.2.lb926): its line there tried a path pointing a document at Intake's own certificate, one envelope's two documents sharing one certificate file, a late path re-copying certificates, a non-Clavia document taking a request or certificate | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): F is held from Connect so the fetch alone lands its two documents, G's fetch is paused so the event alone lands its two; each path's pair is compared with each other and with <rq>'s Intake certificate; Raj (Legal Junior) is a Viewer by Share alone and is not on the request, and the row does not press his link (no-access rule is unknown); Plain <tag> is the other-source case; agreed hash 58c9e9d0b5453119 | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-19.2.lb926, no change to the row or its rules since | pass |
| proof.repository-clavia-an-envelope-of-two-lands-once | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-19.2.lb926): its line there tried one path sharing a certificate between the envelope's two documents, no lock so both paths write, a late path swapping a certificate, a presigned copy link | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): envelope E holds two documents; both paths are held after their read of 0 imports and before their write, and the run logs must show both reads and holds before either write; agreed hash 7eda0c336c445013 | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-19.2.lb926, no change to the row or its rules since | pass |
| proof.repository-clavia-an-older-document-shows-a-dash-for-request | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-19.2.lb926): its line there tried a Request line drawn as a link or 'RQ-' for an old document, a read that says it has a certificate, a Download menu on it | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): old data written straight to the store: Kestrel MSA <tag>, Source clavia, created 14 Nov 2026, no request and no certificate; she clicks the value and presses Download once; agreed hash 7c1469634fbc7b26 | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-19.2.lb926, no change to the row or its rules since | pass |
| proof.repository-add-one-document-per-passed-import | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried Created on set at import start, the import keeping the file after Added, no document id handed back, a Restricted document shown to every Legal user | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Ana (Legal Senior) uploads one signed file with fixed extracted values (custom fields in a set order, confidence 72%); Raj (Legal Junior, not owner, not Viewer) and Lena (Legal Admin) read the list | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-only-legal-roles-and-where-it-sits | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried a gate on the Admin level, on the old Legal team or app role, a fallback id when legalAccess is empty or absent, a server that hides the rail but answers direct calls | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Nadia (Non-Legal Admin with the old markers), Dev (old markers only), Shay (share role Admin) send a list read, a read by id, an End date write and an Upload Files call; legalAccess saved empty, then removed, and Lena and Dev call again; the slice's chg.md now carries the book's current sentence of legal-repository-document.r.every-call-is-checked-at-the-server, so the slice hash matches the agreed one | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-drive-pick-a-folder-of-three | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried the copy call trusting starter and owner from the browser, a count including other files or the sub-folder, a live SharePoint link instead of a copy | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Kestrel <tag> holds 2 accepted files, an xlsx and a sub-folder; the SharePoint copy is replaced after the add and SHA-256 compared; the copy call for a 150-page scan is sent as actor.lawyer naming Lena | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-drive-google-drive-pick-keeps-a-long-file-name | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried the connection copy cutting the name at 64, 100, 128 or 200 characters | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): a 64-character then a 226-character name through Google's picker, read in Upload details, the import's fileName and the list | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-upload-two-people-upload-the-same-file | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried startedBy or owner taken from the page, one import for two uploads, a shared batch, an early row | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Ana and Ben press Open within one second on the same 150-page scan, read while both are in process; a direct call as Ben names Ana as starter and owner | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-upload-a-64-character-file-name-is-kept-whole | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried a cut at 64, 100, 128 or 200, .pdf dropped, the name lost on reload | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): a 64-character name typed into the chooser and a 226-character name clicked, each read before and after a reload, in fileName and in the stored Name | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-add-a-passed-file-is-added-at-once-while-the-rest-is-checked | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried adding only at batch end, showing a passed file at once, showing the two documents at different readings | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Alpen (1 page) ends within a minute while Slow A (150-page scan) runs for minutes; the list and both imports read every 5 s with no reload | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-retry-one-file-from-its-row-in-the-window | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried a retry that skips Checking signatures, reuses the first 0-byte bytes, or holds the file back until the first batch ends | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Kestrel DPA and Owl NDA are 0 bytes at first; before the retry Kestrel becomes a readable signed scan and Owl a copy signed by one party only, so only a re-run signature check stops Owl; lists read every 10 s | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-retry-every-file-left-from-the-footer | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried the footer Retry skipping Checking signatures, carrying Draft NDA in, joining the first batch, showing Scan A early | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): Scan A replaced by a both-signed copy, Scan C by a one-party copy, Scan B left at 0 bytes; card, list and imports read every 2 s | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | passed, unchanged since agreed (see agreed review prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3): its line there tried the retry's new import cutting the name at 64, 100, 128 or 200 | unchanged since agreed; hash current (`check --slice` P24 is 0 for it): a 64-character and a 226-character 0-byte file, replaced by readable copies and retried from their rows; fileName and the list read whole | no: as in prd-work/proofs/agreed/feat.repository-add-review.2026-11-20.3, no change to the row or its rules since | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | wrong-build-passes | legal-repository-document.r.the-read-says-what-the-request-is now also says the read returns whether the document has a certificate "so the page draws the Request field and the Download button without asking again". The api part checks the read holds "the document has a certificate", but the run part forbids only a second call "that reads the request or asks whether she may open it", the row never presses Download and no part reads the Download menu. A build whose read carries the fact but whose page makes a second call to the document's files or certificate before drawing Download (or on its press) passes. No other row catches it: proof.repository-clavia-a-document-shows-its-request-as-a-link's run window ends when the Request field shows and names only <rq>; proof.repository-clavia-an-older-document-shows-a-dash-for-request has no run part; proof.repository-details-download-offers-the-certificate and -without-a-certificate-is-direct log no calls | in action, after "she reads Document Fields" and before pressing the Request link, add: "she presses Download (screen.repository-details.download), reads its menu and presses Escape", and make the log run "from the press of the row until the Download menu shows"; in expected, replace the run part with: "run: the call log from the press of the row until the Download menu shows holds that one read of the document and no other call that reads the request, asks whether she may open it, or asks whether the document has a certificate or which files it holds"; add the part: "screen: Download opens a menu holding Download document and Download certificate, and saves no file"; add to fail if: "the page makes a second call to learn whether the document has a certificate, before drawing Download or when Download is pressed, or Download saves a file at once with no menu". (Or: delete this draft row, which the agreed proof.repository-clavia-a-document-shows-its-request-as-a-link already covers for both rules, and make the same change in that row instead; that re-opens its agree) | yes |
| pr1.02 | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | weak-expected | "whether that person may open it" is only ever seen true (actor.lawyer, the assignee; actor.legal-admin, an Admin), so a read that hard-codes "may open" true passes this row and every other row of the rule. No decided reader can open a Clavia document but not its request: whether a Legal Junior (or a Senior not on the request) may read every request is q.legal-repository-document-may-a-junior-read-every-request, open, because legal-request.r.who-may-read-a-request and legal-request.r.roles-widen-who-may-read disagree; and legal-repository-document.r.no-access-to-the-request-shows-a-message is unknown. The row rightly asserts no outcome for that rule. Same gap in proof.repository-clavia-a-document-shows-its-request-as-a-link, whose Raj is not pressed and whose access fact is not checked for him | no change now; when the question is answered "a Junior reads only their own", add to this row a Legal Junior Viewer by Share who is not on the request, with "api: his read holds N and says he may not open the request" (and the no-access message part then belongs to that rule's row) | no |
| pr1.03 | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | weak-expected | "whether the request still exists" is only seen true, so a read that hard-codes it passes; but a deleted request takes its Repository documents with it (legal-request.delete.r.also-deletes-the-repository-copy), so no reader can open a Clavia document whose request is gone and the false case has no screen to reach | none; if the book ever keeps a document past its request's delete, add that case here | no |
| pr1.04 | proof.repository-clavia-a-document-shows-its-request-as-a-link | wrong-build-passes | brother of pr1.01: its run part ends "until the Request field shows" and names only calls about <rq>, so a second certificate call passes it too; proof.repository-clavia-an-older-document-shows-a-dash-for-request (the no-certificate branch) has no run part at all | none needed once pr1.01 is fixed in the draft row, which catches the build at rule level; optional: widen this row's run window to the Download menu with the same words as pr1.01 | no |
| pr1.05 | proof.repository-details-a-clavia-document-shows-its-request-as-a-link | weak-expected | the row is a subset of the agreed proof.repository-clavia-a-document-shows-its-request-as-a-link (same two rules, same Intake path, same readers but without the Viewer Raj and without the stored and certificate parts), so P20 holds without it; its only new reach after pr1.01 is the call log through the Download menu. Wording: actor.legal-admin is "he/his" with no name given | optional: keep it for pr1.01's call log, or fold pr1.01 into the agreed row and delete this one; name the Legal Admin or drop the pronoun | no |

## Rows of the feature outside this slice
Not reviewed in this round, and not in section 2: `agree --slice prd-work/slices/slice.legal-repository-document-certificate`
does not reach them, and a whole-feature `agree` must not take them on this file.

| proof | status | note |
|---|---|---|
| proof.repository-a-blank-counterparty-is-not-a-name | agreed | agreed, hash current; not re-read here |
| proof.repository-a-confirmed-status-warning-saves-like-the-field | agreed | agreed, hash current; not re-read here |
| proof.repository-a-document-has-its-own-address | agreed | agreed, hash current; not re-read here |
| proof.repository-a-field-dropdown-saves-at-once | agreed | agreed, hash current; not re-read here |
| proof.repository-a-passing-day-writes-nothing | agreed | agreed, hash current; not re-read here |
| proof.repository-add-a-duplicate-is-added-under-a-number | agreed | agreed, hash current; not re-read here |
| proof.repository-add-a-number-is-given-once-and-the-gap-is-filled | agreed | agreed, hash current; not re-read here |
| proof.repository-add-a-retry-is-checked-in-full | agreed | agreed, hash current; not re-read here |
| proof.repository-add-clavia-import-skips-the-signature-check | agreed | agreed, hash current; not re-read here |
| proof.repository-add-counterparty-names-are-kept-as-read | agreed | agreed, hash current; not re-read here |
| proof.repository-add-every-incoming-file-is-checked | agreed | agreed, hash current; not re-read here |
| proof.repository-add-no-one-overrides-a-refusal | agreed | agreed, hash current; not re-read here |
| proof.repository-add-not-signed-by-all-is-not-added | agreed | agreed, hash current; not re-read here |
| proof.repository-add-the-fields-it-reads-and-what-it-drops | agreed | agreed, hash current; not re-read here |
| proof.repository-add-the-owner-and-who-sees-a-new-document | agreed | agreed, hash current; not re-read here |
| proof.repository-add-two-duplicates-in-one-batch-the-first-to-finish | agreed | agreed, hash current; not re-read here |
| proof.repository-add-unreadable-is-not-added | agreed | agreed, hash current; not re-read here |
| proof.repository-all-n-clears-only-the-filters | agreed | agreed, hash current; not re-read here |
| proof.repository-an-end-date-change-reworks-the-seven-years | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-chip-menus-open-and-close | agreed | agreed, hash current; not re-read here |
| proof.repository-chips-offer-only-values-in-use | agreed | agreed, hash current; not re-read here |
| proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | agreed | agreed, hash current; not re-read here |
| proof.repository-clavia-no-legal-assignee-lands-with-no-owner | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-clavia-viewers-are-copied-once | agreed | agreed, hash current; not re-read here |
| proof.repository-custom-range-picked-backwards-includes-both-ends | agreed | agreed, hash current; not re-read here |
| proof.repository-custom-range-starts-over-goes-back-and-replaces | agreed | agreed, hash current; not re-read here |
| proof.repository-details-an-older-clavia-document-shows-a-dash-for-request | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-details-no-access-to-the-request-shows-a-message | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-details-shows-nine-fields-in-order | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-details-viewer-shows-signed-file-as-is | agreed | agreed, hash current; not re-read here |
| proof.repository-drive-a-file-removed-before-the-copy | agreed | agreed, hash current; not re-read here |
| proof.repository-drive-cancelling-a-picker-adds-nothing | agreed | agreed, hash current; not re-read here |
| proof.repository-end-date-windows-from-today | agreed | agreed, hash current; not re-read here |
| proof.repository-every-heading-sorts-blanks-last | agreed | agreed, hash current; not re-read here |
| proof.repository-files-keep-their-format | agreed | agreed, hash current; not re-read here |
| proof.repository-group-header-says-name-and-count | agreed | agreed, hash current; not re-read here |
| proof.repository-grouped-by-counterparty-hides-empty-groups | agreed | agreed, hash current; not re-read here |
| proof.repository-grouped-by-type | agreed | agreed, hash current; not re-read here |
| proof.repository-long-text-is-cut-and-shows-on-hover | agreed | agreed, hash current; not re-read here |
| proof.repository-menus-calendars-and-dialogs-use-standard-keys | agreed | agreed, hash current; not re-read here |
| proof.repository-no-owner-without-a-legal-assignee | agreed | agreed, hash current; not re-read here |
| proof.repository-nothing-matches-says-why | agreed | agreed, hash current; not re-read here |
| proof.repository-retry-a-file-that-fails-again | agreed | agreed, hash current; not re-read here |
| proof.repository-retry-from-the-keyboard-and-where-focus-goes | agreed | agreed, hash current; not re-read here |
| proof.repository-retry-only-the-uploader-sees-the-card | agreed | agreed, hash current; not re-read here |
| proof.repository-retry-the-last-failed-file-leaves-none | agreed | agreed, hash current; not re-read here |
| proof.repository-search-name-counterparty-and-type | agreed | agreed, hash current; not re-read here |
| proof.repository-sharepoint-picks-through-the-organization-connection | agreed | agreed, hash current; not re-read here |
| proof.repository-status-and-source-show-their-icons | agreed | agreed, hash current; not re-read here |
| proof.repository-status-is-worked-out-and-ends-the-day-after | agreed | agreed, hash current; not re-read here |
| proof.repository-status-set-by-hand-is-stored-and-wins | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-status-warning-confirm-saves-the-end-date-at-once | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-the-group-button-and-collapse-all-look | agreed | agreed, hash current; not re-read here |
| proof.repository-the-list-and-details-from-the-keyboard | agreed | agreed, hash current; not re-read here |
| proof.repository-the-seven-years-and-the-erase | agreed | agreed, hash current; not re-read here |
| proof.repository-ticks-or-within-a-chip-and-across-chips | agreed | agreed, hash current; not re-read here |
| proof.repository-today-is-the-browsers-own-date | agreed | agreed, hash current; not re-read here |
| proof.repository-two-people-change-one-document | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-1200-files-past-2-gib-in-one-choice | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-a-batch-that-ends-outside-the-shell-raises-no-notice | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-a-choice-sent-in-parts-raises-one-notice-at-its-real-end | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-file-in-process-shows-in-no-row | draft | draft, never reviewed here; not agreed by this review |
| proof.repository-upload-a-hidden-card-comes-back-after-a-minute-of-failed-reads | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-hidden-card-stays-hidden-after-a-reload | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-new-upload-replaces-a-waiting-finished-card | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-a-refusal-naming-her-running-upload-switches-the-card-to-it | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-refused-first-part-brings-the-hidden-card-back | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-refused-part-brings-the-hidden-card-back-with-its-words | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-retry-run-after-a-hidden-batch-has-its-own-x-and-notice | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-a-sharepoint-card-keeps-its-title-after-a-reload | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-a-sharepoint-folder-brings-only-its-pdf | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-an-added-file-under-another-filter-stays-out | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-an-end-read-after-a-reload-raises-no-notice | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-cancel-takes-back-what-was-added | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-card-a-row-retry-re-reads-the-count | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-card-every-file-deleted-shows-no-card | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-card-shows-at-once-in-the-corner | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-card-undo-before-the-erase-keeps-the-file | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-details-a-new-reason-does-not-move-focus | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-details-counts-files-not-names | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-details-shows-five-files-then-view-all | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-details-while-the-batch-runs | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-hiding-the-card-then-the-notice-on-the-list | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-leaving-while-files-are-sent | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-long-names-and-many-failed-files | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-no-notice-while-the-card-is-open | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-notice-on-intake-and-its-close | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-one-file-runs-the-six-steps-in-order | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-the-card-hides-with-its-x-and-the-notice-shows-on-the-list | agreed | agreed, but stale on the whole-feature check (P24); not reviewed here; needs its own review |
| proof.repository-upload-the-card-shows-on-the-list-only | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-the-file-chooser-offers-only-pdf-doc-and-docx | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-the-finished-card-and-upload-details | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-the-notice-closed-with-its-x-keeps-the-card-for-the-list | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-the-notice-on-another-page-and-its-status-link | agreed | agreed, hash current; not re-read here |
| proof.repository-upload-the-notice-shows-on-intake-after-a-reload-there | agreed | agreed, hash current; not re-read here |
