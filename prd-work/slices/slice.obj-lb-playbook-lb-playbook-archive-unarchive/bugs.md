---
id: bugs.obj-lb-playbook-lb-playbook-archive-unarchive
slice: slice.obj-lb-playbook-lb-playbook-archive-unarchive
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-lb-playbook-archive-unarchive

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.restore-goes-live | S1 | restoring an archived playbook that was ever published puts it straight back to published, and the toast says so | t.03 | code | book is right: obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | n/a | n/a |
| bug.restore-trusts-no-status | S1 | Restore says Restored for an answer with no success field, without reading what the automation did | t.08 | code | book is right: screen.playbook-artifact | n/a | n/a |
