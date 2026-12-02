---
finder: code
slice: slice.lb-1148-newest-reply-only-follow-ups
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | two replies draw their Suggestions sets, and only the one a person reaches behaves as the decision says | the store's own reply keeps a `suggestUsed` flag per reply and draws `{m.suggest?.length && !suggestUsed ? (` for every reply that still holds a set, so an older reply keeps its chips until one of them is pressed; the copilot's own chat (New Chat, and a conversation opened from History) is the one the QA run of 2026-11-28 read, and it showed one Suggestions list before the send and none a second after it. A build that reads the store's reply alone would take the book's new words for the old behaviour | fe:clavia/chat/ThreadScreen.tsx "{m.suggest?.length && !suggestUsed ? (" and fe:clavia/chat/ThreadScreen.tsx "setSuggestUsed(true)" |
| code.2 | nothing in the store clears an older reply's set when a new message is sent | `ask` appends the person's message and runs the reply; `run` adds an empty bot turn and fills it on its own timers, and neither walks the earlier turns to drop a set. So the decided words are a target for that conversation, not a description of it | fe:clavia/chat/chatStore.ts "ask: (threadId, text) => {" and fe:clavia/chat/chatStore.ts "const turn = planTurn(prompt)" |
| code.3 | a press under any reply is taken, with no refusal on the path | the press calls `onAsk`, which for a store conversation runs `if (thread) ask(thread.id, t)`; the only refusal lives in the box's own `onSend` (CopilotDock's `sendRefusal`), so the suggestion path never meets it | fe:clavia/chat/ThreadScreen.tsx "if (thread) ask(thread.id, t)" and fe:clavia/chat/CopilotDock.tsx "const refusal = sendRefusal({ generating: isGenerating" |
| code.4 | no screen reaches the store's conversation, so nothing a person can do shows this code | the store's reply is drawn only at `/chat/<handle>`, which no shown control makes: New Chat and History draw the copilot's chat, and the templates' chats draw their own. The decision's words are the target for a conversation nothing reaches this phase | fe:clavia/chat/ThreadScreen.tsx "const open = /^open (rq-" and fe:clavia/chat/chatStore.ts "run(id, text)" |
