---
finder: scale
slice: slice.lb-1988-review-table-cells-and-columns
status: done
---

# Hard parts found by reading: scale

None found: the sample store holds six tables, a handful of rows and columns each, and every read is one
pass over arrays in memory; nothing here pages, streams or reads a file, so no read limit binds.
