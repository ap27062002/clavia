---
id: bugs.legal-request-assign-picker
slice: slice.legal-request-assign-picker
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.legal-request-assign-picker

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.assignee-picker-offers-everybody | S1 | the assignee picker lists every app user, requesters too, and Legal Intake Update Field stores any user id a legal admin sends, so a request can be given to somebody who is not on the Legal side (QA role sheet R-28, LB-995) | request | code | book is right: obj-lb-request.assign.r.only-the-legal-side-may-be-picked; missed by write-proofs [needs_row]: the rule sits on a page marked removed, so no proof row was ever asked for it although it is decided | n/a | todo.196009 |
| bug.deal-team-remove-on-assignee-not-greyed | S1 | on the request page's Deal Team list the assignee's row menu Remove is live for a lawyer who is not a legal admin; picking it calls Update Field, which refuses (QA role sheet R-16, LB-995) | request | code | book is right: legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins; missed by write-proofs [proof-writer card]: the lawyer's who-may proof opened the assignee button but never the Deal Team menu on the assignee's row, a second control that writes the same field | n/a | todo.919750 |
