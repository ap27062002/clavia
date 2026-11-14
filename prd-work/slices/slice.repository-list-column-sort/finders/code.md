---
finder: code
slice: slice.repository-list-column-sort
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a list sorted by Counterparty (or Type) and then grouped by it hides that column, so the sort stays on with no heading showing its arrow and no way to turn its direction | grouping hides the grouped column and keeps the sort, as the rules ask; the two rules meet here and neither says what the headings show | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" · fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setList({ sort: nextSort(sort, c.sort) })}" |
| code.2 | sorting by Status, Type or Source puts many documents on one value; read 25 at a time by offset, ties with no id tie-break can repeat or skip a row between batches | the browser sends only the field and the direction; Intake's paging names the row id as the tie-break, and List is not exported here; mergeBatches drops a repeat but cannot bring back a skipped row | fe:data/repository.ts "sort: state.sort," · feat.intake-list.scope.paging · fe:clavia/shared/scrollBatches.ts "a row that moved between two batches" |
