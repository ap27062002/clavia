---
id: dec.2026-11-29.slack-not-connected-shows-its-steps
kind: decision
title: A channel with no connection shows Not connected and its set-up steps, whatever its header switch
status: agreed
---

# A channel with no connection shows Not connected and its set-up steps, whatever its header switch

> **Replaced on 2026-12-02 by [dec.2026-12-02.plugins-under-connections](dec.2026-12-02.plugins-under-connections.md).**

## 1. Question
Atlas LB-1227 reported that opening Deployments with Slack not connected shows an empty panel: no
state and no set-up steps, because the design's header switch is off and the panel drew nothing
until it was turned on. What does a channel with no connection show?

## 2. Choice

```decision
id: dec.2026-11-29.slack-not-connected-shows-its-steps
question: What does a channel with no connection show on Deployments?
options: [the channel reads Not connected on its entry and in its panel, and Slack's set-up steps show whatever the header switch is set to; the header switch stays the only way to show a channel's set-up]
chosen: the channel reads Not connected on its entry and in its panel, and Slack's set-up steps show whatever the header switch is set to
reason: Harshal Kotti (engineering) decided it on 2026-11-29 for Atlas LB-1227: with Slack not connected the switch had nothing to turn on, so a legal admin saw no state and no way to begin, and a channel that has never been connected is the one case where the switch cannot stand for "show me the set-up"
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-29, for Atlas LB-1227
date: 2026-11-29
answers: []
changes: [legal-intake-settings.connect-slack.r.listens-only-where-connected, screen.deployments.slack-steps]
may_change_if: the PM answers q.legal-intake-settings-where-channels-are-connected or q.legal-intake-settings-channel-switch, either of which settles what the switch itself does
```

## 3. Why
Engineering's decision, not the PM's: it settles what a screen shows, and it reverses nothing a
person decided. `legal-intake-settings.connect-slack.r.listens-only-where-connected` already says
the place where a legal admin connects channels shows a channel with no connection as Not connected,
and `screen.deployments.slack-steps` already says Slack's steps are there while Slack is not
connected; the built screen did neither, so this is the code following the book (Atlas LB-1227,
engineering Harshal Kotti, 2026-11-29). The word Not connected exists in the code
(fe:clavia/settings/DeploymentsModal.tsx "state: { 'not-connected': 'Not connected', off: 'Off', live: 'Connected', paused: 'Paused', failed: 'Failed' }") and was suppressed on the entry and never
drawn in the panel.

Two-way: a screen's own state is a display choice, and the switch's own behaviour stays open with
the PM as q.legal-intake-settings-channel-switch. What the switch does while a channel has a record,
turned off, is unchanged: a turned-off channel still shows nothing below its head until it is turned
back on.
