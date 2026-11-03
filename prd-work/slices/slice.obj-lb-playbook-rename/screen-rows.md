# Screen rows: slice.obj-lb-playbook-rename (LB-310)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.rename.01 | obj-lb-playbook.rename | /playbooks/<qa-key> | type "QA writes <run>" in the sheet's title and wait a second | the call to EDIT_PLAYBOOK carries op "rename" and name "QA writes <run>"; after a reload the title reads "QA writes <run>" | | |
| sr.rename.02 | obj-lb-playbook.rename | /playbooks | row menu, Rename, type "QA writes <run> b", Rename | toast "Renamed to “QA writes <run> b”"; the list row reads "QA writes <run> b"; the call is EDIT_PLAYBOOK op "rename" | | |
| sr.rename.03 | obj-lb-playbook.rename.r.a-blank-name | /playbooks/<qa-key> | empty the sheet's title and wait a second | the save says "A playbook needs a name; the old name was kept. Nothing was written."; after a reload the name is still "QA writes <run> b" | | |
