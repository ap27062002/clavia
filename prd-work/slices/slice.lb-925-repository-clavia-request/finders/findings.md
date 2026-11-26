---
finder: findings
slice: slice.lb-925-repository-clavia-request
status: done
---
# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | the no-access state (requestCanOpen false while the request exists) is built on the page but no book rule makes it reachable: every Legal user who can open a Repository document may read every request | the page ships a toast branch no proof can drive, and Get v31's requestCanOpen may always be true; if the PM later narrows who may read a request, Get must answer per reader and this slice's build is the base for it | findings:part-6-vault.md "cannot be reached from the book's own rules" |
