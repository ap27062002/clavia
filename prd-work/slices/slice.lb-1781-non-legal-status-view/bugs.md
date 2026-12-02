---
slice: slice.lb-1781-non-legal-status-view
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.non-legal-status-view-offers-draft-and-archived | S1 | A Non-legal person who may see no draft or archived template is offered the Draft and Archived rows in the Templates status menu, each reading 0, because the rows are built from the status order alone (Atlas LB-1781) | fe:clavia/templates/list/TemplatesListScreen.tsx "const choices: MenuChoice[]" | code | book is right: legal-template.r.the-status-view-counts | n/a | n/a |
