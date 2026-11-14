---
finder: scale
slice: slice.repository-list-filters
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | the Counterparty chip lists every counterparty in use in one menu, with no search box and no paging | the facet list is taken whole from the List answer; with hundreds of counterparties the menu is one long list, and whether List caps it is not shown on this branch | fe:data/repository.ts "arr(r[key]).flatMap((x) => {" · legal-repository-document.r.chips-or-within-and-and-across |
