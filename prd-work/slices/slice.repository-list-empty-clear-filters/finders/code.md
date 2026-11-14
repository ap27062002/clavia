---
finder: code
slice: slice.repository-list-empty-clear-filters
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a person whose only file is still In process sees its In process row and, under the table, "No documents yet." (or "No documents match these filters"); the empty state and the row show together | In process rows are counted nowhere and drawn whatever the filter, so the empty state is chosen as if the table were empty while the table still shows | fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'" · fe:clavia/repository/RepositoryListScreen.tsx "No documents yet." |
