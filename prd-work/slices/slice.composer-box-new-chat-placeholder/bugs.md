---
id: bugs.composer-box-new-chat-placeholder
slice: slice.composer-box-new-chat-placeholder
---

# Bugs found during slice.composer-box-new-chat-placeholder

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.new-chat-conversation-placeholder | S1 | a New Chat conversation's docked box asked "Ask anything, or hand over a piece of work…", the greeting's question, instead of Write a message… | fe:clavia/chat/CopilotDock.tsx "placeholder={dockPlaceholder({ home, opening, placeholder })}" | code | book is right: screen.composer.box | the row names the greeting's question too | n/a |
