---
id: dec.2026-12-02.one-notification-switch-per-plugin-kind
kind: decision
title: One notification switch per plugin kind, email off at the start, emails from the oldest live mailbox
status: agreed
---

# One notification switch per plugin kind, email off at the start, emails from the oldest live mailbox

## 1. Question
Does one switch per plugin (Slack, Microsoft Teams, Gmail, Outlook) for each message, email off by default for everyone, win over the 2026-12-01 Slack and Teams switch and email switch with the email fallback? And with several plugins of a kind, what rows does a person see, and which mailbox sends?

## 2. Choice

```decision
id: dec.2026-12-02.one-notification-switch-per-plugin-kind
question: Does one switch per plugin (Slack, Microsoft Teams, Gmail, Outlook) for each message, email off by default for everyone, win over the 2026-12-01 Slack and Teams switch and email switch with the email fallback? And with several plugins of a kind, what rows does a person see, and which mailbox sends?
options: [Yes, per plugin, email off; one row per kind, a kind on while any of it is live, emails from the oldest live mailbox of the kind, one from each of Gmail and Outlook | No, keep the 2026-12-01 switches]
chosen: Yes, per plugin, email off; one row per kind, a kind on while any of it is live, emails from the oldest live mailbox of the kind, one from each of Gmail and Outlook
reason: pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: [q.legal-activity-assignment-and-digest-email-which-mailbox]
changes: [ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind, ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin, ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, ai-agent-user-setting.set-digest-time.r.saves-on-change, ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message, legal-request.send-daily-digest.r.when-both-are-connected, legal-request.send-daily-digest.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.only-while-the-message-is-on, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.which-mailbox-sends, legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook]
replaces: [dec.2026-12-01.digest-and-assignment-by-email-person-picks]
may_change_if: the PM wants email on for people Clavia cannot find in Slack or Teams again
```

## 3. Why
Nishtha Sharma picked the recommended option on two cards on 2026-12-02: per plugin with email off,
and One row per kind (pm:request-2026-12-02-settings-plugins.md "One row per kind (Recommended)").
It replaces her own 2026-12-01 choice (dec.2026-12-01.digest-and-assignment-by-email-person-picks):
someone not found in chat is sent nothing at all until they switch an email kind on themselves.
It stores four switch rows a person and sends messages to real people, so it is one-way. Nothing is
built, so nobody holds a stored switch yet.
