---
finder: scale
slice: slice.legal-repository-list-group
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | grouped, the list asks List for one batch only (offset 0, limit 25) and draws the groups that answer gives; there is no second batch and no scroll foot for groups, so with more than 25 counterparties any groups past the first answer may never show | grouping by Counterparty grows with every counterparty in use; whether List returns every group whatever the limit is not shown on this branch | fe:clavia/repository/RepositoryListScreen.tsx "length: group ? 1 : at + (list.hasMore ? 2 : 1)" · fe:clavia/repository/RepositoryListScreen.tsx "{!group && body === 'rows' && (" · fe:data/repository.ts "limit: page.limit ?? REPOSITORY_PAGE_SIZE," |
