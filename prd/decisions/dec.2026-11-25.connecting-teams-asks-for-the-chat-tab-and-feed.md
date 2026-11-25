---
id: dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed
kind: decision
title: Connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in Legal requests, files and the Activity feed, and nothing more
status: agreed
---

# Connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in Legal requests, files and the Activity feed, and nothing more

## 1. Question
Connecting Teams today asks only for what a mention needs. May connecting Teams also ask for what the 1:1 chat, the Request legal tab and its form, the pinned post, files in replies and the Activity feed need?

## 2. Choice

```decision
id: dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed
question: May connecting Teams also ask for what the 1:1 chat, the Request legal tab and its form, the pinned post, files in replies and the Activity feed need?
options: [yes: connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more | yes, but the Activity feed is left out until an admin turns it on | no: Teams keeps only the mention, and the new ways in wait]
chosen: yes: connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more
reason: pm:answers.md "connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-25
answers: [q.legal-intake-settings-the-teams-grant-for-the-chat-tab-and-feed]
changes: [legal-intake-settings.connect-teams.r.the-grant-for-the-chat-tab-and-feed, feat.intake-channels.scope.the-three-in-teams]
may_change_if: the PM wants a part of the grant, such as the Activity feed, left to an admin to turn on
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-25. It widens what a mention needed
(legal-intake-settings.connect-teams.r.what-the-app-may-read) as the Slack form widened Slack's grant
(dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant), and stops there.

Narrowed the same day by dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab: with the Request legal tab and its pinned post taken out, connecting Teams asks for no tab and no pinning; reading and replying in legal's own Teams channel stay.
