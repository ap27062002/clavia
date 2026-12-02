---
slice: slice.lb-1148-newest-reply-only-follow-ups
bug: bug.a-press-under-an-older-reply-was-said-to-start-a-second-reply
finder: finder-step-lb1148
angle: by step kind
kind_of_miss: "a rule written from code no screen reaches says what that code does, and the screen a person does reach does the opposite"
---

| place | why it may be the same miss |
|---|---|
| chat-thread.ask.r.a-project-or-template-conversation-has-no-flow | the step kind is "say what a conversation of the store does with a message": the rule is written from the store's dispatch by handle prefix, and the conversations a person reaches (New Chat, a template's chat, a playbook's chat) each run other code; `unknown` on q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.the-intake-flow-renames-the-conversation | the step kind is "say what the store's intake flow writes onto the conversation": the flow runs only in an `rq-ses-` conversation, and nothing hands one out since LB-99, so the rule describes a path no person walks; `unknown` on the same question |
| chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead | the step kind is "say what the store's reply does when a suggestion names a request": the reachable chat's suggestions are the agent's own, and the rule is `unknown` on the same question |
| chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever | the step kind is "say what the store's playbook turn does when the playbook is gone": the playbook's chat is the agent's, and the rule is `unknown` on the same question |
| chat-thread.ask.r.one-typed-message-at-a-time | the step kind is "say what the box does on a busy press": it was written from the chat screen's own box and the dock, and the dock's own code disagreed until LB-1173 brought it into line — the same shape of miss, caught by a ticket rather than by the book |
