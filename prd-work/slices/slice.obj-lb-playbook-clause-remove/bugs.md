---
id: bugs.playbook-clause-remove
slice: slice.obj-lb-playbook-clause-remove
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-clause-remove

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.obj-lb-playbook-clause-remove | S1 | The browser deletes the clause row itself, straight on the store. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). | fe:clavia/playbooks/usePlaybookEditor.ts "await removeClause(have.id)" | code | book is right: obj-lb-playbook-clause.remove | n/a | n/a |
| bug.obj-lb-playbook-clause-remove-r-a-clause-delete-asks-first | S1 | The bin on a clause deletes it at once and offers Undo; only a section delete asks first. | fe:clavia/playbooks/PlaybookView.tsx "const deleteClause = (c: Clause) => {" | code | book is right: obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | n/a | n/a |
