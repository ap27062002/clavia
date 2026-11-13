---
finder: findings
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | the history row of a delete is still not written | every delete is now real, so every delete owes the history row the book asks for, and none is written | findings:findings.md "f.playbook-delete-writes-no-history" |
