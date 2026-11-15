---
id: bugs.repository-list-source-order
slice: slice.repository-list-source-order
---

# Bugs found during slice.repository-list-source-order

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-source-chip-order | S1 | the Source chip listed Device upload before Clavia, as the server sent them (LB-856) | request | book | write-prd thing-page-writer: the rule ordered Counterparty and Type A to Z and said nothing of the order the request lists the sources in | chg.2026-11-15.repository-source-chip-a-to-z | todo.150301 |
