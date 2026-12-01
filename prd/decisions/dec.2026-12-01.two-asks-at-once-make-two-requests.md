---
id: dec.2026-12-01.two-asks-at-once-make-two-requests
kind: decision
title: Two asks from one person about the same thing at the same moment may make two requests, and legal cancels the extra one by hand
status: agreed
---

# Two asks from one person about the same thing at the same moment may make two requests, and legal cancels the extra one by hand

## 1. Question
Two asks from the same person about the same thing are raised at the same moment, and each finds no request to join. What happens?

## 2. Choice

```decision
id: dec.2026-12-01.two-asks-at-once-make-two-requests
question: Two asks from the same person about the same thing are raised at the same moment, and each finds no request to join. What happens?
options: [the raising runs one at a time per sender address, so the second sees the first | a check after both are made joins the later one | Two requests, legal fixes: both may become requests, and legal cancels the extra one by hand]
chosen: Two requests, legal fixes: both may become requests, and legal cancels the extra one by hand
reason: pm:answers.md "Two requests, legal fixes: both may become requests, and legal cancels the extra one by hand"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: []
changes: [legal-request.join-channel-ask.r.two-asks-at-once-make-one-request]
may_change_if: the PM wants the second ask stopped or joined
```

## 3. Why
Nishtha Sharma picked it on a card on 2026-12-01, not the recommended option
(pm:request-2026-12-01-plain-email-format.md "Two requests, legal fixes"). Nothing is built to stop the second request; a duplicate request
is stored, and legal cancels it by hand on the request page. The rule's id keeps its old words.
