# Screen rows: slice.obj-lb-playbook-clause-add (LB-295)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.add.01 | obj-lb-playbook-clause.add | /playbooks/<qa-key> | Add Clause under the first clause of General, type the title "QA second" | one EDIT_PLAYBOOK call with op "add_clause", after_key the first clause's key, section "General"; then op "edit_clause" with only "title"; after a reload "QA second" is the second clause of General | | |
| sr.add.02 | obj-lb-playbook-clause.add | /playbooks/<qa-key> | Add Section | an EDIT_PLAYBOOK call with op "add_clause", section "New section" and after_key ""; after a reload the section "New section" is last | | |
| sr.add.03 | obj-lb-playbook-clause.add | /playbooks/<qa-key> | delete "QA second", then Undo in the toast | op "remove_clauses" then op "add_clause" with the same clause key and its old words; after a reload "QA second" is back in its place | | |
