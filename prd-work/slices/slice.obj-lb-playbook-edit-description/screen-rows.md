# Screen rows: slice.obj-lb-playbook-edit-description (LB-302)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.desc.01 | obj-lb-playbook.edit-description | /playbooks/<qa-key> | type "QA use for SaaS vendors" in the description and wait a second | the call to EDIT_PLAYBOOK carries op "set_description" and that text, and no other op; after a reload the description reads "QA use for SaaS vendors" | | |
