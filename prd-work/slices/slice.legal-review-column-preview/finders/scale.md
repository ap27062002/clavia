---
finder: scale
slice: slice.legal-review-column-preview
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The preview reads 5 rows, but the table's columns are capped at 100 and preview columns count toward it | a Preview must be refused at 100 columns exactly as Add is, so the count and the refusal live in the one write, not in the card | legal-review-column.add.r.at-100-columns-it-is-refused |