---
id: chg.2026-12-02.settings-plugins
kind: change
title: Settings becomes a full page with Notifications, Plugins and Get App & Extension
status: open
---

# Settings becomes a full page with Notifications, Plugins and Get App & Extension

## 1. Why
On 2026-12-02 Nishtha Sharma, a PM for Intake part 2, shared her Settings PRD
(pm:request-2026-12-02-settings-plugins.md "this is the prd for settings. these are the feautres I want to build.")
and kept the change to it (pm:request-2026-12-02-settings-plugins.md "keep the scope of chnage limited to prd and dont add anyhting extra which is present in prototype").
The prototype, prototype/settings-v1, is a screens reference only. Where the doc met earlier decisions
or left a door open, she answered twelve cards the same day.

- **Settings shell.** Settings becomes a full page in place of the app rail, with its own menu:
  Back to app, search, Notifications, Connections › Plugins, Apps › Get App & Extension, and General,
  Connectors and Skills unchanged inside (dec.2026-12-02.settings-is-a-full-page-menu).
- **Notifications.** One switch per plugin kind, Slack, Microsoft Teams, Gmail and Outlook, for each
  of Requests assigned to me and Daily digest; Slack and Teams on and email off at the start; a kind
  with no live plugin greyed, Disconnected by your admin, its choice kept; emails from the oldest live
  mailbox of a kind, one from each of Gmail and Outlook (dec.2026-12-02.one-notification-switch-per-plugin-kind,
  which replaces dec.2026-12-01.digest-and-assignment-by-email-person-picks). Send at is one of the 24
  whole hours, 9:00 AM at first (dec.2026-12-02.digest-times-are-hourly). Someone not found in Slack or
  Teams now gets nothing until they turn an email kind on.
- **Plugins.** A new thing, legal-plugin, with its list, directory, setup per kind, page, Disconnect,
  Re-authorize and Refresh, for legal admins only, checked on the server
  (dec.2026-12-02.plugins-under-connections, dec.2026-12-02.several-plugins-of-one-kind,
  dec.2026-12-02.plugin-setup-follows-the-doc, dec.2026-12-02.only-a-legal-admin-acts-on-plugins).
  Plugins replaces the Channels tab and the Deployments screen.
- **Ways in.** Direct messages, @Mentions and Dedicated channels per Slack or Teams plugin, any number
  of dedicated channels, each heard as legal's own channel was; Need legal? pinned once in each
  dedicated Slack channel; Teams pins nothing (dec.2026-12-02.three-ways-to-reach-clavia).
- **Reuse.** One connection may serve several live plugins, and then Clavia answers twice
  (dec.2026-12-02.a-connection-may-serve-several-plugins, not the recommended option).
- **Disconnect.** Clavia hears and posts nothing while disconnected; Re-authorize starts fresh and
  replays nothing (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed).
- **Created by** is kept after the admin leaves (dec.2026-12-02.created-by-is-kept); the mailbox ×
  only hides (dec.2026-12-02.a-mailbox-x-only-hides-it); Always CC takes any address, on intake
  replies only (dec.2026-12-02.always-cc-takes-any-address-on-intake-replies); Reconnect saves and
  re-checks (dec.2026-12-02.reconnect-saves-and-re-checks).
- **Get App & Extension.** Install and Remove per person for the Slack app, Teams app and Word add-in;
  Word is also a legal admin's plugin (dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin).

Closed from Apoorva Ankit's open questions: where channels are connected, the channel switch, what
Disconnect does, Always CC, where Slack tokens are held, a paused or failed channel, resume or retry,
the Slack first step, the request URL step, whether doorways are switchable, and one deployment per
channel; and the engineering question of which mailbox sends. Still open: how a connection is made
and what the request URL holds (in part settled, with notes). New engineering questions:
q.legal-plugin-how-a-plugin-is-stored, q.legal-plugin-the-urls-stay-the-same and
q.ai-agent-user-setting-the-slack-and-teams-app-files. Nothing is built.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-plugin | added | part-9-settings/legal-plugin/00-about.md | the plugin thing, its fields, states and always-true rules |
| legal-plugin.list, legal-plugin.add, legal-plugin.edit-details, legal-plugin.set-reach, legal-plugin.set-always-cc, legal-plugin.re-authorize, legal-plugin.refresh, legal-plugin.set-up-word | added | part-9-settings/legal-plugin | plugin actions |
| ai-agent-user-setting.open-settings, ai-agent-user-setting.install-app | added | part-9-settings/ai-agent-user-setting | the shell and Get App & Extension |
| ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook, ai-agent-user-setting.f.installed-apps | added | part-9-settings/ai-agent-user-setting/00-about.md | switches and installs |
| ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind, ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin, ai-agent-user-setting.set-digest-time.r.saves-on-change, ai-agent-user-setting.set-digest-time.r.send-at-greyed | added | part-9-settings/ai-agent-user-setting/set-digest-time.md | Notifications |
| ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message, legal-intake-settings.r.deployments-shows-only-where-switched-on | changed | part-9-settings | status removed |
| legal-intake-settings.connect-slack, legal-intake-settings.connect-teams, legal-intake-settings.connect-gmail-mailbox, legal-intake-settings.connect-outlook-mailbox, legal-intake-settings.disconnect-channel | changed | part-9-settings/legal-intake-settings | setup flows and Disconnect as the doc gives them |
| legal-request.send-daily-digest, legal-activity.tell-the-assignee | changed | part-4-requests | per plugin kind |
| legal-request.notice-channel-ask, legal-request.read-channel-ask | changed | part-4-requests/legal-request | dedicated channels |
| office-add-in.download-file.r.anyone-signed-in-downloads | changed | part-9-settings/office-add-in/download-file.md | Install |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.settings-plugins
why: Nishtha Sharma's Settings PRD of 2026-12-02 and her twelve card answers make Settings a full page with Notifications, Plugins and Get App & Extension
decisions: [dec.2026-12-02.several-plugins-of-one-kind, dec.2026-12-02.three-ways-to-reach-clavia, dec.2026-12-02.one-notification-switch-per-plugin-kind, dec.2026-12-02.digest-times-are-hourly, dec.2026-12-02.plugins-under-connections, dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin, dec.2026-12-02.settings-is-a-full-page-menu, dec.2026-12-02.a-connection-may-serve-several-plugins, dec.2026-12-02.disconnect-stops-and-nothing-is-replayed, dec.2026-12-02.created-by-is-kept, dec.2026-12-02.a-mailbox-x-only-hides-it, dec.2026-12-02.always-cc-takes-any-address-on-intake-replies, dec.2026-12-02.reconnect-saves-and-re-checks, dec.2026-12-02.only-a-legal-admin-acts-on-plugins, dec.2026-12-02.plugin-setup-follows-the-doc]
added: [legal-plugin.r.only-a-legal-admin, legal-plugin.r.no-delete, legal-plugin.r.created-by, legal-plugin.r.a-connection-may-serve-several, legal-plugin.list.r.one-table, legal-plugin.list.r.tabs-and-search, legal-plugin.list.r.a-row-opens-its-page, legal-plugin.add.r.the-directory, legal-plugin.add.r.a-fresh-one-with-the-next-number, legal-plugin.add.r.nothing-until-setup-finishes, legal-plugin.add.r.how-the-steps-behave, legal-plugin.add.r.dialogs-and-toasts, legal-plugin.edit-details.r.name-and-description-inline, legal-plugin.edit-details.r.reconnect-after-an-edit, legal-plugin.set-reach.r.three-switches, legal-plugin.set-reach.r.dedicated-channels, legal-plugin.set-reach.r.dimmed-while-disconnected, legal-plugin.set-always-cc.r.the-cc-picker, legal-plugin.set-always-cc.r.who-is-copied-and-on-what, legal-plugin.re-authorize.r.what-each-kind-asks, legal-plugin.re-authorize.r.back-as-it-was, legal-plugin.re-authorize.r.starts-fresh, legal-plugin.refresh.r.re-checks-and-renews, legal-plugin.refresh.r.a-rejected-token-disconnects, legal-plugin.set-up-word.r.three-steps, legal-plugin.set-up-word.r.never-disconnected, ai-agent-user-setting.open-settings.r.settings-takes-the-rails-place, ai-agent-user-setting.open-settings.r.the-menu, ai-agent-user-setting.open-settings.r.search-settings, ai-agent-user-setting.open-settings.r.back-to-app, ai-agent-user-setting.open-settings.r.routes-and-ways-in, ai-agent-user-setting.install-app.r.three-apps, ai-agent-user-setting.install-app.r.install-gives-the-file, ai-agent-user-setting.install-app.r.remove, ai-agent-user-setting.install-app.r.from-a-setup-flow, ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind, ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin, ai-agent-user-setting.set-digest-time.r.saves-on-change, ai-agent-user-setting.set-digest-time.r.send-at-greyed, legal-intake-settings.connect-slack.r.the-connection-form, legal-intake-settings.connect-teams.r.the-six-steps, legal-intake-settings.connect-teams.r.the-microsoft-sign-in, legal-intake-settings.connect-teams.r.the-azure-bot-form, legal-intake-settings.connect-gmail-mailbox.r.the-two-steps, legal-intake-settings.connect-gmail-mailbox.r.the-mailbox-sign-in, legal-intake-settings.connect-gmail-mailbox.r.hide-a-mailbox, legal-intake-settings.disconnect-channel.r.what-is-kept, legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop, ai-agent-user-setting.f.notify-slack, ai-agent-user-setting.f.notify-teams, ai-agent-user-setting.f.notify-gmail, ai-agent-user-setting.f.notify-outlook, ai-agent-user-setting.f.installed-apps, feat.intake-channels.scope.plugins-list, feat.intake-channels.scope.plugin-directory, feat.intake-channels.scope.plugin-setup, feat.intake-channels.scope.plugin-page, feat.intake-channels.scope.plugin-disconnect-and-re-authorize, feat.settings-app.scope.settings-shell, feat.settings-app.scope.notifications]
changed: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time, ai-agent-user-setting.set-digest-time.r.the-times-offered, ai-agent-user-setting.set-digest-time.r.the-time-before-they-pick, ai-agent-user-setting.set-digest-time.r.where-it-is-picked, ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets, ai-agent-user-setting.set-digest-time.r.slack-and-teams-or-email-for-each-message, legal-intake-settings.r.deployments-shows-only-where-switched-on, legal-intake-settings.connect-slack.r.listens-only-where-connected, legal-intake-settings.connect-slack.r.what-the-app-may-read, legal-intake-settings.connect-slack.r.which-channel-is-legals-own, legal-intake-settings.connect-slack.r.where-it-is-connected, legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste, legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks, legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so, legal-intake-settings.connect-slack.r.the-first-step, legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-teams.r.listens-only-where-connected, legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post, legal-intake-settings.connect-teams.r.which-channel-is-legals-own, legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected, legal-intake-settings.connect-gmail-mailbox.r.which-mailbox, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.always-cc, legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox, legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected, legal-intake-settings.connect-outlook-mailbox.r.which-mailbox, legal-intake-settings.disconnect-channel.r.disconnect-stops-listening, legal-intake-settings.disconnect-channel.r.an-ask-already-open, legal-intake-settings.disconnect-channel.r.who-may-disconnect, legal-request.send-daily-digest.r.who-gets-a-digest, legal-request.send-daily-digest.r.when-both-are-connected, legal-request.send-daily-digest.r.no-slack-or-teams-match, legal-request.send-daily-digest.r.by-email-from-legals-mailbox, legal-activity.tell-the-assignee.r.only-while-the-message-is-on, legal-activity.tell-the-assignee.r.slack-and-teams-alike, legal-activity.tell-the-assignee.r.when-both-are-connected, legal-activity.tell-the-assignee.r.no-slack-or-teams-match, legal-activity.tell-the-assignee.r.by-email-from-legals-mailbox, legal-activity.tell-the-assignee.r.which-mailbox-sends, legal-request.notice-channel-ask.r.slack-has-three-doorways, legal-request.notice-channel-ask.r.teams-has-its-ways-in, legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel, legal-request.read-channel-ask.r.legals-own-channel-asks-first, legal-request.read-channel-ask.r.legals-own-channel-has-a-pinned-need-legal, legal-request.read-channel-ask.r.who-pins-need-legal-and-when, legal-request.read-channel-ask.r.need-legal-in-teams, office-add-in.download-file.r.anyone-signed-in-downloads, feat.intake-channels.scope.assignment-message, feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.digest-time, feat.settings-app.scope.one-page-of-tabs, feat.settings-app.scope.get-the-app]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its open questions
are answered.
