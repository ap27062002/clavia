---
finder: code
slice: slice.lb-1986-review-tables-list-foundation
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | Every read and write of the later five tickets must answer from one in-memory sample store, and a write must not leak out of it | the store is module state, so a second copy (a second import path, or a screen holding its own array) would make two screens disagree, and nothing in the book tells the code where the boundary is | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
