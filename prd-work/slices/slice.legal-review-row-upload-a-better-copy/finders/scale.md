---
finder: scale
slice: slice.legal-review-row-upload-a-better-copy
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The table's own document cap is 10,000, read in the screen as `MAX_DOCUMENTS` | a better copy replaces a row's file and adds no row, so it cannot pass the cap; a dialog that appended a row instead would, and the target target.review-table-documents-limit counts documents per table | fe:clavia/reviewTables/ReviewTableScreen.tsx "const MAX_DOCUMENTS = 10_000" |
