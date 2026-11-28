---
id: dec.2026-11-28.clavia-pins-need-legal-when-it-joins-legals-channel
kind: decision
title: Clavia posts and pins the Need legal? message once, when it is added to legal's own Slack channel, with Slack's pin permission
status: agreed
---

# Clavia posts and pins the Need legal? message once, when it is added to legal's own Slack channel, with Slack's pin permission

## 1. Question
Who posts and pins the Need legal? message in legal's own Slack channel, and when?

## 2. Choice

```decision
id: dec.2026-11-28.clavia-pins-need-legal-when-it-joins-legals-channel
question: Who posts and pins the Need legal? message in legal's own Slack channel, and when?
options: [Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission | a Legal Admin pins it by hand from Clavia's settings | Clavia posts it, and a person pins it]
chosen: Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission
reason: pm:answers.md "Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: [q.legal-request-channel-who-pins-need-legal-and-when]
changes: [legal-request.read-channel-ask.r.who-pins-need-legal-and-when]
may_change_if: the PM wants a person to pin it
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-11-28. Connecting Slack
(legal-intake-settings.connect-slack) must ask Slack for the pin permission too; that page does not
yet list it in its grant. If somebody unpins it, it is not pinned again (pm:answers.md "nothing: it is not pinned again").
