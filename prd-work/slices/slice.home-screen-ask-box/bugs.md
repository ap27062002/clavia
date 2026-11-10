---
id: bugs.home-screen-ask-box
slice: slice.home-screen-ask-box
---

# Bugs found during slice.home-screen-ask-box

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.home-box-is-build-with-ai-box | S1 | New Chat's opening box wore Build with AI's box (24px corners, a shadow, 15px text, no model picker, no send arrow), not the reference's Home box | fe:clavia/chat/CopilotDock.tsx "the model picker and a send arrow that stays on the right" | code | book is right: screen.home-screen.send | n/a | n/a |
