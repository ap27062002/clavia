---
id: dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out
kind: decision
title: A sender with no user gets the request-created message with no link
status: agreed
---

# A sender with no user gets the request-created message with no link

## 1. Question
The request-created message links to the requester view, which a sender the workspace has no user for cannot open. What does that sender get?

## 2. Choice

```decision
id: dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out
question: The request-created message links to the requester view, which a sender the workspace has no user for cannot open. What does that sender get?
options: [the same message with the link; the page refuses them as it refuses anybody it does not let in, and every update reaches them in the thread | the message with no link for them | a link that opens a read-only page for that sender alone]
chosen: the message with no link for them
reason: pm:answers.md "the message with no link for them"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-request-channel-a-link-the-asker-cannot-open]
changes: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open]
may_change_if: the PM wants every sender shown the link
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21, choosing the second option over the recommended one. A sender with no user is never shown a link that would only refuse them; they keep hearing of the request in the joined thread.
