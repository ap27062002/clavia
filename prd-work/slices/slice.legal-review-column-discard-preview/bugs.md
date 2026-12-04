---
id: bugs.legal-review-column-discard-preview
slice: slice.legal-review-column-discard-preview
---

# Bugs found during slice.legal-review-column-discard-preview

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.one-preview-not-discardable | S1 | × on a preview column's card only closes the card, and **Delete column** on its menu always takes the no-longer-a-preview path (`removeColumn`, "<name> removed." with a 10-second Undo), so the book's one-preview-column discard — no ask, no Undo, "Removed the preview of <name>", other preview columns left as they are — does not exist; and neither × nor Delete column is off while that column's 5 rows are still being read | fe:clavia/reviewTables/ReviewTableScreen.tsx "label: 'Delete column', icon: 'trash', danger: true" | code | book is right: legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | n/a: no page of prd/ changes; every row keeps its text and the code follows it (chg.2026-12-04.legal-review-column-discard-preview) | n/a |

## Hunt for brothers
No hunt: this came from the ticket and its book page, not from a person's report to the line, so `bugs.py`
("a bug the line caught itself starts no hunt") starts none. The brothers read while here are in this slice
already: the one store write `removeColumn` is reached both by this screen's Delete column and by the chat's own
undo path (`reviewTables.ts:1709`), so a discard added beside it must leave the chat's remove as it is; and the
toolbar's own Discard (`discardPreviewColumns`) already takes every preview column with no Undo, so the build
reads that one rule rather than writing a second discard.
