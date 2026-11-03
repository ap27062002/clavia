---
id: bugs.playbook-clause-reorder
slice: slice.obj-lb-playbook-clause-reorder
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-clause-reorder

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.obj-lb-playbook-clause-reorder | S1 | The new order is written by the browser onto each clause row, through the same clause update. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). | fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)" | code | book is right: obj-lb-playbook-clause.reorder | n/a | n/a |
