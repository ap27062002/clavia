---
id: dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no
kind: decision
title: In Slack, the person confirms by typing yes or no in the thread, with no Raise request or Not now button
status: agreed
---

# In Slack, the person confirms by typing yes or no in the thread, with no Raise request or Not now button

## 1. Question
How does the person who asked confirm, in Slack, what Clavia will raise?

## 2. Choice

```decision
id: dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no
question: How does the person who asked confirm, in Slack, what Clavia will raise?
options: [Clavia says in plain words what it will raise and asks for a yes or no, which the person types in the thread; a yes from the person who asked raises it and a no raises nothing; there are no buttons | Raise request and Not now buttons on the confirm]
chosen: Clavia says in plain words what it will raise and asks for a yes or no, which the person types in the thread; a yes from the person who asked raises it and a no raises nothing; there are no buttons
reason: pm:request-2026-11-28-slack-message-formats.md "For other things like confirmation just ask for yes or no which a user can type."
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: []
changes: [legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no, legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details]
may_change_if: the PM wants confirm buttons back
```

## 3. Why
Nishtha Sharma said it in chat on 2026-11-28, with the confirm among the messages that lose their box
(dec.2026-11-28.four-slack-messages-are-plain). It replaces, in Slack, the Raise request and Not now
buttons the book took from the prototype. Who may confirm is unchanged: only the person who asked
(legal-request.raise-from-channel.r.who-may-let-it-stand). The Teams confirm card kept its buttons here,
and lost them on 2026-11-30 (dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no); mail was already a typed yes. A reply that is neither a clear yes nor a clear no is asked as
q.legal-request-channel-a-reply-that-is-neither-yes-nor-no.
