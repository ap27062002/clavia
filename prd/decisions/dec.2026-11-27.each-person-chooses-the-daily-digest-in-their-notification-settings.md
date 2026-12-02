---
id: dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings
kind: decision
title: Each person chooses in their notification settings whether they get the daily digest, and one with nothing assigned is told so
status: agreed
---

# Each person chooses in their notification settings whether they get the daily digest, and one with nothing assigned is told so

## 1. Question
Who gets a daily digest? It goes to people's own Slack or Teams, which is a message to real people, and the prototypes send it to people in legal only.

## 2. Choice

```decision
id: dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings
question: Who gets a daily digest? It goes to people's own Slack or Teams, which is a message to real people, and the prototypes send it to people in legal only.
options: [each person on the Legal side found in a connected Slack or Teams, also when nothing is assigned to them | only Legal-side people who have at least one open request assigned that morning | everyone with a request assigned, a Non-Legal assignee too | each person who turns the digest on in their notification settings, also when nothing is assigned to them, told so]
chosen: each person who turns the digest on in their notification settings, also when nothing is assigned to them, told so
reason: Nishtha Sharma on a card, 2026-11-27, in her own words, pm:answers.md "People can set this up in the settings of what notifications they want. If they dont have anything assigned they will just receive something along the lines of nothing is aissged to that person today"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-27
answers: [q.legal-request-digest-who-gets-it]
changes: [legal-request.send-daily-digest.r.who-gets-a-digest, legal-request.send-daily-digest.r.nothing-needs-you]
may_change_if: the PM limits who has notification settings, or which notifications they hold (q.ai-agent-user-setting-who-has-notification-settings, q.ai-agent-user-setting-which-notifications-a-person-sets)
```

## 3. Why
Nishtha Sharma answered q.legal-request-digest-who-gets-it on a card on 2026-11-27, for the PM team, in her own words rather than one of the options: people set which notifications they want in their settings, and a person with nothing assigned gets a digest saying so. The settings are on Clavia's Settings (dec.2026-11-27.the-digest-time-is-set-on-clavias-settings). Her words also name what the empty digest says, so legal-request.send-daily-digest.r.nothing-needs-you says Nothing is assigned to you today. rather than the prototype's words. Who has the settings, and whether the digest starts on, are left open as two new one-way questions. It is one-way: messages sent to real people.
