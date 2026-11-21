---
id: dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant
kind: decision
title: Connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more
status: agreed
---

# Connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more

## 1. Question
Does connecting Slack ask the workspace for the grants the Slack form, Clavia's buttons and files need?

## 2. Choice

```decision
id: dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant
question: Does connecting Slack ask the workspace for the grants the Slack form, Clavia's buttons and files need?
options: [yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more | only the shortcut and the presses; files are never read from or posted to Slack | each is a separate switch a Legal Admin turns on in Settings]
chosen: yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more
reason: pm:answers.md "yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-intake-settings-the-slack-grant-for-the-form-and-files]
changes: [legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant, legal-intake-settings.connect-slack.r.what-the-app-may-read]
may_change_if: the PM wants files kept out of Slack, or each grant switched on by itself
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21. It widens legal-intake-settings.connect-slack.r.what-the-app-may-read, which asked the workspace for what the doorways need and nothing more, built on Apoorva Ankit's rulings (pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"). Those were scope rows and never a decision page, so this page replaces no page. Posting files is used only in the asker's direct message with Clavia, as dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message puts it.
