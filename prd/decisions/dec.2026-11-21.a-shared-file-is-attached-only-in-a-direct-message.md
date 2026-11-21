---
id: dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message
kind: decision
title: A shared document's file is attached only in the asker's direct message with Clavia; in a channel, a line and a link
status: agreed
---

# A shared document's file is attached only in the asker's direct message with Clavia; in a channel, a line and a link

## 1. Question
Is the file of a document or version legal shares posted into the joined thread when that thread is in a deal channel, where people outside the deal team can open it?

## 2. Choice

```decision
id: dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message
question: Is the file of a document or version legal shares posted into the joined thread when that thread is in a deal channel, where people outside the deal team can open it?
options: [yes: the file is attached, wherever the thread is (Nishtha Sharma's words of 2026-11-21) | only a line and a link to the requester view, so the file is opened only by people the page lets in | the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link]
chosen: the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link
reason: pm:answers.md "the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-activity-channel-a-shared-file-posted-into-a-channel]
changes: [legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file, feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread]
may_change_if: the PM wants the file in a channel too, or never in Slack at all
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21, choosing the third option over her own request's words (with the file attached) that were the recommended one. It narrows dec.2026-11-21.every-requester-view-update-goes-to-the-thread for one kind of update: in a channel the file does not go, so nobody in the room who is outside the deal team can open it from Slack. The link is the request's own link to its requester view, the one link a reply may hold (dec.2026-11-21.what-a-channel-reply-must-not-hold). Whether that link is a plain link or a button, beside the request-created message being the only message with an action, is q.legal-activity-channel-is-the-update-link-an-action.
