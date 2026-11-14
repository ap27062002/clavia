---
id: proof-review.repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-repo-list-r2
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

Scope: the same 20 draft rows of the Repository list as round 1 (prd/proofs.md, proof.repository-*), and the
10 states rows of screen.repository-list and screen.repository-end-date-calendar, for the 9 slices
slice.legal-repository-list-{count,end-date-range,group,table} and
slice.repository-list-{column-sort,empty-clear-filters,filters,list-end,search}. A fresh reviewer: wrote no row
and did not review round 1. Read from the book alone: legal-repository-document section 9 (the 15 rules the rows
prove), its fields table and add.md's answered q.legal-repository-document-name-from-file-or-title,
screens/part-6-vault.md (the list, its controls and the calendar), prd-work/pm/request-2026-11-12-repository.md,
the Intake rules the list copies (legal-request.r.the-intake-list-loads-in-three-reads,
legal-request.r.the-intake-list-counts-what-the-server-counts, feat.intake-list.scope.paging and .search,
screen.intake-list.k.piece-fails), and the questions.md of the 9 slices.

Open PM questions of these slices, checked against every row: q.repository-list-range-taken-off-alone,
q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty,
q.repository-list-in-process-beside-empty-state and q.repository-list-ticked-value-no-document-has. No row asserts
an answer to any of them: no row takes a range off alone, opens an empty Repository, leaves a search and a tick
empty together, shows an In process row beside an empty state, or keeps a tick on a value no document has.
q.repository-list-default-sort-has-no-heading (round 1's pr1.07) is no longer open: slice.repository-list-column-sort's
questions.md reads "None: no one-way doors", its decisions-review.md marks it gone, and the request's own words
"First click ascending, second descending, and back again." give the third press.

Shared setup, walked for every row (T = today in Ana's browser): D1 MSA Alpen Bank AG End T Active Device upload;
D2 DPA Birch Labs T-10 Expired; D3 Mutual NDA Cedar Foods Ltd T+200 Active SharePoint; D4 Other, no counterparty,
no End date, Active; D5 SoW Alpen Bank AG T+90 Terminated; D6 MSA Fjord Shipping AS T+91 Active; D6 newest.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 20 |
| proofs with a wrong build tried | 20 |
| rules and journey steps checked against their row | 15 |
| findings, blocking | 0 |
| findings, not blocking | 7 |

Findings counted are those open now: round 1's 13 blocking findings are all fixed; 4 of its 8 non-blocking
findings are fixed (pr1.16, pr1.17, pr1.19, pr1.20) and 4 stay open (pr1.14, pr1.15, pr1.18, pr1.21); this round
adds 3 non-blocking findings (pr2.01 to pr2.03).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-all-n-clears-only-the-filters | All N counts the rows on show; All N also clears the search, grouping or sort; All N clears the tick chips but leaves the End date window or the custom range, which is held apart from the ticks | All 6 is read while only D3 shows (1 on show, 6 seen); Source SharePoint, End date Later and the range T+150 to T+250 are all on before the press, and D3 (T+200) meets each, so each is read after the press: chip bare, Later unticked, last row back to Custom range…; search NDA, Group: Type and the End date arrow read after | no: a kept window or range fails the End date chip and menu reads; the kept sort is still seen only by its arrow, with D3 alone (pr1.21, not blocking) | pass |
| proof.repository-chips-offer-only-values-in-use | counts made in the browser from the rows read; In process files counted; a value with 0 offered; Other put last | 62 documents and only the first 2 reads of 25 allowed, so a browser count gives Active 50 and Device upload 50 against the server's 60 and 61, and D1 to D6 (the oldest 6, the only Expired, Terminated, SharePoint and named counterparties) are never read as rows; 2 Pending Lease files In process would make Device upload 63 and All 64 | no; the In process hold names no control (pr1.14, not blocking); "and no other" on Counterparty reads the rule literally while D4's blank is not said (pr2.02, not blocking) | pass |
| proof.repository-status-and-source-show-their-icons | no icon for a source no earlier row seeded (Google Drive, Clavia); one icon for every status; a cell icon unlike the menu icon | 8 documents: D8 through the Google Drive picker and D9 signed in Clavia through DocuSign, beside 5 Device upload and D3 SharePoint, so all four sources show with counts 1, 5, 1, 1; D2 Expired, D5 Terminated and Active rows give three statuses; every cell compared with its menu icon | no | pass |
| proof.repository-ticks-or-within-a-chip-and-across-chips | two ticks in one chip AND-ed; a tick waiting for a press; Clear filters that empties the search, or leaves the Counterparty, Source or End date tick | MSA then DPA: AND gives none, OR gives D1, D2, D6; Active removes D2; fjord leaves D6; then Fjord Shipping AS, Device upload and Later are ticked and keep D6, so all five chips hold a tick before Clear filters and each of the five menus is read after it | no | pass |
| proof.repository-chip-menus-open-and-close | a search box or a misplaced menu on any chip; two menus open at once; a close that ticks | the four closes walked on Type; all five chips opened in turn and each read for its place and for no text box | no wrong build passes; but "left edge within 8 px of the chip's left edge" is not in the book, so a right build that centres its menu under the chip fails (pr2.01, not blocking) | pass |
| proof.repository-end-date-windows-from-today | day 90 left out; day 0 counted as passed; no end date counted as Later; a second tick replacing the first; counts made from the rows read | D1 on T (day 0), D5 on T+90, D6 on T+91, D2 on T-10, D4 and 56 Batch Docs blank; 62 documents with at most 2 reads of 25, so a browser count gives 0, 0, 0 and at most 50 against 2, 2, 1, 57; windows and a range ticked together | no | pass |
| proof.repository-today-is-the-browsers-own-date | the windows and the calendar take the server's (UTC) date | P is today in Pago Pago (UTC-11); Kiritimati (UTC+14) is P+1 or P+2; the UTC date equals P from 11:00 UTC on and P+1 before, so at every hour one of the two zones differs from the server's date, and both the windows and the calendar are read in both zones | no; P can still move on between setup and the Pago Pago reading (pr1.15, not blocking) | pass |
| proof.repository-custom-range-picked-backwards-includes-both-ends | the range kept the wrong way round; an end day excluded; Apply on after one pick; reopening starts empty | clicks T+200 then T+91 (second earlier, so a swap is needed); D6 ends on T+91 and D3 on T+200, exactly on both end days; Apply read after 0, 1 and 2 picks; reopen read after close | no | pass |
| proof.repository-custom-range-starts-over-goes-back-and-replaces | a third click extends the range; Back keeps a pick or changes the filter; a new range OR-ed with the old | an applied range T+91 to T+200 (D6, D3) in place; T-15, T-12, T-20 makes the third click; Back read with the old chip and list; the new range T-15 to T holds D2 and D1 only, so adding instead of replacing would also show D3 and D6; calendar read at 1280 and 390 px | no | pass |
| proof.repository-grouped-by-type | groups by count or first row; Other last; grouped column kept; rows in a group ignore the sort; a second grouping nests | MSA holds 2 (D1, D6) so a count order puts MSA first while A to Z gives DPA first; Other sits between Mutual NDA and SoW; MSA read before (D6 above D1) and after the End date press (D1 above D6) | no | pass |
| proof.repository-grouped-by-counterparty-hides-empty-groups | blank counterparty under a blank header; empty groups kept with 0; the filter or search ignored while grouped | D4 has no counterparty; Expired matches only D2, so 4 other groups go empty; agreement matches D1 and D3 by name only (no counterparty or type label holds the word) | no | pass |
| proof.repository-group-header-says-name-and-count | an accessible name with only the number; "1 documents"; a header with no ⋯ | Birch Labs holds 1 and Alpen Bank AG 2, so singular and plural are both read; No counterparty read too | no | pass |
| proof.repository-every-heading-sorts-blanks-last | blanks first when descending; a third press turning sorting off or going back to newest first; a heading that does not sort | the rule walked: End date up D2, D1, D5, D6, D3, D4; down D3, D6, D5, D1, D2, D4; a third press up again, as the request's "and back again" says; Counterparty both ways with D4 last; Name, Type, Status and Source each give an order unlike the default D6 to D1 | no | pass |
| proof.repository-nothing-matches-says-why | one empty message for both causes; the filter message for a search; the empty Clear filters leaving a tick | SharePoint and Terminated: D3, the only SharePoint, is Active, so nothing; zzqx typed with no filter ticked, so it never meets the open q.repository-list-filters-and-search-both-empty | no | pass |
| proof.repository-search-name-counterparty-and-type | search on the name only; case-sensitive; type matched by stored key; search ignoring the chips; Clear filters or All N emptying it | alpen matches D1 and D5 by counterparty only; ALPEN for case; dpa and mutual by type only; one-way nda matches D7 only by the type label (key one_way_nda); Active removes D5; All 7 now matches the 7 documents | no | pass |
| proof.repository-long-text-is-cut-and-shows-on-hover | a cut with no …; no hover text; text spilling into the next cell; a tall row; a toolbar control off the window at 390 px | D7 (newest, so the top row) has an 83-character name and a 60-character counterparty, counted again here; 33 documents, more than fit, the last row's bottom edge measured below the window at 1280 by 800 and 390 by 844 | no | pass |
| proof.repository-details-opens-in-place-and-gives-the-list-back | details opens as a new page without the rail; the first Escape leaves the page; the list comes back reset | grouping, sort down, Source tick and search set before each of the 3 ways in and the 3 ways out; Renewal dropdown open before the first Escape; D1's Renewal read after | no; the sort is still seen only by its arrow, with D1 alone on show (pr1.18, not blocking) | pass |
| proof.repository-list-scrolls-in-batches-of-25 | pages with Previous and Next; a document repeated or skipped at the batch edge on a tied sort; an empty message while the first read is out | 32 documents (one batch and 7 past 25); 30 Active tie across the edge of the first 25 when sorted by Status; the first read held 2 s | no; the query's row-id tie-break names no direction (pr2.03, not blocking) | pass |
| proof.repository-shared-address-opens-the-same-list | the address keeps the scroll position; the address drops the search or the tick; one read per letter; Clear filters leaves the list scrolled | Active and batch leave 26 rows, so Ravi's scroll past row 25 moves the table; Ana opens and is read at the top row; she scrolls down before Clear filters, so a list that stays scrolled fails | no | pass |
| proof.repository-a-failed-read-and-a-re-sort | a failed batch empties the table; Retry repeats rows; a sort that blanks the table; the Name order made in the browser from the rows read; a failed count shows 0 | the second read fails once with 32 documents; after the Name press the first 25 must be Batch Doc 01 to 25 by a run-time query, and a run: part needs a sorted read sent; the Expired tick forces a count read while count reads fail, and a run: part needs it sent and failed | no | pass |

## 3. Findings
Round 1's findings with their status now, then this round's. `blocking` says whether the finding blocks now; a
round 1 finding that blocked and is fixed reads "was yes".

| id | proof | kind | what is wrong | what to change | blocking | status now |
|---|---|---|---|---|---|---|
| pr1.01 | proof.repository-all-n-clears-only-the-filters | wrong-build-passes | only Source was ticked, so an All N that kept an End date window or range passed | done: Later and the range T+150 to T+250 are on before All 6, and the End date chip, its windows and its last row are read after | was yes | fixed: re-read, holds |
| pr1.02 | proof.repository-ticks-or-within-a-chip-and-across-chips | wrong-build-passes | only Type and Status were ticked before Clear filters | done: Fjord Shipping AS, Device upload and Later ticked (D6 stays alone), all five chips and menus read bare after | was yes | fixed: re-read, holds |
| pr1.03 | proof.repository-chip-menus-open-and-close | wrong-build-passes | only Type and Status menus were opened | done: all five chips opened, each read for its place and for no text box | was yes | fixed: re-read, holds (see pr2.01) |
| pr1.04 | proof.repository-chips-offer-only-values-in-use | wrong-build-passes | 6 documents fit in one batch, so browser counts equalled the server's | done: 62 documents, at most 2 reads of 25, exact counts 60, 61, 62 and the fail-if values 50 | was yes | fixed: re-read, holds |
| pr1.05 | proof.repository-end-date-windows-from-today | wrong-build-passes | brother of pr1.04 | done: same 62-document setup, No end date of its own 57, and the same run: part | was yes | fixed: re-read, holds |
| pr1.06 | proof.repository-today-is-the-browsers-own-date | wrong-build-passes | the calendar was read in Kiritimati only | done: the calendar is opened in Pago Pago too and must mark P | was yes | fixed: re-read, holds |
| pr1.07 | proof.repository-every-heading-sorts-blanks-last | wrong-answer | the third-press clause asserted an answer to q.repository-list-default-sort-has-no-heading | done: the question is closed in slice.repository-list-column-sort, and the third press now reads the first order again, as the request's "and back again" says; "never back to the unsorted order" is gone | was yes | fixed: re-read, holds |
| pr1.08 | proof.repository-a-failed-read-and-a-re-sort | weak-expected | the Name order allowed a browser sort of the loaded 25 | done: order from a run-time query of all 32 (name, then row id) and a run: part for a sorted read | was yes | fixed: re-read, holds |
| pr1.09 | proof.repository-a-failed-read-and-a-re-sort | wrong-build-passes | reopening the Status chip need not send a count read | done: the Expired tick forces one, and a run: part needs it sent and failed | was yes | fixed: re-read, holds |
| pr1.10 | proof.repository-shared-address-opens-the-same-list | wrong-build-passes | one row on show, so the scroll checks could not fail | done: Active and batch leave 26 rows, Ravi scrolls past 25, Ana scrolls before Clear filters, top row measured | was yes | fixed: re-read, holds |
| pr1.11 | proof.repository-long-text-is-cut-and-shows-on-hover | wrong-answer | the stated lengths were 84 and 61 | done: 83 and 60, counted again here | was yes | fixed: re-read, holds |
| pr1.12 | proof.repository-long-text-is-cut-and-shows-on-hover | missing-state | 7 rows may all fit | done: 33 documents, the last row's bottom edge measured below the window at both sizes | was yes | fixed: re-read, holds |
| pr1.13 | proof.repository-status-and-source-show-their-icons | wrong-build-passes | no Google Drive or Clavia document was seeded | done: D8 through Google Drive, D9 signed in Clavia; four source icons read in menu and cells | was yes | fixed: re-read, holds |
| pr1.14 | proof.repository-chips-offer-only-values-in-use | not-runnable | "the import check worker is paused" names no control the book or the test tenant gives | name how the two files are held In process, or say the prover's hook | no | open: not changed |
| pr1.15 | proof.repository-today-is-the-browsers-own-date | not-runnable | if Pago Pago passes midnight between setup and its reading, a right build fails | stop the run if the Pago Pago date is no longer P at that reading, or set P just before it | no | open: not changed |
| pr1.16 | proof.repository-search-name-counterparty-and-type | weak-expected | fail-if said All 6 while the action pressed All 7 | done: All 7 | no | fixed: re-read, holds |
| pr1.17 | proof.repository-list-scrolls-in-batches-of-25 | weak-expected | the query named no tie-break | done: createdOn newest first, then the row id (see pr2.03 for its direction) | no | fixed: re-read, holds |
| pr1.18 | proof.repository-details-opens-in-place-and-gives-the-list-back | weak-expected | after each return only D1 shows, so the sort is seen only by its arrow | keep 2 or more rows in one group after each return (Source Device upload and no search: Alpen Bank AG holds D5 above D1 sorted down) | no | open: not changed |
| pr1.19 | proof.repository-every-heading-sorts-blanks-last | weak-expected | "an up arrow" was not in the book | done: the arrow is read as on, then turned round | no | fixed: re-read, holds |
| pr1.20 | proof.repository-custom-range-starts-over-goes-back-and-replaces | missing-state | the calendar's error state named a row with no error | done: n/a with the reason (the calendar reads and saves nothing; a lone pick keeps Apply off) | no | fixed: re-read, holds |
| pr1.21 | proof.repository-all-n-clears-only-the-filters | weak-expected | after the press only D3 shows, so the kept sort is seen only by its arrow | keep 2 or more rows in a group after the press and read their End date order | no | open: not changed |
| pr2.01 | proof.repository-chip-menus-open-and-close | wrong-answer | "its left edge within 8 px of the chip's left edge" is the writer's own: the rule and the request say only that the menu opens "under it", and the screens page and Intake's chips give no alignment, so a right build that centres a wider menu under its chip fails | read only that the menu's top edge is at or below the chip's bottom edge and that the menu overlaps the chip from left to right; or name the book line that says left-aligned | no | open: new |
| pr2.02 | proof.repository-chips-offer-only-values-in-use | wrong-answer | "Counterparty offers ... and no other" fails a build that offers a "No counterparty" value for D4 (and any Batch Doc whose counterparty the import left blank); the rule's "values that at least one added document has" reads as no blank value, but the writer's note 4 records this as not said, so the row settles a gap the book has not | keep "no other" only if write-prd confirms the literal reading; else leave the blank out of the read ("no other named counterparty") and send note 4 to write-prd | no | open: new |
| pr2.03 | proof.repository-list-scrolls-in-batches-of-25 | weak-expected | "ordered by createdOn newest first, then the row id" names no direction for the row id, and feat.intake-list.scope.paging names none either; if 26 Batch Docs from one pick share a Created on, a prover that sorts the row id the other way fails a right build. The same query is in proof.repository-shared-address-opens-the-same-list | say "then the row id in the direction the list's own reads use", or check that order only by Created on and that each document shows once | no | open: new |
