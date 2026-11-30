# rt-carry-in-5: Hitansh Chandra's last answers of 2026-11-30, carried in

Source: `prd-work/pm/request-2026-11-30-review-tables.md`, "## Last answers in chat, 2026-11-30". Quoted as
pm:request-2026-11-30-review-tables.md "<words>" (his answer words). Each answered question quotes the line and says
which option it is ("answering this question in chat"). Pages are the post-R39 ones (rt-merger). Nothing committed.
Check: `prd-work/check/round-review-tables-two-way-4.txt`. journeys.py check prd: exit 0. Change note
`prd/changes/open/chg.2026-11-30.review-tables-two-way-answers.md` extended (9 added, 37 changed rows; K65 0).
Groups doc: `prd-work/review/review-tables-open-question-groups.md` has a "Last answers" section.

## Carried (11)

| question | answer | what changed |
|---|---|---|
| view-narrowest-and-widest | "Take suitable limits, that make sense" + the coordinator's choice line | new rule legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid (+ x.grace-drags-too-far); k.empty-input points at it; section 1; feat.review-table-filters.scope.widths |
| view-show-hidden-columns-from-the-column-menu | "Opens the list" (2nd option) | show-column.r.show-hidden-columns-in-the-column-menu decided: opens the same list as the toolbar's N hidden columns, shows nothing until a pick; x.matt-shows-both, t.show-hidden-columns, section 1, screen.review-column-menu.show-hidden, feat.review-table-filters.scope.hide |
| column-how-many-templates-the-picker-lists | "First 50 only" (2nd option) | new rule legal-review-template.r.the-picker-lists-the-first-50-newest-first (+ x.seventy-templates) on the template thing page (the picker is shared by both places); f.made-on now read by the picker; k.read-cap of add-from-templates and start-from-a-template; screens: picker search, tick and k.loads-in-pieces |
| column-do-preview-columns-count | "Yes, they count (Rec.)" | preview columns counted in legal-review-table.r.at-most-100-columns, legal-review-column.add.r.at-100-columns-it-is-refused, add-several.r.past-100-the-columns-that-fit-are-added; prose on add, add-several, preview |
| column-a-draft-named-as-a-table-column | "Blocked until renamed (Rec.)" | add-several.r.names-must-unique-table-list-already: a draft still named as a table column blocks Add N columns and Preview on 5 until renamed or removed (+ x.a-governing-law-draft-not-renamed); preview.md prose |
| table-duplicate-an-archived-table | "No, restore first" (2nd option) | new rule legal-review-table.duplicate.r.an-archived-table-is-restored-first (+ x.roger-restores-before-he-copies); duplicate.r.list-row-owner-edit-legal-admin (Active only), k.archived, section 1; c.may-rename-duplicate-and-save; s.archived; screen.review-tables-list.row-duplicate; feat.review-tables-list.scope.row-menu; archive.md prose; journey grace-starts-from-her-template-and-closes-the-table gets step 21 (refusal: no Duplicate on the archived table; steps 22-24 renumbered) |
| column-who-reads-made-by-and-from-template | "Keep both, hidden (Rec.)" | f.made-by (kept for the record, read by nothing), f.from-template (read by Add template so a renamed template column is not added again); add-from-templates.r.their-columns-are-added-and-read-not-twice says so |
| chat-after-no-documents-with-a-company | "No" (2nd option) | ask-for-documents.r.after-no-documents-with-a-company decided the other way: Clavia only says so, the + is not highlighted, documents sent next start their own table; r.a-company-with-no-documents-is-said, x.no-documents-with-orion, t.no-documents-with-that-company, section 1 |
| chat-home-no-counterparty-to-suggest | "Leave it out (Rec.)" | home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open decided; x.a-new-admin-with-no-documents |
| chat-which-3-documents-first | "Best fit" (3rd option) | answer-on-home: family rule, summary rule and comparison's main document all use the documents that answer best by Clavia's reading; x.when-does-kestrel-renew, t.how-they-compare |
| chat-whose-suggestions | "Everyone" (2nd option) | new rule legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role (+ x.lena-presses-matts-suggestion): everyone sees them; a press is the presser's own message, read with their context (group 12's legal-review-chat.r.the-open-table-is-each-persons-own) and answered with their role; k.same-time; section 1; feat.review-table-chat.scope.suggestions. No book rule said suggestions show only to the asker; only the group 12 recommended principle did (noted in the groups doc). |

## Parked again (3)
q.legal-request-digest-what-the-review-table-section-shows, q.legal-review-notices-and-the-switches,
q.legal-review-option-colour-the-turn: still open; `seen:` now leads with "Keep parked" (30 Nov, shown the
recommendation again) and keeps the earlier seen words.

## Checks
- check.py prd: every blocking count 0 except K24 1 (17 stale code quotes in parts 2/4/9 against 16 known: main's
  baseline, unchanged). K72 and K43 met on the way and fixed.
- Reports vs the start of this run: R20 213 -> 210, R01 1315 -> 1322, R04 2106 -> 2111, R22 160 -> 161 (new decided
  rules with no proof yet). R45 unchanged at 12.
- journeys.py check prd: exit 0.

## Still open for Review tables
39: product 0, engineering 36 (35 on part-10 pages and q.canvas-set-width-where-a-review-tables-width-is-kept), parked 3.

## For the coordinator
- His "No" on row 8 and "Everyone" on suggestions reverse the recommended principles of groups 11 and 12 for those
  two questions; the book now says what he chose.
- "Best fit" leaves which documents to Clavia's reading, so the Home answers are not repeatable by a fixed order; a
  proof can only check that the documents shown answer the question.
- Column width limits are the coordinator's choice, told to him, under his "suitable limits" answer.
