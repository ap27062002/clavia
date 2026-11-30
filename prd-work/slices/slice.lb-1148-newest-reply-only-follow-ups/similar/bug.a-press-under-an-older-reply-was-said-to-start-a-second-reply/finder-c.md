---
slice: slice.lb-1148-newest-reply-only-follow-ups
bug: bug.a-press-under-an-older-reply-was-said-to-start-a-second-reply
finder: finder-code-lb1148
angle: by code
kind_of_miss: "a rule written from code no screen reaches says what that code does, and the screen a person does reach does the opposite"
---

| place | why it may be the same miss |
|---|---|
| chat-thread.ask.r.the-pace-is-a-display-decision | fe:clavia/chat/chatStore.ts "lead: 1400, // before the first call goes out" — the rule's numbers are the store's own `PACE`, and the reply a person reads in New Chat is drawn by the copilot, whose steps arrive on its own clock; no rule names that clock |
| chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches | fe:clavia/chat/planner.ts "suggest: ['Draft the reply to Dana on the cap', 'What would we give on termination?']" — the rule is about `planTurn`'s written plans, and the reachable chat's reply comes from the agent, which reads no plan |
| chat-thread.ask.r.the-trace-is-written-into-the-code | fe:clavia/chat/chatStore.ts "const turn = planTurn(prompt)" — the rule says the store's reply writes its trace into the code, and the trace a person sees under a New Chat reply is the agent's own run |
| chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever | fe:clavia/chat/chatStore.ts "run(id, text)" — the store's playbook turn is reached only by a `pb-ses-` address, and a playbook's chat is drawn by the agent's own thread, so the rule describes a path no person walks |
| chat-thread.ask.r.one-typed-message-at-a-time | fe:clavia/chat/CopilotDock.tsx "const refusal = sendRefusal({ generating: isGenerating" — the rule was written from the chat screen's own box, and the dock under a chat refused in silence until LB-1173; the book's words and the code a person met disagreed in the same way |
