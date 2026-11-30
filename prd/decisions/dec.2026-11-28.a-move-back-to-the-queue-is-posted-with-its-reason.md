---
id: dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason
kind: decision
title: A move back to New or Intake is posted in the Slack thread, and a reason given with a move goes on the same line
status: agreed
---

# A move back to New or Intake is posted in the Slack thread, and a reason given with a move goes on the same line

## 1. Question
When legal moves a request back to New or Intake, is anything posted in its Slack thread, and does a reason given with a move go out with it?

## 2. Choice

```decision
id: dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason
question: When legal moves a request back to New or Intake, is anything posted in its Slack thread, and does a reason given with a move go out with it?
options: [yes: the thread gets RQ-<n> is back in the queue., and a reason given with any move goes on the same line | nothing is posted for a move back, and a reason stays in the app]
chosen: yes: the thread gets RQ-<n> is back in the queue., and a reason given with any move goes on the same line
reason: pm:request-2026-11-28-slack-message-formats.md "A reason given with the move goes on the same line. This is new."
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: []
changes: [legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason]
may_change_if: the PM wants a move back, or its reason, kept inside legal
```

## 3. Why
She gave this in her list of changes, whose words she put into the book
(pm:request-2026-11-28-slack-message-formats.md "This is new; B1 doesn't cover moving back."). Her
2026-11-21 rule posts what the requester view shows. The book does not say the requester view shows
a move back to New or Intake, or a reason given with a move; this decision posts both in Slack
anyway. Whether the requester view should show them too is not said. Mail is not changed; Teams
follows since 2026-11-30 (dec.2026-11-30.teams-follows-every-slack-change).
