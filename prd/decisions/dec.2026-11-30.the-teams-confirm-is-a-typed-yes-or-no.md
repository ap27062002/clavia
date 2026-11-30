---
id: dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no
kind: decision
title: In Teams, the confirm is a plain message answered with a typed yes or no, with no Raise request or Not now
status: agreed
---

# In Teams, the confirm is a plain message answered with a typed yes or no, with no Raise request or Not now

## 1. Question
How does the person who asked confirm, in Teams, what Clavia will raise?

## 2. Choice

```decision
id: dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no
question: How does the person who asked confirm, in Teams, what Clavia will raise?
options: [as in Slack: one plain message saying what Clavia will raise, answered with a typed yes or no; no Raise request or Not now | a card with Raise request and Not now]
chosen: as in Slack: one plain message saying what Clavia will raise, answered with a typed yes or no; no Raise request or Not now
reason: pm:request-2026-11-30-teams-message-boxes.md "We only want to the box for the messages like be defined in slack"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-30
answers: []
changes: [legal-request.raise-from-channel.r.the-teams-confirm-card, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no, legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no]
may_change_if: the PM wants the Teams confirm card back
```

## 3. Why
Nishtha Sharma said on 2026-11-30 that Teams boxes only what Slack boxes
(dec.2026-11-30.teams-boxes-only-what-slack-boxes). Slack's confirm is a plain message with a typed
yes or no (dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no), so Teams' is too, for a request
and for a question Clavia cannot answer. Who may say yes, a second yes, a reply that is neither yes
nor no (dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again) and the reply to a no hold
in Teams as in Slack.
