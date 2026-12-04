---
slice: slice.lb-1994-edit-with-chat-opens-the-pressed-template
kind: today-check
checker: today-checker-lb-2019-1994
made_at: 2026-12-02T18:24:53Z
status: done
skill_version: git:082da3a2b files:d57ff6c2
---

# Today check: Edit with Chat on one of a chat's templates shows another template beside the chat

Sample from `check.py --sample`: t.02, t.03 (2 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | all three quotes found (serverCards.ts l.121; TemplateServerThread.tsx l.236 and l.124). The join holds: ServerCards renders for every route, edit routes too (l.171), reads on open and when a reply ends (l.205-231), and the madeKey effect calls openBeside with the newest template card; nothing between them checks editKey, so a different newest key replaces the pressed one |
| t.03 | yes | yes | yes | l.105-113: the only guard is an empty key or the key already in besideKey; any other key sets besideKey and calls openArtifact, which replaces `open` outright (artifactStore.ts set({open: ...})) |
