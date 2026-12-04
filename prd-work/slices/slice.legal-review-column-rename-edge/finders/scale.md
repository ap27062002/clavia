---
finder: scale
slice: slice.legal-review-column-rename-edge
status: done
---

# Hard parts found by reading: scale

None found: a rename reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns), and
compares a name against them in one pass; the sample holds six tables and seven columns, so nothing in this
change pages, streams or reads a tree (target.review-table-columns-limit, target.review-table-preview-size).
