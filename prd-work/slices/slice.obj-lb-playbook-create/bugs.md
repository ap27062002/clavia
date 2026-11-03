---
id: bugs.obj-lb-playbook-create
slice: slice.obj-lb-playbook-create
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-create

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-create-skips-the-legal-check | S1 | a person outside Legal who sends the create call makes a playbook; nothing on the server checks a role | fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await createPlaybook({" | code | book is right: obj-lb-playbook.create.r.only-the-legal-team-creates | n/a | n/a |
