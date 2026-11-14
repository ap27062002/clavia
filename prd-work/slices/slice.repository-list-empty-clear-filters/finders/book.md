---
finder: book
slice: slice.repository-list-empty-clear-filters
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | with filters and a search both on and nothing found, both clauses of the rule apply; the code shows the search state and offers Clear filters beside it | List states only the combined total, so the browser cannot tell which of the two emptied the list; the book does not say which state wins | legal-repository-document.r.nothing-matches-says-why · fe:clavia/repository/repositoryView.ts "The server states only the combined" |
