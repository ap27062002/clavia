---
slice: slice.lb-1759-prompt-window-write-with-ai-animation
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.prompt-window-shows-nothing-while-the-ai-works | S1 | Pressing Write with AI in the New prompt / Edit prompt window made the AI think and the box showed only the word Rewriting: no sweep along the foot of the box, no shimmer on the prompt's words, and no wash when the written prompt landed, though the chat box shows all three for the same rewrite (Atlas LB-1759) | fe:clavia/chat/prompts/PromptEditor.tsx "readOnly={ai.working}" | code | book is right: chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | n/a | n/a |
