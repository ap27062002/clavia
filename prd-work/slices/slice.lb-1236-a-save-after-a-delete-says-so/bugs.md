---
id: bugs.lb-1236-a-save-after-a-delete-says-so
slice: slice.lb-1236-a-save-after-a-delete-says-so
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.save-after-playbook-delete-shows-inside-key | S1 | a save to a playbook deleted in another tab showed "Refused: No playbook found with key <key>. Nothing was written." and asked for a retry that can never land | rule-differs:obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused.says-the-inside-key | code | book is right: obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | n/a | n/a |
| bug.second-tab-never-says-deleted | S1 | the owner's second tab never said the playbook was deleted | rule-differs:obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete.says-the-inside-key | code | book is right: obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete | n/a | n/a |
| bug.clause-deleted-elsewhere-shows-inside-key | S1 | a save to a clause deleted in another tab showed "Refused: Clause <key> is not on this playbook. Nothing was written." instead of the book's save-failed words | rule-differs:obj-lb-playbook-clause.edit.t.save-failed.says-the-inside-key | code | book is right: obj-lb-playbook-clause.edit.t.save-failed | n/a | n/a |
