---
id: dec.2026-11-27.the-digest-time-is-set-on-clavias-settings
kind: decision
title: A person sets their daily digest on Clavia's Settings, one place for Slack and Teams, and nothing per-person is set in Teams
status: agreed
---

# A person sets their daily digest on Clavia's Settings, one place for Slack and Teams, and nothing per-person is set in Teams

## 1. Question
Where does a person pick their digest time? Your Teams request of 2026-11-25 put "Per-person notification settings in Teams" out of this version, and the prototypes put a digest-time picker in Teams as well as in Slack.

## 2. Choice

```decision
id: dec.2026-11-27.the-digest-time-is-set-on-clavias-settings
question: Where does a person pick their digest time? Your Teams request of 2026-11-25 put "Per-person notification settings in Teams" out of this version, and the prototypes put a digest-time picker in Teams as well as in Slack.
options: [in Slack on Clavia's Home tab and in Teams in Clavia's own settings, as the prototypes show, with one time for both; this lets one per-person setting into Teams and the rest of the notification settings stay out | in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams | in Slack only, and a Teams user keeps the default time]
chosen: in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams
reason: Nishtha Sharma on a card, 2026-11-27, pm:answers.md "in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-27
answers: [q.ai-agent-user-setting-where-the-digest-time-is-picked]
changes: [ai-agent-user-setting.set-digest-time.r.where-it-is-picked, ai-agent-user-setting.set-digest-time, feat.intake-channels.step.pick-the-digest-time]
may_change_if: the PM lets per-person settings into Slack or Teams
```

## 3. Why
Nishtha Sharma answered q.ai-agent-user-setting-where-the-digest-time-is-picked on a card on 2026-11-27, for the PM team, not taking the recommended option. With it, the Teams scope row feat.intake-channels.scope.teams-not-in-this-version is unchanged, and neither prototype picker is taken. The action now starts from a control on Clavia's Settings (screen.settings.notifications-digest). It is one-way: messages sent to real people, and where each person controls them.
