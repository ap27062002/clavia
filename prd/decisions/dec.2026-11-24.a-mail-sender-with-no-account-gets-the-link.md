---
id: dec.2026-11-24.a-mail-sender-with-no-account-gets-the-link
kind: decision
title: A mail sender with no account gets the link in the request-created email, and signs in
status: agreed
---

# A mail sender with no account gets the link in the request-created email, and signs in

## 1. Question
A mail sender with no account in the app: does their "request created" mail have the link to the requester view?

## 2. Choice

```decision
id: dec.2026-11-24.a-mail-sender-with-no-account-gets-the-link
question: A mail sender with no account in the app: does their "request created" mail have the link to the requester view?
options: [yes: the link goes to every requester, and one with no account signs in and sees what they are permitted | no: no link for a sender with no user, as ruled on 2026-11-21]
chosen: yes: the link goes to every requester, and one with no account signs in and sees what they are permitted
reason: pm:answers.md "Yes; they sign in"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-request-mail-a-sender-with-no-account-gets-the-link]
changes: [legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link, feat.intake-channels.scope.mail-request-created-email]
may_change_if: the PM wants no link for a sender with no account
```

## 3. Why
Aashima Chopra picked the recommended option on 2026-11-24: "Yes; they sign in". It matches dec.2026-11-23.the-view-in-clavia-message-links-every-asker, where an asker with no account signs in to see what they are permitted. For mail it holds instead of dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out, which still holds in Slack and Teams and is not changed.
