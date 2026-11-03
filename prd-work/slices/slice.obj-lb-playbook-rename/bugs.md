---
id: bugs.playbook-rename
slice: slice.obj-lb-playbook-rename
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-rename

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.obj-lb-playbook-rename | S1 | The Rename dialog, the header name and the sheet title write the name from the browser. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). | fe:clavia/playbooks/playbookRowDialogs.tsx "await updatePlaybook(now.id, { ...toPayload(now), name: to," | code | book is right: obj-lb-playbook.rename | n/a | n/a |
| bug.obj-lb-playbook-the-sheet-s | S1 | The sheet title field writes whatever is typed into the draft, an empty name too, and the save writes it. The dialog and the header keep the old name. | fe:clavia/playbooks/PlaybookView.tsx "onChange={(v) => change((p) => void (p.name = v))}" | code | book is right: obj-lb-playbook.rename.r.a-blank-name | n/a | n/a |
