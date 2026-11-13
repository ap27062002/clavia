---
slice: slice.main-restore-automation-types
kind: bugs
skill_version: git:6b5b727b files:0eade814
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.bot-rewrote-call-types | S1 | Code Builder bot commit b072240d regenerated app/src/data/automationTypes.ts from QA test copies and broke the build and 8 book quotes | fe:data/automationTypes.ts "silently becomes an internal note" | code | book is right: legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note | n/a | n/a |
