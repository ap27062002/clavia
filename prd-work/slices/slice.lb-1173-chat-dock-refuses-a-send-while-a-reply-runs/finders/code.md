---
finder: code
slice: slice.lb-1173-chat-dock-refuses-a-send-while-a-reply-runs
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The dock's `onSend` already returned `false` on a busy reply, so the empty box a person saw came from the box's own send path, not from the dock's return: a fix that only adds the toast leaves the card and no-panel cases sending. | This change touches the one branch that decides whether the press goes on, so the card and no-panel cases must be refused there too or the box still empties. | fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false" |
| code.2 | The dock's busy check reads `isGenerating` from `useCopilotStatus()`, while the chat screen's own box reads `busy` from the thread's messages; the two boxes are separate code paths, so the toast cannot be shared as a call and the words must be one constant. | A second copy of the sentence drifts the first time either box is reworded. | fe:clavia/chat/ThreadScreen.tsx "const busy = thread.messages.some((m)" |
| code.3 | The question card is detected by a DOM query (`querySelector(PANEL)`) and the `asked` flag is set from the same observer that hides the dock, so a press arriving in the same frame as the card's mount can read the old value. | The refusal is a render-time read of state the observer updates, so the ordering matters for the card case. | fe:clavia/chat/CopilotDock.tsx "const asking = (chat: HTMLElement)" |
