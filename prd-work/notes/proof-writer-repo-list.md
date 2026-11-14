# proof-writer-repo-list: notes (write-proofs, feat.repository-add, Repository list slices)

20 draft rows in prd/proofs.md (proof.repository-*), states rows for screen.repository-list and
screen.repository-end-date-calendar. Every row has a result you can see; no rule was left without a row.

## Book gaps found while writing (for write-prd, through the main session)

1. legal-repository-document.r.the-list-loads-as-the-intake-list-does: Intake's failed first batch reads
   "Intake could not be loaded"; the Repository's own words are not in the book. The row
   proof.repository-a-failed-read-and-a-re-sort checks only "an error line, not an empty-list message".
2. legal-repository-document.r.nothing-matches-says-why: which message shows when a search AND ticked
   filters together leave nothing is not said. No row asserts that case.
3. legal-repository-document.r.one-level-of-grouping: where the "No counterparty" group sits among the A to Z
   groups is not said. Rows do not assert its place.
4. legal-repository-document.r.a-chip-offers-only-values-in-use: whether a chip's counts change when other
   chips are ticked (Intake counts "with the filters ticked now") is not said for the Repository; whether the
   Counterparty chip offers a blank (No counterparty) value is not said. Rows read counts with nothing ticked.
5. Hard part "an In process row only, with no other document" (empty state): no rule of these slices says what
   the list shows then. No row.
6. Hard part "30 counterparties show 30 headers": no rule says how grouping meets the 25-row batches. No row.

## Round 1 fixes (prd-work/proofs/feat.repository-add-review.md)

- pr1.01 all-n: also ticks End date Later and applies range T+150 to T+250 before All 6; after, End date chip bare, no window ticked, last row Custom range….
- pr1.02 ticks-or: also ticks Fjord Shipping AS, Device upload, Later (D6 stays alone) before Clear filters; all five menus read unticked.
- pr1.03 chip-menus: each of the five chips opened; each menu under its chip, no text box.
- pr1.04 chips-offer: 56 Batch Docs (62 documents); exact Status/Source/All counts (Active 60, Device upload 61, All 62); Counterparty/Type against a run-time query; run: at most 2 reads of 25 rows, so D1 to D6 never read as rows.
- pr1.05 end-date-windows: same 62-document setup; No end date of its own 57; run: part as pr1.04.
- pr1.06 today: calendar also opened in Pago Pago and must mark P.
- pr1.07/pr1.19 sort: dropped "never back to the unsorted order"; third press = first order again; arrows read as on / turned round, not up or down.
- pr1.08/pr1.09 failed read: Name order from a run-time query (name, then row id) plus run: a sorted read of 25 sent after the press; count failure forced by ticking Expired, with run: a count read sent and failed.
- pr1.10 shared address: Active + batch (26 rows), Ravi scrolls past row 25; Ana scrolls down before Clear filters; top row measured.
- pr1.11/pr1.12 long text: 83 and 60 characters; 26 Batch Docs added so 33 rows, more than fit, measured at 1280x800 and 390x844.
- pr1.13 icons: D8 from Google Drive, D9 from Clavia (signed by a test signer through DocuSign); four source icons.
- pr1.16 All 6 -> All 7; pr1.17 tie-break on row id; pr1.20 calendar error state is n/a with reason.
- Not changed: pr1.14, pr1.15, pr1.18, pr1.21 (non-blocking, not asked).
