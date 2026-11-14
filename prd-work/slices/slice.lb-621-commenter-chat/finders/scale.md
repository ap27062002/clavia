---
finder: scale
slice: slice.lb-621-commenter-chat
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The chat's role rows are read in one `ROLE_MAPPING` lookup with no page size, so on a chat shared with more people than the lookup's default page, a person's own row may not come back: an Admin or Contributor then falls to the link's role or to nothing, and loses the composer | LB-637 kept this for playbook edit only; this change makes every chat right of every non-owner (composer, Rename, Delete, Share, Comments) hang on finding their own row in that one answer | fe:data/chatShare.ts "post('/api/lookup?ByQuery=ROLE_MAPPING', roleMappingRequest(caseId))" · fe:data/chatShare.ts "options: { scopeType: SHARE_ENTITY, scopeId: caseId }," |
| scale.2 | The comments gate reads the chat as one record with `includeRoleMappings`, and nothing shows that every role row comes back on a chat shared with many people, so a late-added Commenter may be refused | the let-in decision is "any row in this answer names me or is the link"; a cap on the role rows a record read returns would refuse exactly the people added last | QA export 6ae85901f6f76639f80ab5ec_5.json node 3: page limit 1, includeRoleMappings true · QA doc legal-playbook-comments-access-lb-621.md: "limit 1, `includeRoleMappings: true`" · obj-lb-playbook.r.editors-are-the-owner-and-chat-openers |

limits.md lists no read limit in the cited files. Both rows are unpaged or uncapped-unknown reads traced from the touched code, not rows of limits.md. The comments list's own read of 200 `legal_comment` rows (node 6) is unchanged by this change and decides nothing new, so it is not a row.
