---
finder: book
slice: slice.repository-list-column-sort
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | the default order, newest first by Created on, has no heading: the six headings are Name to Source, so on first open no heading shows an arrow, and once a heading is clicked no click brings the default order back | the rule asks for an arrow for the direction and never to turn sorting off, while the default sort is on a column the table does not draw | legal-repository-document.r.every-heading-sorts-and-blanks-go-last · screen.repository-list.column-sort · fe:data/repository.ts "export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" |
