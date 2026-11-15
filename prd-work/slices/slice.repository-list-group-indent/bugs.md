---
id: bugs.repository-list-group-indent
slice: slice.repository-list-group-indent
---

# Bugs found during slice.repository-list-group-indent

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-group-rows-not-indented | S1 | grouped, the document rows sat flush left, not indented under their header (LB-853) | request | book | write-prd thing-page-writer: the rule copied the request's grouping facts but dropped "indented under it", a layout word in the same sentence | chg.2026-11-15.repository-group-rows-indented | todo.150301 |
