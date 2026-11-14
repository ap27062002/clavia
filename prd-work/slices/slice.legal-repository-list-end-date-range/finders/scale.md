---
finder: scale
slice: slice.legal-repository-list-end-date-range
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md found no limit line; the only read size is REPOSITORY_PAGE_SIZE = 25 (fe:data/repository.ts), and nothing this change decides depends on it.
