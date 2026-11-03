---
id: bugs.playbook-clause-rename-section
slice: slice.obj-lb-playbook-clause-rename-section
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-clause-rename-section

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.obj-lb-playbook-clause-rename-section | S1 | A section rename is written by the browser onto each clause row, through the same clause update. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). | fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)" | code | book is right: obj-lb-playbook-clause.rename-section | n/a | n/a |
| bug.obj-lb-playbook-a-section-rename | S1 | Each keystroke renames the section if the name could stand. When the typing ends on a blank or taken name, blur does nothing, so the section keeps the last part-name typed, not the old one. | fe:clavia/playbooks/PlaybookView.tsx "rename(name, e.target.value, true)" | code | book is right: obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved | n/a | n/a |
