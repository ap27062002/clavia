---
id: dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack
kind: decision
title: A mail from outside the company is taken, as in Slack, and not turned away
status: agreed
---

# A mail from outside the company is taken, as in Slack, and not turned away

## 1. Question
Does a mail to legal's shared address from somebody outside the company get turned away, or taken as an ask from an address with no user is taken today?

## 2. Choice

```decision
id: dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack
question: Does a mail to legal's shared address from somebody outside the company get turned away, or taken as an ask from an address with no user is taken today?
options: [a mail from outside the company gets one reply saying the address is only for people in the company and to go through their contact there, and nothing is raised | it is taken, as today, with the sender kept as a name and an address | it is taken only when somebody in the company is on the mail]
chosen: it is taken, as today, with the sender kept as a name and an address
reason: pm:answers.md "same as slack"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-request-mail-an-outside-sender-is-turned-away]
changes: [legal-request.turn-away-mail.r.an-outside-sender-is-turned-away, legal-request.turn-away-mail.r.who-counts-as-in-the-company, legal-request.turn-away-mail.r.replies-once, legal-request.turn-away-mail.r.made-from-its-template, kind.intake-mail-template.outside-sender, feat.intake-channels.scope.mail-other-cases, feat.intake-channels.work.mail-turn-away]
may_change_if: the PM wants mail from outside the company kept out of legal's mailbox
```

## 3. Why
Aashima Chopra answered on 2026-11-24 "same as slack". Mail now follows the Slack way for a sender the app does not know (feat.intake-channels.scope.who-the-asker-is, legal-request.match-channel-sender.r.the-asker-is-matched-by-address). It is not the recommended option. The turn-away rule is removed, and legal-request.turn-away-mail now covers only a mail that is not a legal matter. The outside-sender template is no longer used. Two questions served only the turn-away: who counts as in the company (q.legal-request-mail-who-is-in-the-company) and what "replies once" means (q.legal-request-mail-what-replies-once-means). Both are closed by this page, and their rules are removed.
