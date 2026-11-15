---
finder: code
slice: slice.chat-thread-ask-skill-library
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | One composer file serves New Chat and the Projects ask box | The change must reach only the box where Clavia's agent answers; the Projects box mounts the same file with no agent | fe:clavia/chat/Composer.tsx "const cp = !!copilot" |
| code.2 | The message is sent through the copilot's public send, which names no skill | Whether a skill id rides with sendMessage is unproven; it must be shown by one real call before the build is called done | fe:clavia/chat/CopilotDock.tsx "sendMessage({ message: text.trim()" |
| code.3 | The list is a fixed array today | The menu, its narrowing, its keys and its card must be built over a list that loads, is empty or fails | fe:clavia/chat/Composer.tsx "const SKILLS = ['Contract review'" |
