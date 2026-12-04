---
id: dec.2026-12-02.plugin-setup-follows-the-doc
kind: decision
title: Each plugin's setup is the doc's steps, with the connections made from the app's own forms
status: agreed
---

# Each plugin's setup is the doc's steps, with the connections made from the app's own forms

## 1. Question
How does each setup run: its first step, the request URLs, and the tokens?

## 2. Choice

```decision
id: dec.2026-12-02.plugin-setup-follows-the-doc
question: How does each setup run: its first step, the request URLs, and the tokens?
options: [as the doc gives them: Download the Clavia app first, the tokens typed in the app's own form, and the URLs on the form's second page | the platform's own connect page]
chosen: as the doc gives them: Download the Clavia app first, the tokens typed in the app's own form, and the URLs on the form's second page
reason: pm:request-2026-12-02-settings-plugins.md "Copy, step order and states below match the prototype; where the prototype fakes a backend call, the requirement says what the real one must do."
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: [q.legal-intake-settings-where-slack-tokens-are-held, q.legal-intake-settings-slack-first-step, q.legal-intake-settings-slack-request-url-step]
changes: [legal-intake-settings.connect-slack.r.the-first-step, legal-intake-settings.connect-slack.r.the-connection-form, legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste, legal-intake-settings.connect-teams.r.the-six-steps, legal-intake-settings.connect-teams.r.the-microsoft-sign-in, legal-intake-settings.connect-teams.r.the-azure-bot-form, legal-intake-settings.connect-gmail-mailbox.r.the-two-steps, legal-intake-settings.connect-gmail-mailbox.r.the-mailbox-sign-in, legal-plugin.add.r.how-the-steps-behave, legal-plugin.add.r.dialogs-and-toasts]
may_change_if: the platform's own connect page has to be used
```

## 3. Why
Her Settings PRD of 2026-12-02 settles three of Apoorva Ankit's open questions: the Slack setup keeps
its Download the Clavia app step, the request URLs are on the connection form's second page, and the
tokens are typed in the app's own form. Secrets typed in the app are a one-way door. How the app
makes the connections and holds the secrets is still q.legal-intake-settings-how-a-channel-connection-is-made,
for engineering.
