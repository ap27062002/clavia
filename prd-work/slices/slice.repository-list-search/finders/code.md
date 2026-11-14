---
finder: code
slice: slice.repository-list-search
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a search for a type's words ("One-way NDA", "Order Form") must match the type, but a document stores its type as a key (one_way_nda, order_form) and the words are only a label | the browser sends the typed text alone and List matches it on orbit; a match on the stored key finds "msa" but misses "One-way NDA" and "order form" | fe:data/repository.ts "one_way_nda: 'One-way NDA'," · fe:data/repository.ts "search: state.q.trim()," · legal-repository-document.r.search-matches-name-counterparty-and-type |
