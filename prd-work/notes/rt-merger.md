# rt-merger: origin/main merged into prd/review-tables-two-way (2026-11-30)

Main brought PR #1051 (461e8160c), which split three actions (R39) and moved their rows under new ids with
rename_ids.py. Our branch (03be053a3, dfb4001f9) carried Hitansh Chandra's two-way and group answers into
the old pages. Rule used: main's structure (splits, ids, removed pages) wins; our content (rule text, status,
decision, source, answer, example, new rule) wins.

## How each conflict was settled

| file | how |
|---|---|
| legal-review-column/add-first-columns.md, legal-review-row/add.md, legal-review-table/start-from-a-search.md | main's removed pages taken; each hunk of our diff (39c476109..HEAD) re-applied on the new page that now holds the row, ids mapped old -> new |
| legal-review-view/00-about.md | the conflict sat in a build.py block: main's side, then build.py |
| conventions/review-table-chat.md, decisions/dec.2026-11-30.review-table-roles.md, legal-review-chat/send-from-the-create-page.md, legal-review-chat/sum-up-after-reading.md, legal-review-column/00-about.md, legal-review-row/00-about.md, legal-review-row/add-from-chat.md, legal-review-table/duplicate.md, legal-review-table/start-from-a-template.md, journeys.md | our side, with every old split id renamed; a bare old action id takes the new action main chose in the same place |
| changes/open/chg.2026-11-30.review-tables-feature.md | main's rows; our edits re-applied (added-by rows and ids out, renamed share, comment and folder rules in) |
| 00-contents.md, answers/*, generated/* | main's side, then build.py |

## Where our changes on the split pages now live

- legal-review-column.add-first-columns-from-the-card: r.skip-after-a-pick, r.suggestions-come-documents-request-hints,
  r.hint-request-comes-first-before-renewal (decided), x.grace-skips, and the answers to
  q.legal-review-column-skip-after-a-pick, q.legal-review-column-what-mostly-means,
  q.legal-review-column-which-suggestion-is-recommended.
- legal-review-row.add-from-the-computer: r.a-mixed-pick-adds-the-rest (decided), q.legal-review-row-add-a-mixed-pick answered.
- legal-review-row.add-from-the-repository: r.a-document-gone-before-the-add-is-left-out (decided),
  q.legal-review-row-add-a-document-gone-before-the-add answered.
- legal-review-row.add-as-rows: no added-on / added-by in touches, writes_fields, uses; its l.added-by ripple row is gone.
- legal-review-table.search-for-documents: r.date-window-words-renewing-expiring-ending (window from the asker's day,
  calendar quarters), q.legal-review-table-search-window-day answered.
- legal-review-table.start-from-found-documents: r.named-sharepoint-google-drive-folder-order (found and matched by names),
  x.order-forms-in-google-drive, the two folder screen-text rows, the case rows part-done, call-fails, lost-answer and
  search-folder-watched pointing at rules, q.legal-review-table-search-folder-is-watched answered, section 1 wording.

No new rule our branch added sat on an old split page, so no id was re-homed under a new prefix. Our change note
chg.2026-11-30.review-tables-two-way-answers now names the new ids (8 rows); its row for
legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched now names add-from-chat.md (it named
start-from-a-search.md).

## Edits to main's split pages that a reviewer should know

Our branch dropped legal-review-row.f.added-on, f.added-by and l.added-by (dec.2026-11-30.who-added-a-row-is-not-recorded).
Main's split still carried them, so:
- the removed page legal-review-row.add lost them from touches and writes_fields (K03, F3);
- add-as-rows lost the old_ids entry legal-review-row.add~legal-review-row.l.added-by -> add-as-rows~... (K74);
- the done note chg.2026-11-30.split-row-add lost its row and `changed` entry for
  legal-review-row.add-as-rows~legal-review-row.l.added-by (K65: a changed row must exist). The rest of that note is unchanged.

## Result

- check.py prd: 1 blocking, K24 (17 stale code quotes in parts 2, 4, 9 against 16 known), the same as main's own
  baseline; every other blocking count 0. R34 "check-crashed" is a report on main too.
- journeys.py check prd: exit 0.
- Carry-over script (prd-work/check/round-review-tables-two-way-3.txt): the 136 questions our branch answered are all
  still answered with the same answer, and the 102 rules it decided are all still decided (split ids mapped). The 10
  other "lost" lines there are main's own changes outside Review tables.
