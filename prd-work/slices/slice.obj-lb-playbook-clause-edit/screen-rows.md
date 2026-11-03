# Screen rows: slice.obj-lb-playbook-clause-edit (LB-296)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.edit.01 | obj-lb-playbook-clause.edit | /playbooks/<qa-key> | type "QA start" in the first clause's Starting Position and wait a second | one EDIT_PLAYBOOK call with op "edit_clause" whose fields hold only "starting_position": "QA start"; after a reload the Starting Position reads "QA start" | | |
| sr.edit.02 | obj-lb-playbook-clause.r.at-most-four-fallbacks | /playbooks/<qa-key> | press Add Fallback four times on one clause | four Fallback cards show and the Add Fallback button is gone | | |
