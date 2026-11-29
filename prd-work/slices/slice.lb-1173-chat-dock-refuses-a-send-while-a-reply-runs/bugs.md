---
slice: slice.lb-1173-chat-dock-refuses-a-send-while-a-reply-runs
kind: bugs
---

# Bugs: slice.lb-1173-chat-dock-refuses-a-send-while-a-reply-runs

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-dock-refuses-a-send-in-silence | check-today | The box docked under a chat returns false while Clavia is answering and shows nothing, and it sends while the question card is up or the input panel is not drawn, so the box can be emptied with nothing sent. Found by the automated QA run of 2026-11-28, filed as LB-1173 and LB-1142 | gap | code | book is right: chat-thread.ask.r.one-typed-message-at-a-time | n/a | n/a |
