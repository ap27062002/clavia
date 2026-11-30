# Fresh review of the three R39 splits (2026-11-30)

Reviewer: a fresh agent that did not write the splits. Base: ddb810c24 (origin/main when the branch was cut).
Commits reviewed: 98fbf7a44 (add-first-columns), 9d4697b80 (row.add), 849eb56ec (start-from-a-search).
Method: own scripts over `check.parse` of the base book and this branch. Every rule, example, case, ripple,
part-way, screen-text and question row whose file was the old page was looked up under its `old_ids` mapping
on the new pages and compared field by field (and, for rules, the whole section text) after mapping ids.

## What passed

- No row lost: all 51 (add-first-columns), 67 (row.add) and 51 (start-from-a-search) rows sit on exactly one
  new page with the same words, status, sources, level and questions. No old id is in two pages' `old_ids`.
- No rule, example, screen-text row or question was copied to a second page. Only case, ripple and part-way
  rows were added (below).
- Old pages: front matter differs from the base only in `status: removed`; start, writes and history kept.
- `prd/journeys.md`: only action and row ids changed; no step words added or reworded.
- Every new action has `feature`, `who_may` and a start; main rules 6, 10, 4, 2, 7, 10, 5 (cap 10).
- Each change note names every moved row.

## Fixed by the reviewer (mechanical)

- `prd/conventions/review-table-chat.md`, rule conv.review-table-chat.r.the-chat-says-the-limits-and-never-hangs,
  still named the removed action ("over 10,000 documents found, the words of legal-review-table.start-from-a-search").
  The words for over 10,000 found now live on legal-review-table.search-for-documents
  (r.over-10000-found-no-card, t.too-many-found), so the id now names that page. No other word changed.
  The writer's note for this split said this page had been repointed; one of its two mentions was missed.

## For a person to judge

1. **The trigger graph has gaps after the row.add split.** legal-review-row.add-as-rows (rows made, columns read,
   Not yet verified) is not `started_by` add-from-the-computer or add-from-the-repository, so the picker actions
   reach it only through rule words. The writer flagged this (split-row-add note, point 3). The same holds for
   add-first-columns-from-the-card (no `started_by`) and start-from-found-documents (not started by
   search-for-documents). All three need journey steps to fix (J4), which is new content.
2. **Rule words now narrower than before.** In legal-review-table.start-from-sent-documents, "make a row of each
   document (legal-review-row.add-from-the-computer)" and the k.outside row used to name legal-review-row.add.
   Documents sent in chat may come from the Repository, SharePoint or Google Drive (the same page's ask-box rule), and the
   "documents become rows" rule is on add-as-rows. Should these name add-as-rows? Likewise
   legal-review-row.add-from-chat's "add the documents as rows at the end of the table
   (legal-review-row.add-from-the-repository)": the rows-at-the-end rule is on add-as-rows.
3. **Verb `domain` on pages that still write.** add-first-columns-from-the-request was `create` and still writes
   every column field, yet is now `domain` (to pass K12, as it has no screen control). add-from-the-computer and
   add-from-the-repository are `domain` with a few writes_fields. This avoids the create checks (K109 and the
   verb row) for actions that do write data. Is that acceptable, or should K12 allow it another way?
4. **add-first-columns-from-the-request has no empty-input case row.** K77 went from 64 to 65 warnings because
   of it (under the known-faults cap of 80). The old empty-input row went to the card page. A row like
   "n/a: a request that names nothing to find goes to the card (…from-the-card.r.request-doesnt-say-exactly-find-clavia)"
   would close it, but it is a new row, so it is left to the writer.
5. **Added rows that say a little more than the old page.**
   - add-first-columns-from-the-card.k.time names r.the-card-asks-again-until-skip-or-3. The old time row named
     the Thoughts and Undo rule. Is "asks again" really the time case?
   - add-from-the-computer.k.deleted-link names legal-review-table.r.losing-access-closes-the-table-with-its-message;
     the old row named the Repository's gone-document rule. The writer took it from the old prose (a table archived
     or deleted while adding refuses the add). This is an existing rule, not new behaviour, but check that it fits.
   - add-from-the-computer.k.changed-while-open and add-from-the-repository.k.changed-while-open name
     legal-review-table.r.changes-by-others-show-live. They are new (the old create page was not asked), and the
     rule is existing.
   - search-for-documents~legal-review-row.s.assigned says "a search makes no table, so it has no assigned rows",
     but its source still quotes "Use these documents: the table is made (B2.7)". It is true, but the quote does
     not back it.
6. **Rules on the side of their trigger** (the writers flagged these as moves a reviewer may make):
   request-doesnt-say-exactly-find-clavia is on the card page but is run by a table start;
   a-legal-person-is-asked-with-the-card and named-sharepoint-google-drive-folder-order are on
   start-from-found-documents, though the card and the folder open are shown by the search reply. Moving either
   one to the search page puts it at 11 main rules, over the cap. search-for-documents and
   add-first-columns-from-the-card are both at 10, the cap.
7. **Generated "started by … runs" tables still list the removed pages** (for example legal-review-row/00-about.md
   lists legal-review-row.add run by four actions), because a removed page keeps its `started_by`. This is
   build.py output, not a book fault. It may be worth a skill fix so removed actions are left out.

## Check totals

`build.py prd` was clean (no diff) before and after the fix. `check.py prd`: 0 blocking. Compared with the base
(ddb810c24, run with backend/ present): K77 64 -> 65 (point 4), R03 14 -> 16 (the card page's copied ripple rows
match the request page's word for word), R13 68 -> 70 (the request and search pages have no started_from, by
design), R39 30 -> 27. R34 "check-crashed" already happens on the base.
