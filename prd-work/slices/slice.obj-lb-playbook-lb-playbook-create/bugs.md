---
id: bugs.obj-lb-playbook-lb-playbook-create
slice: slice.obj-lb-playbook-lb-playbook-create
---

# Bugs found during slice.obj-lb-playbook-lb-playbook-create

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.create-opened-an-unconfirmed-key | S1 | Build manually navigated to the browser's own guessed key (`created.playbook_key` with a fallback) whenever the automation's answer carried no `playbook_key`, including one with no `success` field at all, so New Playbook could open a key the server never made (gap row rule-differs:obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.unconfirmed-key) | fe:clavia/playbooks/NewPlaybookDialog.tsx "navigate(`/playbooks/${created.playbook_key}`)" | code | book is right: obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | n/a | app/src/data/confirmCreated.test.ts |
