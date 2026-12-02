---
id: dec.2026-12-02.only-a-legal-admin-acts-on-plugins
kind: decision
title: Every plugin action is checked on the server, only a legal admin may do it, and the first of two wins
status: agreed
---

# Every plugin action is checked on the server, only a legal admin may do it, and the first of two wins

## 1. Question
Does the server also refuse plugin actions from anyone who is not a legal admin?

## 2. Choice

```decision
id: dec.2026-12-02.only-a-legal-admin-acts-on-plugins
question: Does the server also refuse plugin actions from anyone who is not a legal admin?
options: [Yes, server refuses | the screen hides them only]
chosen: Yes, server refuses
reason: pm:request-2026-12-02-settings-plugins.md "Yes, server refuses (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [legal-plugin.r.only-a-legal-admin, legal-intake-settings.disconnect-channel.r.who-may-disconnect]
may_change_if: a role other than legal admin should run plugins
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02. When two admins act at once,
the first wins and the second sees the new state. It is a permission, so it is one-way.
