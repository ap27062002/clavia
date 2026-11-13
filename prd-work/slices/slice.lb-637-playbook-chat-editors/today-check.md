---
slice: slice.lb-637-playbook-chat-editors
kind: today-check
checker: today-checker-lb637
made_at: 2026-11-13T16:30:00Z
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Today check: a person a playbook's chat is shared with edits it by their chat role

Sample from `check.py --sample`: t.02, t.06 (2 of 10 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | chatShare.ts chatRightsOf line 305: the person's own `u` row, else `?? mappings.find((m) => m.principalType === 'g')`; rights come only from those roleIds; `access.permissions` (the merged rights) is used in usePlaybookChatRights only as a gate, never as rights. The chat owner short-circuits to full rights first; a team (`ug`) row is not read. |
| t.06 | yes | yes | yes | PlaybookArtifact.tsx line 748: blocked page only when `!me.loading && !chat.loading && !canSee(row, me.userId, chat.rights)`; canSee returns true for any chat rights (playbookAccess.ts line 54). Read the 20 lines after: while chat.loading is true the `if (playbook)` branch draws the playbook itself, so a person who may not see it can glimpse it until the rights are read; the claim's "once their chat rights are read" covers this. |
