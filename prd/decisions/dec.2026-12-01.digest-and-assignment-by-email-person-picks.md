---
id: dec.2026-12-01.digest-and-assignment-by-email-person-picks
kind: decision
title: The daily digest and the assignment message also go by email, and each person picks Slack and Teams or email for each
status: agreed
---

# The daily digest and the assignment message also go by email, and each person picks Slack and Teams or email for each

> **Replaced on 2026-12-02 by [dec.2026-12-02.one-notification-switch-per-plugin-kind](dec.2026-12-02.one-notification-switch-per-plugin-kind.md).**

## 1. Question
When the daily digest and the assignment message also go by email, who gets which channel?

## 2. Choice

```decision
id: dec.2026-12-01.digest-and-assignment-by-email-person-picks
question: When the daily digest and the assignment message also go by email, who gets which channel?
options: [Person picks per channel: a switch for Slack and Teams and a switch for email for each message, email on by default only for people Clavia cannot find in Slack or Teams | email to everyone as well as Slack and Teams | email only to people Clavia cannot find in Slack or Teams, with no switch]
chosen: Person picks per channel: a switch for Slack and Teams and a switch for email for each message, email on by default only for people Clavia cannot find in Slack or Teams
reason: pm:request-2026-12-01-digest-and-assignment-by-email.md "Person picks per channel (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: []
changes: [ai-agent-user-setting.f.digest-in-slack-and-teams, ai-agent-user-setting.f.digest-by-email, ai-agent-user-setting.f.assignment-in-slack-and-teams, ai-agent-user-setting.f.assignment-by-email, ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message, legal-request.send-daily-digest.r.when-both-are-connected, legal-request.send-daily-digest.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.only-while-the-message-is-on, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.when-both-are-connected, legal-activity.tell-the-assignee.r.no-slack-or-teams-match, feat.intake-channels.scope.assignment-message, feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.digest-time]
may_change_if: the PM wants email for everyone, or no switch for email
```

## 3. Why
Her ask of 2026-12-01 put both messages in Outlook and Gmail too, and on a card she took the
recommended option. Four switches a person are stored and real people get the messages, which makes
it one-way. Defaults until a person sets a switch: Slack and Teams yes; email yes only for a person
Clavia fails to match in Slack or Teams, judged anew for each message. Nothing is built, so no stored
switch exists yet.
