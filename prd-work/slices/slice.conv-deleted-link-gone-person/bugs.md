---
id: bugs.conv-deleted-link-gone-person
slice: slice.conv-deleted-link-gone-person
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.conv-deleted-link-gone-person

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.gone-person-reads-unknown-user | S1 | a person who is gone reads "Unknown user" on the Playbooks screens | fe:data/users.ts "return names.get(v) ?? UNKNOWN_USER" | code | book was right on the loading blank and the raw id; how to tell gone from not named was open (d.02). Decided 2026-11-03: it cannot be told, so Unknown user for everyone (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user); the code bugs left are the "Unknown user" while loading, the raw id in the Publish dialog and the dropped Share row | chg.2026-11-03.lb-291-a-person-with-no-name-reads-unknown-user | n/a |
