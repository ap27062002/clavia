---
finder: code
slice: slice.repository-list-list-end
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | read 25 at a time by offset, a sort with ties (Status, Type, Source, or many documents added the same moment) can repeat or skip a row between batches unless the server breaks ties by the row id | Intake's paging, which this list must copy, names the id tie-break; the browser sends only the field and the direction, List is not exported here, and mergeBatches drops repeats but cannot bring back a skipped row | fe:data/repository.ts "offset: page.offset," · feat.intake-list.scope.paging · fe:clavia/shared/scrollBatches.ts "a row that moved between two batches" |
