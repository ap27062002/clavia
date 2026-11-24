---
id: chg.2026-11-23.channel-deploy-gaps
kind: change
title: Connecting Slack and Gmail keeps one deployment per channel and can make a new connection after a turn-off
slice: slice.legal-intake-settings-channel-deploy
status: open
skill_version: git:746d10f06 files:882d9a07
---

# Connecting Slack and Gmail keeps one deployment per channel and can make a new connection after a turn-off

## 1. Why
The short-path scan of PR #834 found three places where the built Deployments code does not do what the book's connect rules say: the one-per-channel guard is a browser read only, and a turned-off Slack or Gmail channel can only be resumed, never connected again. The target text is kept; the code must follow it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.connect-slack.r.one-deployment-per-channel | changed | part-9-settings/legal-intake-settings/connect-slack.md | target text kept; the code must follow it; decided in decide-cases through o.01; why: rule-differs:legal-intake-settings.connect-slack.r.one-deployment-per-channel, d.01 |
| legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace | changed | part-9-settings/legal-intake-settings/connect-slack.md | target text kept; the code must follow it; decided in decide-cases through o.02; why: rule-differs:legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace.after-turn-off, d.02 |
| legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox | changed | part-9-settings/legal-intake-settings/connect-gmail-mailbox.md | target text kept; the code must follow it; decided in decide-cases through o.02; why: rule-differs:legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox.after-turn-off, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-23.channel-deploy-gaps
why: the built Deployments code keeps one deployment per channel only in the browser, and cannot connect a turned-off channel again
decisions: []
added: []
changed: [legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox]
removed: []
```

### part-9-settings/legal-intake-settings/connect-slack.md, 2. Rules

#### legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin finishes connecting Slack, **the system shall** make the Slack connection, deploy Clavia to it, save the one deployment record that joins Clavia, the connection and the listener, and show Slack as connected only once the listener reads as live. A second press while it runs starts nothing new.

#### legal-intake-settings.connect-slack.r.one-deployment-per-channel · One deployment of Clavia per channel
**If** Slack already has a deployment of Clavia (made from the app, made on the platform as QA's Clavia Slack was, or made by another legal admin or a retry at the same moment), **then the system shall** do what q.legal-intake-settings-one-deployment-per-channel settles, and never leave two listeners on one workspace, which would answer every ask twice.

### part-9-settings/legal-intake-settings/connect-gmail-mailbox.md, 2. Rules

#### legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin finishes connecting Gmail, **the system shall** make the Gmail connection signed in as legal's mailbox, deploy Clavia to it, save the one deployment record that joins Clavia, the connection and the listener, and show Gmail as connected only once the listener reads as live. A second press while it runs starts nothing new.
