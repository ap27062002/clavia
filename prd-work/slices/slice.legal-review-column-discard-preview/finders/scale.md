---
finder: scale
slice: slice.legal-review-column-discard-preview
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | A discard reads one table's preview columns, at most 100 (the table's own column cap) | the one-column discard must take only the column it was pressed for and leave the others, so a build that reuses the every-preview discard's list would take too many | legal-review-column.discard-preview.k.read-cap |
