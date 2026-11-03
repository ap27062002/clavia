# Screen rows: slice.obj-lb-playbook-clause-remove (LB-297, server half)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.remove.01 | obj-lb-playbook-clause.remove | /playbooks/<qa-key> | Delete Clause on "QA second" and wait out the save | toast "Deleted “QA second”"; one EDIT_PLAYBOOK call with op "remove_clauses" and that clause's key; after a reload the clause is gone | | |
| sr.remove.02 | obj-lb-playbook-clause.remove | /playbooks/<qa-key> | delete the section "New section" from its menu | one EDIT_PLAYBOOK call with op "remove_clauses" listing every clause of it; after a reload the section is gone | | |
