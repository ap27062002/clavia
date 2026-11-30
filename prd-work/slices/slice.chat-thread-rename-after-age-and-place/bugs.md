---
slice: slice.chat-thread-rename-after-age-and-place
kind: bugs
skill_version: git:37cdd11a files:882d9a07
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.renamed-chat-keeps-its-old-age | S1 | a lawyer renamed a chat and its History row kept the age of its last message instead of reading Just now (LB-1191, the automated QA run of 2026-11-29, case qa.flow.chat-threads.rename-after-age-and-place) | fe:data/chatCase.ts "c.lastFanMessageTime ?? c.modifiedTime ?? c.createdTime" | code | book is right: chat-thread.r.a-chats-age-is-said-short | n/a | n/a |
