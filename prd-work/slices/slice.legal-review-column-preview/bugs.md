---
id: bugs.legal-review-column-preview
slice: slice.legal-review-column-preview
---

# Bugs found during slice.legal-review-column-preview

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.no-preview-anywhere | S1 | The preview the book decides is absent from the code: `addColumn` never sets the `preview` tag and never reads only the first 5 rows, the column card has no Preview, the Add columns dialog's Preview on 5 flips a local label and adds nothing, no cell draws "···" with the hover "Not run yet" outside the first 5 rows, and the toolbar has no "N columns in preview · Discard · Run all" box | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClick={() => setPreview((p) => !p)}" | code | book is right: legal-review-column.preview | n/a: no page of prd/ changes; every row keeps its text and the code follows it (chg.2026-12-04.legal-review-column-preview) | n/a |

## Hunt for brothers
No hunt: this came from the ticket and its gap rows, not from a person's report to the line, so `bugs.py`
("a bug the line caught itself starts no hunt") starts none. The brothers read while here are in this slice
already: the column card's Add and the dialog's Add both go through the one `addColumn`, and the chat's
`applyChatChange` and `answerChatCard` go through it too, so a preview flag added there must stay off for
every caller but the two the book allows; and the dialog's `Preview again` label is the same local state as
`Preview on 5`, so both are replaced by the one action.