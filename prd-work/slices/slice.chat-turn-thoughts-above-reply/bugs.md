---
slice: slice.chat-turn-thoughts-above-reply
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.steps-under-the-reply | S1 | steps saved after a reply showed under it as loose grey lines, and a turn with two bot messages got a second Thoughts header (LB-587) | fe:clavia/chat/sdkThoughtsAbove.test.ts "a turn with two replies keeps one Thoughts block, every step in it, above both" | code | book is right: chat-turn.f.steps | n/a | n/a |
