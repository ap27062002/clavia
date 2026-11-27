---
id: dec.2026-11-27.anyone-signed-in-has-notification-settings
kind: decision
title: Anyone signed in, a Non-Legal person too, has the notification settings on Clavia's Settings
status: agreed
---

# Anyone signed in, a Non-Legal person too, has the notification settings on Clavia's Settings

## 1. Question
Who has the notification settings?

## 2. Choice

```decision
id: dec.2026-11-27.anyone-signed-in-has-notification-settings
question: Who has the notification settings on Clavia's Settings?
options: [anyone on the Legal side (lawyers and legal admins) | anyone signed in, a Non-Legal person too | legal admins only]
chosen: anyone signed in, a Non-Legal person too
reason: Nishtha Sharma on a card, 2026-11-27, pm:answers.md "anyone signed in, a Non-Legal person too"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-27
answers: [q.ai-agent-user-setting-who-has-notification-settings]
changes: [ai-agent-user-setting.set-digest-time.r.who-has-notification-settings, legal-request.send-daily-digest.r.who-gets-a-digest]
may_change_if: a Non-Legal person may one day be assigned requests, or the PM limits the settings to the Legal side
```

## 3. Why
The PM picked the option that was not recommended (pm:answers.md "anyone signed in, a Non-Legal person too"). The cost she accepted is on ai-agent-user-setting.set-digest-time.r.who-has-notification-settings: a Non-Legal person's daily digest will report an empty list until they switch it off. One-way, because it decides who holds a setting and which real people get messages.
