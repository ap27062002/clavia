---
id: bugs.legal-request-delete
slice: slice.legal-request-delete
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.legal-request-delete

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.delete-gate-still-admin-only | S1 | after the PM let the assignee delete on 2026-11-23, Delete Request v23 and both screens still let only a legal admin delete, and the refusal named the admin alone (seed:f-2026-11-23-delete-gate-dec-2026-11) | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "Only a legal admin can delete a request, so nothing was deleted." | code | book is right: legal-request.delete.r.only-a-legal-admin-may-delete | n/a | n/a |
