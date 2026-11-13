---
finder: scale
slice: slice.lb-637-playbook-chat-editors
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The chat's role rows are read in one lookup with no page or limit, so on a chat shared with more people than the lookup's default page holds, a person's own row may not come back and they lose edit (or fall back to the link's role) | edit and see now hang on finding the caller's own `u` row in that answer; the default page size of the ROLE_MAPPING lookup is not known from the code | fe:data/chatShare.ts "options: { scopeType: SHARE_ENTITY, scopeId: caseId }," · fe:data/chatShare.ts "post('/api/lookup?ByQuery=ROLE_MAPPING', roleMappingRequest(caseId))" |
The limits.md rows (clause reads of 500, playbook reads of 100 and 200) are not changed by LB-637: who edits does not change how many clauses or playbooks are read, so none is a hard part of this change.
