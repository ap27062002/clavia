---
id: bugs.obj-lb-playbook-lb-playbook-archive-delete
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
---

# Bugs found during slice.obj-lb-playbook-lb-playbook-archive-delete

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-delete-archives-instead | S1 | Delete on a published playbook, or one a contract uses, archived it instead of deleting it, and only the owner could delete (QA, Atlas LB-642) | request | code | book is right: obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional; missed by scan-gaps rule-differs rows: the 2026-11-09 ruling came after this action's gap rows were dropped, and it got only a findings.md row, so no gap row and no ticket carried it to the code | chg.2026-11-13.lb-642-playbook-hard-delete | todo.172745 |
