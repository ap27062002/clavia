---
slice: slice.lb-1276-playbook-download-docx
kind: bugs
---

# Bugs: slice.lb-1276-playbook-download-docx

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-download-saves-an-html-doc | S1 | A Playbooks row's Download saved an HTML string named `.doc` of type `application/msword`, not the Word `.docx` the row's own QA case expects (Atlas LB-1276, the automated QA run of 2026-11-28, case qa.flow.playbooks-list.download-owner-gets-current) | fe:clavia/playbooks/downloadPlaybook.tsx "type: 'application/msword'" | code | book is right: obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | n/a | n/a |
