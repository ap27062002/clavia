---
id: dec.2026-12-01.legal-sets-the-email-team-name
kind: decision
title: A legal admin sets the team name an email signs off with, on the mailbox connection; until then it is the company name and Legal
status: agreed
---

# A legal admin sets the team name an email signs off with, on the mailbox connection; until then it is the company name and Legal

## 1. Question
Where does the legal team name in an email's sign-off come from?

## 2. Choice

```decision
id: dec.2026-12-01.legal-sets-the-email-team-name
question: Where does the legal team name in an email's sign-off come from?
options: [a legal admin sets a Team name for emails field on the mailbox connection in Settings; until it is set, the company name plus Legal | the company name plus Legal, always | the mailbox's display name]
chosen: a legal admin sets a Team name for emails field on the mailbox connection in Settings; until it is set, the company name plus Legal
reason: pm:request-2026-12-01-plain-email-format.md "Legal admin sets it (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: []
changes: [legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails, legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails, legal-request.post-request-created-message.r.the-shape-of-an-email]
may_change_if: the PM changes her email format doc
```

## 3. Why
Nishtha Sharma picked it on a card on 2026-12-01. It is a stored setting, one value for legal's
mailboxes, kept on the settings row (legal-intake-settings.f.email-team-name). A lawyer writing signs
with their own name and title instead.
