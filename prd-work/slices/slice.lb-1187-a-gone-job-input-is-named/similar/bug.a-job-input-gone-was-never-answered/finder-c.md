---
slice: slice.lb-1187-a-gone-job-input-is-named
bug: bug.a-job-input-gone-was-never-answered
finder: finder-code-lb1187
angle: by code
kind_of_miss: a case row answers a real case by pointing at one shared question, and the shared question stays open so the case is answered on paper and by nothing else
---

# Hard places for bug.a-job-input-gone-was-never-answered, by code

I walked the code roots the inventory names for the chat jobs: the Clavia agent's instructions
(`backend/entities/ai_agent/clavia_agent_2919.json`), the chat composer and its chips
(`app/src/clavia/chat/Composer.tsx`, `app/src/clavia/assistant/AskAboutRequest.tsx`), and the
automations the inventory lists for the chat flows. None of them runs a chat job, so there is no
code shape to match for a chip whose target is gone; the miss is a book case row resting on an open
question, and it shows the same way wherever a job's chip names a thing that can go.

| place | why it may be the same miss |
|---|---|
| chat-thread.attach-context.k.deleted-link | the composer's chip row says "a document deleted after it was attached is the send's problem", and the send has no rule for it: the case is passed down to a row that names nothing (`fe:clavia/chat/Composer.tsx "onAttach"` is the only chip writer, and it checks no target) |
| chat-thread.tag-in-an-ask.k.deleted-link | the tag row likewise passes the case to "the send's", which no rule answers |
| chat-thread.redline-against-a-playbook.k.empty-input | the row points at the no-playbook rule, and the question behind it (q.chat-thread-redline-against-a-playbook-no-contract-sent) is still open, so the case is answered by a rule that itself waits on an open question |
| chat-thread.redline-against-a-playbook.k.who-may | the row points at q.chat-thread-who-may-run-a-job, which is open and named by 33 case rows, so every job's who-may case is answered on paper |
| chat-thread.redline-against-a-playbook.k.server-check | the row points at q.chat-thread-a-job-checks-who-may-on-the-server, which is open and named by 30 case rows |
| chat-thread.build-a-deal-review-pack.k.outside | the row points at q.chat-thread-a-job-email-is-really-sent, which is open for 8 rows |
| chat-turn.switch-on-the-email-tool.k.outside-must-not-hold | the row points at q.chat-thread-what-a-job-sends-out-must-not-hold, which is open for 11 rows |
| chat-turn.build-a-table.k.empty-input | the row points at q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, which is open for 4 rows |