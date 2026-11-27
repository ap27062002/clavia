---
id: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
kind: decision
title: A request started in a channel and finished on the form answers in that channel thread and stays joined to it, in Slack and Teams
status: agreed
---

# A request started in a channel and finished on the form answers in that channel thread and stays joined to it, in Slack and Teams

## 1. Question
When a person starts a request in a channel thread and then fills in the form from Clavia's two options, where do its request-created message, later updates, legal's messages and the person's replies go: that channel thread, or the person's direct message (Slack) or 1:1 chat (Teams) with Clavia?

## 2. Choice

```decision
id: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
question: Where does a request started in a channel thread and finished on the form get its request-created message, and which conversation stays joined to it?
options: [that channel thread, for the request-created message and for every later update, legal's messages and the person's replies; only a request made straight from the form, with no channel message to start from, uses the person's direct message or 1:1 chat with Clavia | the person's direct message or 1:1 chat with Clavia, for every form request, as on 2026-11-21 and in the Teams request | the request-created message in the channel thread, and everything after it in the direct message or 1:1 chat]
chosen: that channel thread, for the request-created message and for every later update, legal's messages and the person's replies; only a request made straight from the form, with no channel message to start from, uses the person's direct message or 1:1 chat with Clavia
reason: pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form" · pm:request-2026-11-25-form-from-a-channel.md "only a request made straight from the form, with no channel message to start from, gets it in the person's direct message with Clavia." · pm:request-2026-11-25-form-from-a-channel.md "Channel thread too"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-25
answers: []
changes: [legal-request.post-request-created-message.r.where-it-goes, legal-request.post-request-created-message.r.where-the-teams-card-goes, legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm, legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat, legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form, legal-request.offer-two-ways-to-ask.r.the-same-two-ways-in-teams, legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way, legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams, feat.intake-channels.scope.the-request-created-message, feat.intake-channels.scope.teams-request-created-card, feat.intake-channels.scope.teams-tagging-the-requester]
may_change_if: the PM wants form requests kept out of busy channels
```

## 3. Why
Nishtha Sharma asked for this herself in chat on 2026-11-25, for Slack and Teams
(prd-work/pm/request-2026-11-25-form-from-a-channel.md), and chose "Channel thread too" for what
follows the request-created message. It narrows her own earlier rule, written from her request of
2026-11-21 (pm:request-2026-11-21-slack-form-and-updates.md) and her Teams request of 2026-11-25,
which sent every form request to the person's direct message or 1:1 chat with Clavia. That rule lived
on rule pages under dec.2026-10-27.pm-is-the-reference and on no decision page, so this page replaces
no page. Where the messages go is a message to real people, so it is a one-way door, decided by her.

A request made straight from the form, with no channel message to start from (Slack's create
shortcut, Teams' Request legal tab or its pinned post), still answers in the person's direct message
or 1:1 chat with Clavia. A form opened from the two options in a direct message or 1:1 chat with
Clavia answers in that same conversation, as it is the thread it started in.
