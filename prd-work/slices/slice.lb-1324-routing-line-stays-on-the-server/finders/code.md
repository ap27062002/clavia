---
slice: slice.lb-1324-routing-line-stays-on-the-server
kind: finder
source: code
status: done
---

# Hard parts found in the code: slice.lb-1324-routing-line-stays-on-the-server

| id | where | what could go wrong | answer |
|---|---|---|---|
| f.01 | the writer clause of the outside-legal fetch | the reader's own internal reply hidden | kept by exists(replyTo); tested |
| f.02 | the mention clause | an internal note naming the reader lost | untouched; tested (L3 kept) |
| f.03 | missing internal mark | a reader's own unmarked line (submit, field) lost | missing(internal) kept in the writer clause; tested (L1 for A, L9) |
| f.04 | the screen's reachesViewer | a screen change needed | none: the screen already drew an own line only with reply_to |
| f.05 | inputs and output | the data source breaks | unchanged: request_id, offset, limit; {success, rows, total, hasMore, message} |
