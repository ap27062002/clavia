---
id: bugs.obj-lb-playbook-lb-playbook-archive-archive
slice: slice.obj-lb-playbook-lb-playbook-archive-archive
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-lb-playbook-archive-archive

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.archive-has-no-control | S1 | the owner cannot archive a playbook on purpose: the title menu has no Archive item | t.02 | code | book is right: obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | n/a | n/a |
| bug.archive-twice | S1 | archiving an archived playbook archives it again and moves its last change | t.04 | code | book is right: obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | n/a | n/a |
