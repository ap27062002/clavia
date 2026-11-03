---
id: bugs.obj-lb-playbook-lb-playbook-restore-version
slice: slice.obj-lb-playbook-lb-playbook-restore-version
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-lb-playbook-restore-version

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.restore-owner-only | S1 | an editor who is not the owner cannot restore a version | t.01 | code | book is right: obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | n/a | n/a |
| bug.restore-has-no-control | S1 | nothing starts Restore version: no title menu item | t.03 | code | book is right: obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | n/a | n/a |
| bug.restore-keeps-cited-clauses | S1 | a restore keeps a clause a review cites instead of removing it | t.04 | code | book is right: obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | n/a | n/a |
| bug.restore-unarchives | S1 | a restore writes into an archived playbook and can take it out of the archive | t.06 | code | book is right: obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | n/a | n/a |
