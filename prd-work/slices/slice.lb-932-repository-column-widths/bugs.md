---
id: bugs.lb-932-repository-column-widths
slice: slice.lb-932-repository-column-widths
skill_version: git:746d10f06 files:882d9a07
---

# Bugs found during slice.lb-932-repository-column-widths

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-columns-refit-on-sort | S1 | each sort on the Repository list refit the columns to the new first page, so columns moved up to 141px on a header press; grouped sorts did the same (LB-932) | fe:clavia/repository/RepositoryListScreen.tsx "useFitColumns(tableRef, [showTable, cols.map((c) => c.key).join(), group])" | code | book is right: legal-repository-document.r.the-list-loads-as-the-intake-list-does | n/a | n/a |
