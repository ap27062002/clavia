# Screen rows: slice.obj-lb-playbook-clause-reorder (LB-299)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.reorder.01 | obj-lb-playbook-clause.reorder | /playbooks/<qa-key> | carry the second clause of General above the first in the clause list | one EDIT_PLAYBOOK call with op "reorder" listing every clause once; after a reload the order is the new one | | |
| sr.reorder.02 | obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing | /playbooks/<qa-key> | pick a clause up and put it down where it was | no EDIT_PLAYBOOK call | | |
