---
finder: scale
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | a playbook with many clauses or versions is deleted a page at a time | the rounds may run out with rows left; the answer says to delete again, which a legal admin must also be able to do | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its clause rows" |
