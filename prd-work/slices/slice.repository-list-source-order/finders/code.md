---
finder: code
slice: slice.repository-list-source-order
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a facet the server sends with no label would sort by its key (google-drive) | the sort reads the app's own source names when the label is only the key | fe:data/repository.ts "the Source chip lists its sources A to Z by name" |
| code.2 | the order is set when the answer is read, so every reader of the facets gets it | the chip menu draws the facets in the order they come; no second sort in the screen | fe:data/repository.ts "the Source chip lists its sources A to Z by name" |
