---
id: dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off
kind: decision
title: The daily digest, with its time, and the assignment message are each a switch, on until the person turns it off
status: agreed
---

# The daily digest, with its time, and the assignment message are each a switch, on until the person turns it off

> **Replaced in part on 2026-12-02 by [dec.2026-12-02.one-notification-switch-per-plugin-kind](dec.2026-12-02.one-notification-switch-per-plugin-kind.md).**

## 1. Question
Which notifications may a person switch, and does each start on or off?

## 2. Choice

```decision
id: dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off
question: Which notifications can a person turn on or off, and is each on or off before they touch it?
options: [the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off | the daily digest only, on until turned off; the assignment message always goes | the daily digest and the assignment message, both switchable, both off until the person turns one on]
chosen: the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off
reason: Nishtha Sharma on a card, 2026-11-27, pm:answers.md "the daily digest (with its time) and the assignment message, both switchable, both on until the person turns one off"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-27
answers: [q.ai-agent-user-setting-which-notifications-a-person-sets]
changes: [ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, legal-request.send-daily-digest.r.who-gets-a-digest, legal-activity.tell-the-assignee.r.a-new-assignee-gets-a-direct-message, legal-activity.tell-the-assignee.r.only-while-the-message-is-on]
may_change_if: the PM adds another notification to the settings
```

## 3. Why
The PM picked the recommended option on a card (pm:answers.md "both switchable, both on until the person turns one off"). One-way, because it decides which real people get messages.
