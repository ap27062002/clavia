---
finder: code
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the server test for a legal admin reads the run user's roles, and a failed read counts as not an admin | a roles read that fails refuses a real admin; the screen showed Delete, so the refusal must come back with its words | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "a failed read counts as not an admin" |
| code.2 | the review clause holds a lookup to the clause table | the platform may refuse to remove a clause row a lookup names, which would leave a half-deleted playbook | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" |
