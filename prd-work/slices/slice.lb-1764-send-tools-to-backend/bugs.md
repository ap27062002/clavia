---
slice: slice.lb-1764-send-tools-to-backend
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.tools-never-reach-the-send | S1 | The Web search and Deep research ticks in the chat box's + menu put their label in front of the message and switched nothing on: the box built the tools as `defaultTools` and the dock's send dropped the key, so nothing searched the web and no research ran (Atlas LB-1764, LB-1761) | fe:clavia/chat/CopilotDock.tsx "extra?.create).createCaseParams" | code | book is right: chat-thread.ask.r.pills-are-flattened-into-the-text | n/a | n/a |
