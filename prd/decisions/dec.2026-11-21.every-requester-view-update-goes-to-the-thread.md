---
id: dec.2026-11-21.every-requester-view-update-goes-to-the-thread
kind: decision
title: Every update the requester view shows is posted in the joined thread, one line and one sentence, with no confirm
status: agreed
---

# Every update the requester view shows is posted in the joined thread, one line and one sentence, with no confirm

## 1. Question
Does every update the requester view shows go out to the joined thread, when a status line posted by the system has nobody in front of it to see the room?

## 2. Choice

```decision
id: dec.2026-11-21.every-requester-view-update-goes-to-the-thread
question: Does every update the requester view shows go out to the joined thread, when a status line posted by the system has nobody in front of it to see the room?
options: [every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm (Nishtha Sharma's words of 2026-11-21) | only a reply legal addresses to the asker goes out, after legal sees the room and confirms; status steps stay on the requester view (Apoorva Ankit's ruling of 2026-11-19) | every update is posted in a direct message to the asker, never in a shared channel]
chosen: every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm (Nishtha Sharma's words of 2026-11-21)
reason: pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-activity-channel-every-requester-view-update-goes-out]
changes: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted, legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file, legal-activity.post-update-to-channel.r.one-line-and-one-sentence, feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread, feat.intake-channels.scope.which-replies-go-out]
may_change_if: the PM wants status steps kept off a shared channel, or a person to see the room before any update goes out
```

## 3. Why
The card answer, given on 2026-11-21, is her request's own wording. It changes Apoorva Ankit's ruling of 2026-11-19 that only a reply somebody addresses to the asker travels out to the channel (pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"), which was a scope row and never a decision page, so this page replaces no page. That ruling still holds for legal's own messages: a message from legal goes out through legal-activity.send-reply-to-channel after the room is shown, as her answer to q.legal-activity-channel-a-note-naming-the-asker-goes-out says of Message [Requester], and is not posted again as an update (legal-activity.post-update-to-channel.r.legals-own-message-goes-once). What has no confirm is the update the system posts. How a shared document's file goes is dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message.
