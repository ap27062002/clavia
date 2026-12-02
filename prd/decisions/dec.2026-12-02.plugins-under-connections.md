---
id: dec.2026-12-02.plugins-under-connections
kind: decision
title: Channels are plugins on Settings › Plugins, under Connections, for legal admins only, Live or Disconnected
status: agreed
---

# Channels are plugins on Settings › Plugins, under Connections, for legal admins only, Live or Disconnected

## 1. Question
Do Plugins under Connections, admin only, Live or Disconnected, with no row for one never set up, win over a Channels tab (Apoorva Ankit, 2026-11-20) and the Not connected wording? And how do people tell Connectors' Outlook row from the Outlook plugin?

## 2. Choice

```decision
id: dec.2026-12-02.plugins-under-connections
question: Do Plugins under Connections, admin only, Live or Disconnected, with no row for one never set up, win over a Channels tab (Apoorva Ankit, 2026-11-20) and the Not connected wording? And how do people tell Connectors' Outlook row from the Outlook plugin?
options: [Yes, Plugins; keep both Outlooks as they are | No, a Channels tab]
chosen: Yes, Plugins; keep both Outlooks as they are
reason: pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: [q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-a-paused-or-failed-channel]
changes: [legal-plugin.list.r.one-table, legal-intake-settings.connect-slack.r.listens-only-where-connected, legal-intake-settings.connect-slack.r.where-it-is-connected, legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so, legal-intake-settings.connect-teams.r.listens-only-where-connected, legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected, legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected, legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox]
replaces: [dec.2026-11-29.slack-not-connected-shows-its-steps, dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on]
may_change_if: legal wants channels back on a tab of their own
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02, and Keep both as they are
(pm:request-2026-12-02-settings-plugins.md "Keep both as they are (Recommended)") for the two
Outlooks. It replaces Apoorva Ankit's Channels tab of 2026-11-20, the design's Deployments screen of
2026-11-21 (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on) and the Not connected
row (dec.2026-11-29.slack-not-connected-shows-its-steps). Who may connect is a permission, so it is
one-way.
