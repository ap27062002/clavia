---
slice: slice.obj-lb-playbook-list-clause-counts-page
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.clause-counts-cut-at-300 | S1 | the Clauses column showed a dash for everyone who could see more than 300 clause rows (LB-568) | fe:data/playbooks.ts "const cut = first.hasMore === true && (first.total === undefined || first.total > CLAUSE_COUNT_LIMIT)" | book | write-prd: the rule took the one-page read as a limit to report, not one to remove; no example sized the tenant's real clause count (996) | obj-lb-playbook.r.the-list-says-what-went-wrong | proof: obj-lb-playbook.x.many-clauses-are-all-counted |
