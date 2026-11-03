---
id: bugs.playbook-clause-add
slice: slice.obj-lb-playbook-clause-add
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-clause-add

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.obj-lb-playbook-clause-add | S1 | The browser creates the new clause row itself, straight on the store. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). | fe:clavia/playbooks/usePlaybookEditor.ts "const created = await createClause(want)" | code | book is right: obj-lb-playbook-clause.add | n/a | n/a |
