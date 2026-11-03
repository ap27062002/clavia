---
id: bugs.playbook-edit-description
slice: slice.obj-lb-playbook-edit-description
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-edit-description

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.obj-lb-playbook-edit-description | S1 | The sheet writes the description onto the playbook row from the browser. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). | fe:clavia/playbooks/usePlaybookEditor.ts "await updatePlaybook(current.id, {" | code | book is right: obj-lb-playbook.edit-description | n/a | n/a |
