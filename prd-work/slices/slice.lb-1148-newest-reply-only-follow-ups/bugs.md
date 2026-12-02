---
slice: slice.lb-1148-newest-reply-only-follow-ups
kind: bugs
---

# Bugs: slice.lb-1148-newest-reply-only-follow-ups

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-press-under-an-older-reply-was-said-to-start-a-second-reply | S1 | The book's rule `chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs` said a press under an older reply is taken, sent as the next message and starts a second reply, and had been `unknown` since 2026-11-20 waiting on q.chat-ask-no-screen-reaches-the-chat-store-flows — while the chat a person reaches loses the older reply's follow-ups when the next message is sent, which is what the automated QA run of 2026-11-28 saw (1 Suggestions list before the send, 0 a second after it). Atlas LB-1148 was filed as an "Ask PM" on that contradiction; engineering decided on 2026-11-29 (Harshal Kotti) that only the newest reply shows follow-ups and they go when the next message is sent, no code change | fe:clavia/chat/ThreadScreen.tsx "{m.suggest?.length && !suggestUsed ? (" | book | write-prd action-page-writer: it wrote the rule from the store's own reply, whose code keeps each reply's set and draws it, and left the rule `unknown` on a question about screens; the reachable chat's own reply does the opposite, and nothing in the rule said which of the two a person sees, so the book's words contradicted the screen the ticket was filed from | chg.2026-11-29.lb-1148-newest-reply-only-follow-ups | proof.the-newest-replys-follow-ups-go-when-the-next-message-is-sent |

Kind of miss: a rule written from code no screen reaches says what that code does, and the screen a
person does reach does the opposite — the rule stays `unknown` on a question about screens instead of
saying which of the two the person sees.
