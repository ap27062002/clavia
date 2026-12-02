---
id: dec.2026-11-28.someone-else-in-the-thread-is-always-added
kind: decision
title: Somebody other than the requester who replies in the thread is always added to the request, and gets a note only they see
status: agreed
---

# Somebody other than the requester who replies in the thread is always added to the request, and gets a note only they see

## 1. Question
Somebody other than the requester writes in a request's joined Slack thread. Is their reply added to the request, or offered to the deal team first?

## 2. Choice

```decision
id: dec.2026-11-28.someone-else-in-the-thread-is-always-added
question: Somebody other than the requester writes in a request's joined Slack thread. Is their reply added to the request, or offered to the deal team first?
options: [Always added, as the doc shows: the reply is added to the request as coming from them, and they get the note only they see | Offered to the deal team, as you ruled on 2026-11-21]
chosen: Always added, as the doc shows: the reply is added to the request as coming from them, and they get the note only they see
reason: pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: [q.legal-activity-channel-someone-else-replies-in-the-thread]
replaces: [dec.2026-11-21.another-writer-is-offered-to-the-deal-team, dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up, dec.2026-11-21.the-deal-team-pop-up-goes-to-legal-and-the-deal-team]
changes: [legal-activity.take-channel-reply.r.someone-else-is-always-added, legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up, legal-activity.take-channel-reply.r.where-the-pop-up-shows, legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added, feat.intake-channels.scope.the-requester-answers-in-the-thread]
may_change_if: the PM wants only the requester and the deal team heard in the thread again
```

## 3. Why
Nishtha Sharma picked it on a card on 2026-11-28, following the Slack doc she named that day
(proto:slack-v3/message-formats.md "Someone else replied").
It takes back her 2026-11-21 ruling that a writer off the deal team is offered to it by a pop-up,
and with it the two rulings on who sees that pop-up and where. There is no pop-up any more. The
requester does not change, and nobody is added to the deal team. Their reply comes in under their
own name, as any line does; who they are, when no app user has their address, is matched as any
sender is (legal-request.match-channel-sender). Whether they also get the status when they ask for an
update was asked as q.legal-request-channel-someone-else-asks-for-an-update, and is
dec.2026-11-28.anybody-in-the-thread-gets-the-status-line.
