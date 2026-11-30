---
slice: slice.lb-1148-newest-reply-only-follow-ups
bug: bug.a-press-under-an-older-reply-was-said-to-start-a-second-reply
finder: finder-screen-lb1148
angle: by reachable screen
kind_of_miss: "a rule written from code no screen reaches says what that code does, and the screen a person does reach does the opposite"
---

| place | why it may be the same miss |
|---|---|
| chat-thread.ask.r.the-pace-is-a-display-decision | the rule is written from the store's own planner's timers (`PACE`, `turn.steps.forEach`), and the reply a person reaches in New Chat is the copilot's, whose steps arrive on its own clock; the rule is `unknown` on q.chat-ask-no-screen-reaches-the-chat-store-flows, so the book says nothing about the pace a person actually sees |
| chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches | the rule is about the store's written planner (`planTurn`), and the reachable chat's reply is the agent's, which matches no written plan; the rule is `unknown` on the same question |
| chat-thread.ask.r.the-trace-is-written-into-the-code | the rule says the store's reply writes its trace into the code, and the trace a person sees under a New Chat reply comes from the agent's run; `unknown` on the same question |
| chat-thread.ask.r.the-fallback-says-it-found-nothing | the rule says what the store's reply says when nothing matched, and the reachable chat's reply is the agent's own words; `unknown` on the same question |
| chat-thread.r.meta-is-the-word-now-for-ever | the rule says the store's conversation keeps the word `now` where a time would go, and the rail's History lists only the agent's conversations, so no person reads that word; `unknown` on the same question |
