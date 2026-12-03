---
finder: scale
slice: slice.lb-1992-template-chat-opens-for-its-people
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md has no row that a touched action runs (yes 0, same file 0; all 245 are "not shown", mostly CSS offsets and intake reads), and no call can be traced from the changed path to any of them. The grant reads one template by its key (Read get `op: get`) and the chat's own role mappings (useCaseAccess / useChatRoleMappings), and neither has a page size or a row limit that could decide who is let in.
