---
id: bugs.lb-1300-a-playbook-put-away-is-refused
slice: slice.lb-1300-a-playbook-put-away-is-refused
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs: slice.lb-1300-a-playbook-put-away-is-refused

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-playbook-put-away-shows-its-key | S1 | A playbook put away between the pick and Run was refused at Run, rightly, but the pane showed the not-live words with the playbook's inside key: "Refused: playbook playbook-rradb8 is archived, not live. Nothing was written." Found by the automated QA run of 2026-11-28, case qa.flow.request-doc-playbook-ask.playbook-archived-between-pick-and-run, filed as LB-1300 | gap | book | write-prd action-page-writer: the deleted-link case of legal-document.run-playbook was answered for the document being deleted and never for the playbook it reads being put away by the time it runs, and K77 counts one answer per case, not one per thing it reads | chg.2026-12-01.a-playbook-put-away-is-refused | todo.536257 |
