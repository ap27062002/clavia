# Screen rows: slice.obj-lb-playbook-clause-rename-section (LB-298)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.section.01 | obj-lb-playbook-clause.rename-section | /playbooks/<qa-key> | rename the section "New section" to "QA Risk" and leave the field | one EDIT_PLAYBOOK call with op "rename_section", from "New section", to "QA Risk"; after a reload the section reads "QA Risk" | | |
| sr.section.02 | obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved | /playbooks/<qa-key> | rename "QA Risk" to "General" and leave the field | toast "A section with that name already exists."; no rename_section call; the section reads "QA Risk" | | |
