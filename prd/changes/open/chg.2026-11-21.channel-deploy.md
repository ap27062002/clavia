---
id: chg.2026-11-21.channel-deploy
kind: change
title: A legal admin connects Slack and Gmail to Clavia from Deployments
status: open
---

# A legal admin connects Slack and Gmail to Clavia from Deployments

## 1. Why
Engineering (Vinay Khatri) brought the backend's note on deploying Clavia to a channel from the app,
and a design that puts the connecting under Deployments in the account menu, on 2026-11-21
(pm:request-2026-11-21-channel-deploy.md "we want to tackle slack and gmail for now"). Slack and
Gmail only; Teams and Outlook keep their pages as they are. Nothing here is decided: the request is
not the PM's, so every behaviour it raises is a question for the PM, the designer or engineering.
The PM's answer of 2026-11-20, a Channels tab in Settings, and the design's Deployments in the
account menu disagree; q.legal-intake-settings-where-channels-are-connected asks which stands.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.connect-slack | changed | part-9-settings/legal-intake-settings/connect-slack.md | started from the Deployments set-up too; why: request |
| legal-intake-settings.connect-slack.r.where-it-is-connected | added | part-9-settings/legal-intake-settings/connect-slack.md | where it is connected and who sees it, open; why: request |
| legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace | added | part-9-settings/legal-intake-settings/connect-slack.md | connection, deploy, record, live only once it listens; why: request |
| legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste | added | part-9-settings/legal-intake-settings/connect-slack.md | the request URL to paste in Slack; why: request |
| legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks | added | part-9-settings/legal-intake-settings/connect-slack.md | doorway switches, open; why: request |
| legal-intake-settings.connect-slack.r.the-reply-switches | added | part-9-settings/legal-intake-settings/connect-slack.md | the platform's four switches, open; why: request |
| legal-intake-settings.connect-slack.r.which-version-runs | added | part-9-settings/legal-intake-settings/connect-slack.md | which Clavia version answers, open; why: request |
| legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so | added | part-9-settings/legal-intake-settings/connect-slack.md | deploying, paused, failed states; why: request |
| legal-intake-settings.connect-slack.r.the-first-step | added | part-9-settings/legal-intake-settings/connect-slack.md | the design's first step, open; why: request |
| legal-intake-settings.connect-gmail-mailbox | changed | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | started from the Deployments set-up too; why: request |
| legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox | added | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | sign in, deploy, record, live only once it listens; why: request |
| legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox | added | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | Listening and the signed-in address; why: request |
| legal-intake-settings.connect-gmail-mailbox.r.always-cc | added | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | Always CC, open; why: request |
| legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard | added | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | the sender filter, open; why: request |
| legal-intake-settings.disconnect-channel | added | part-9-settings/legal-intake-settings/disconnect-channel.md | the new action; why: request |
| feat.intake-channels.work.disconnect-a-channel | added | part-4-requests/feature-intake-channels.md | the work row for disconnecting; why: request |
| screen.rail.account-deployments | added | screens/part-1-chat.md | Deployments in the account menu; why: request |
| screen.deployments | added | screens/part-9-settings.md | the Deployments screen; why: request |
| screen.deployments.channel-tab | added | screens/part-9-settings.md | the channel list; why: request |
| screen.deployments.slack-steps | added | screens/part-9-settings.md | Slack's set-up steps; why: request |
| screen.deployments.slack-tokens | added | screens/part-9-settings.md | the token boxes; why: request |
| screen.deployments.slack-ways-in | added | screens/part-9-settings.md | the ways-in step; why: request |
| screen.deployments.slack-connect | added | screens/part-9-settings.md | Finish setup; why: request |
| screen.deployments.slack-request-url | added | screens/part-9-settings.md | the request URL and copy; why: request |
| screen.deployments.gmail-connect | added | screens/part-9-settings.md | Connect on Gmail; why: request |
| screen.deployments.gmail-inbox | added | screens/part-9-settings.md | the intake inbox address; why: request |
| screen.deployments.gmail-always-cc | added | screens/part-9-settings.md | the Always CC picker; why: request |
| screen.deployments.state | added | screens/part-9-settings.md | Connecting, Paused, Failed; why: request |
| screen.deployments.disconnect | added | screens/part-9-settings.md | Disconnect; why: request |
| legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret | added | part-9-settings/legal-intake-settings/connect-slack.md | the pasted URL holds no secret or internal host, open; why: review r4.08 |
| legal-intake-settings.connect-slack.r.one-deployment-per-channel | added | part-9-settings/legal-intake-settings/connect-slack.md | a second deployment on one workspace, open; why: review r4.09 |
| legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox | added | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | a second deployment on one mailbox, open; why: review r4.09 |
| screen.deployments.channel-switch | added | screens/part-9-settings.md | the header switch, open; why: review r4.07 |
| legal-intake-settings.connect-slack.r.what-the-app-may-read | changed | part-9-settings/legal-intake-settings/connect-slack.md | conflict: the note's Slack scopes are wider; why: review r4.02 |
| legal-intake-settings.connect-slack.r.listens-only-where-connected | changed | part-9-settings/legal-intake-settings/connect-slack.md | conflict: no longer Settings › Connectors; why: review r4.03 |
| legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected | changed | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | conflict: no longer Settings › Connectors; why: review r4.03 |
| legal-intake-settings.connect-slack.r.which-channel-is-legals-own | changed | part-9-settings/legal-intake-settings/connect-slack.md | conflict with the design's dedicated channels; why: review r4.04 |
| legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard | changed | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | decided from the PM's answer: every sender heard; why: review r4.11 |

## 3. New and changed rows in full

```change
id: chg.2026-11-21.channel-deploy
why: engineering brought the backend's note and a design for connecting Slack and Gmail to Clavia from the app
decisions: []
added: [legal-intake-settings.connect-slack.r.where-it-is-connected, legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste, legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks, legal-intake-settings.connect-slack.r.the-reply-switches, legal-intake-settings.connect-slack.r.which-version-runs, legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so, legal-intake-settings.connect-slack.r.the-first-step, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.always-cc, legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard, legal-intake-settings.disconnect-channel, feat.intake-channels.work.disconnect-a-channel, screen.rail.account-deployments, screen.deployments, screen.deployments.channel-tab, screen.deployments.slack-steps, screen.deployments.slack-tokens, screen.deployments.slack-ways-in, screen.deployments.slack-connect, screen.deployments.slack-request-url, screen.deployments.gmail-connect, screen.deployments.gmail-inbox, screen.deployments.gmail-always-cc, screen.deployments.state, screen.deployments.disconnect, screen.deployments.channel-switch, legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret, legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox]
changed: [legal-intake-settings.connect-slack, legal-intake-settings.connect-gmail-mailbox, legal-intake-settings.connect-slack.r.what-the-app-may-read, legal-intake-settings.connect-slack.r.listens-only-where-connected, legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected, legal-intake-settings.connect-slack.r.which-channel-is-legals-own, legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard]
removed: []
```

The rows are written in the book as this change gives them.
