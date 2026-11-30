---
slice: slice.lb-1359-archived-playbook-chat-takes-no-message
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs: slice.lb-1359-archived-playbook-chat-takes-no-message

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.an-archived-playbooks-chat-takes-no-message | check-today | In an archived playbook's chat the box took a message, so Clavia's reply claimed a change the import then refused and wrote nothing. Found by the automated QA run of 2026-11-28, case qa.flow.playbooks-build.archived-import-skipped, filed as LB-1359 | gap | code | book is right: obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | n/a | n/a |
