---
id: dec.2026-12-01.the-email-subject-is-left-as-sent
kind: decision
title: Clavia keeps the requester's email subject exactly as sent and never adds the request number
status: agreed
---

# Clavia keeps the requester's email subject exactly as sent and never adds the request number

## 1. Question
What subject does Clavia's reply in a request's mail thread carry?

## 2. Choice

```decision
id: dec.2026-12-01.the-email-subject-is-left-as-sent
question: What subject does Clavia's reply in a request's mail thread carry?
options: [the requester's own subject, exactly as sent, with the client's usual RE:, and never the request number, which goes in the body | the request number added to the subject once a request exists (Aashima Chopra's 2026-11-24 request)]
chosen: the requester's own subject, exactly as sent, with the client's usual RE:, and never the request number, which goes in the body
reason: pm:request-2026-12-01-plain-email-format.md "Never add the request number or anything else, because changing the subject can split the conversation in Gmail and Outlook."
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: []
changes: [legal-request.post-request-created-message.r.the-subject-holds-the-number]
may_change_if: the PM changes her email format doc
```

## 3. Why
From her doc of 2026-12-01, which wins over the 2026-11-24 rule (pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)").
The number goes in the body, usually in the opening sentence. Nothing joins a mail by the number in
its subject: a later mail is joined by its mail thread
(legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread), so this changes no join.
