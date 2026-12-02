---
slice: slice.lb-1752-bar-left-group-spacing
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.save-as-prompt-tucked-into-improve-prompt | S1 | New Chat's first-turn bar drew Save as prompt 4px inside Improve Prompt (its own margin-left), so the gap between them read -4px and their hit areas overlapped, where the prototype's own bar stands every left control 0px apart; the ticket LB-1752 reports it | fe:clavia/chat/prompts/prompts.css "margin: 0 0 0 -4px;" | code | book is right: chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | n/a | n/a |
