# Split of legal-review-table.export: not done (2026-11-30)

Check R39 lists legal-review-table.export with 11 main rules; one ticket may reach 10 (levels.TICKET_RULES_CAP).
R39 is a report, not a blocking check. The split step asks for one action per trigger. The action has two
controls, but there is no honest split along them, so the book is not changed. A person decides.

## Why the two triggers are not a seam

1. **Two controls, one behaviour.** started_from is screen.review-share-box.export and
   screen.review-selection-bar.export; started_by is empty. Both make the same file the same way. Of the 11
   rules, only one is the selection bar's own (the-selection-bar-exports-the-ticked-rows), and one is about
   the Share box with nothing ticked (owner-edit-legal-admins-export-whole). The other nine hold for both
   controls: who-exports-what, export-tab-share-box-selection-bar (names both controls),
   rows-ticked-rows-exports-selected-rows (the Share box's Export tab also exports the ticked rows when rows
   are ticked; t.exports-the-selected-rows is said in that tab), archived-table-can-still-exported-owner,
   columns-shown-columns-shown-order, excel-csv-document-column-answer-column,
   pdf-report-document-answer-status-clause, what-the-file-never-holds and
   up-to-10000-cells-the-file-is-handed-over. A selection-bar action would hold one or two rules and point at
   the other's rules for the file, or the shared rules would be copied, which the split may not do.
2. **No journey runs the selection bar's Export (J9).** Every journey step on this action uses Share › Export
   or exports with nothing ticked: journeys.md Grace's step 15 (Share › Export, Excel), Roger's step 21
   (archived table to a PDF report), Priya's step 17 (CSV, her own rows, nothing ticked) and Roger's step 15
   (Share › Export over 10,000 cells). Re-pointing any of them to a selection-bar action would misstate the
   step, and the split may not add or reword a journey step. J9 would block the new action.
3. **One kind line does not match the triggers either.** The format kinds (kind.legal-review-export-format
   excel, csv, pdf-report) are picked from both controls, so a split by format would not follow a trigger and
   would leave a third of the rules (who, rows, columns, never holds, archived) with no home.

The feature page has two steps (feat.review-table-share-and-export.step.export and step.export-ticked), but
both run this one action and no journey uses step.export-ticked yet. 11 against a cap of 10 is a small
overshoot; a contrived split would add a page and case rows with no new behaviour.

## Choices for a person

- **Accept 11.** Leave the page as it is; its ticket carries 11 main rules.
- **Raise the cap** (levels.TICKET_RULES_CAP in unify-apps/product-book, not here) if 11 fits one plan.
- **Decide a seam.** For example: mark export-tab-share-box-selection-bar (where Export shows) as
  `level: edge` or move it to the screen page, since it is placement more than behaviour; or merge
  the-selection-bar-exports-the-ticked-rows into rows-ticked-rows-exports-selected-rows. Or add a journey
  step that ticks rows and presses Export on the selection bar, after which a selection-bar action could
  be split off honestly. Each changes rule ids, levels or journeys, so a person picks it first.
