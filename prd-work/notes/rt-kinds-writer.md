# rt-kinds-writer notes (2026-11-30)

## Pages written (part-10-review-tables), value counts
- kinds-legal-review-answer-type.md (kind.legal-review-answer-type): 7
- kinds-legal-review-option-colour.md (kind.legal-review-option-colour): 6
- kinds-legal-review-cell-status.md (kind.legal-review-cell-status): 7
- kinds-legal-review-answer-event.md (kind.legal-review-answer-event): 27
- kinds-legal-review-rerun-outcome.md (kind.legal-review-rerun-outcome): 3
- kinds-legal-review-source.md (kind.legal-review-source): 4
- kinds-legal-review-filter-condition.md (kind.legal-review-filter-condition): 7 (six field kinds + state-is, the Cell status field)
- kinds-legal-review-reading.md (kind.legal-review-reading): 14, each calls legal-review-reading.start
- kinds-legal-review-export-format.md (kind.legal-review-export-format): 3
- kinds-legal-review-share-role.md (kind.legal-review-share-role): 3

Every kind.legal-review-* id cited in prd/ and the plan is now defined. check.py --changed: 0 blocking on these pages.

## Choices made alone
- answer-event: "Column added to the table" (the foot of every History list) is not a kind: the answer page shows it
  as the list's end (legal-review-answer.r.line-per-event-newest-first-grouped), not as an event. 27 kinds as the plan.
- filter-condition: a Currency column uses currency-conditions although the request's field table says
  "Number and Currency → number"; the conditions are the same five, the comparison is the Currency row's.
- Source quotes in table cells avoid " · " inside a quote (K24 splits source cells on it).
- Outside effect yes: sharepoint, google-drive (company connection), all three export formats (emailed over 10,000 cells).

## Questions opened
- q.legal-review-option-colour-the-turn (two-way, edge): first colour and what follows the sixth; recommended the
  prototype's turn (Blue, Green, Amber, Violet, Terracotta, Grey, wrapping).
- q.legal-review-cell-status-of-a-reviewed-empty-answer (two-way, edge): a verified or flagged Not found / Not
  applicable answer: which status the filter matches and the export writes.

## Requests to others
| owner | request |
|---|---|
| rt-column-writer | q.legal-review-option-colour-the-turn blocks legal-review-column.add.r.each-option-has-a-colour: add it to that rule's `questions:` (or say the rule needs no change) |
| rt-row-writer | q.legal-review-cell-status-of-a-reviewed-empty-answer blocks legal-review-view.filter.r.cell-status-matches-row-shown-cell: add it to that rule's `questions:` |
| rt-table-writer | the same question touches the export's Status (legal-review-table.export.r.excel-csv-document-column-answer-column); add it there if you agree |
