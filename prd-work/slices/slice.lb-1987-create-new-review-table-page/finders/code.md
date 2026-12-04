---
finder: code
slice: slice.lb-1987-create-new-review-table-page
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The Create page must write its table through the one sample store, and a second store or a screen holding its own files would make the list and the page disagree | the store is module state in memory (`let store: SampleStore = createSampleStore()`), so a screen that keeps its own array makes a table the person just made invisible on the list | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
| code.2 | The store's `addRow` takes a document name and no kind, so nothing in it can refuse a file that is not PDF, DOC or DOCX | the book refuses another type before upload and names the words; the refusal must sit in front of the store call, and the store's shape offers no kind to check | fe:data/reviewTables.ts "documentName: string," |
| code.3 | `createReviewTable` already writes the table and its history row, so Send must not make a second one | a page that makes the table itself and then calls the store would leave two rows on the list for one Send | fe:data/reviewTables.ts "store.tables.unshift(t)" |
