---
id: bugs.legal-document-delete
slice: slice.legal-document-delete
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.legal-document-delete

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.deleted-document-stays-in-tab | S1 | a deleted document stayed in the request's Documents tab until a manual reload (LB-1020, QA role test R-20, 21 Nov 2026); the book row answers the case n/a because the page reloads its list, but the reload only re-reads, and a re-read that still returns the row, or whose request fails outright, keeps it on screen | request | book | write-prd action-page-writer: step 7 answered changed-while-open n/a with a mechanism (the page reloads its list) instead of the outcome, and K26 accepts any n/a reason, so no rule or proof covered a re-read that still returns the row or whose request fails outright | none yet: owed through write-prd; this run was told not to edit prd/ | todo.538544 |
