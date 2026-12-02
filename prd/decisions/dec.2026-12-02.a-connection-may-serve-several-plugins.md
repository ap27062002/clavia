---
id: dec.2026-12-02.a-connection-may-serve-several-plugins
kind: decision
title: One connection may be picked by more than one live plugin, and then Clavia answers twice
status: agreed
---

# One connection may be picked by more than one live plugin, and then Clavia answers twice

## 1. Question
What happens when two live plugins use the same Slack bot or the same mailbox, so Clavia hears and answers every message twice?

## 2. Choice

```decision
id: dec.2026-12-02.a-connection-may-serve-several-plugins
question: What happens when two live plugins use the same Slack bot or the same mailbox, so Clavia hears and answers every message twice?
options: [refuse a connection another live plugin uses | Allow it]
chosen: Allow it
reason: pm:request-2026-12-02-settings-plugins.md "Allow it"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: [q.legal-intake-settings-one-deployment-per-channel]
changes: [legal-plugin.r.a-connection-may-serve-several, legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox]
may_change_if: people get two replies and complain
```

## 3. Why
Nishtha Sharma picked this, not the recommended option, on 2026-12-02. The cost, plainly: on a
workspace or mailbox two live plugins share, every ask gets two replies and may raise two requests,
and Clavia does not warn the admin. It is the admin's call. Real people get the doubled messages, so
it is one-way.
