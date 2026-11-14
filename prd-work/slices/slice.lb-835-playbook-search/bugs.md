---
id: bugs.lb-835-playbook-search
slice: slice.lb-835-playbook-search
skill_version: git:3c1df3f5 files:a85c1012
---

# Bugs found during slice.lb-835-playbook-search

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-search-freeze | S1 | the in-playbook search locks the sheet after the first character on a 100-clause playbook | request | code | book is right: screen.playbook-view.search; missed by write-proofs [no proof row]: the row has no proof that search stays responsive as the playbook grows, so the slow repaint shipped unnoticed | n/a | todo.557329 |
