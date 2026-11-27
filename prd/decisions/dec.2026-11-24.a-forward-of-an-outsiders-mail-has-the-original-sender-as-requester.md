---
id: dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester
kind: decision
title: A forward of a mail from outside the company: the original sender is the requester
status: agreed
---

# A forward of a mail from outside the company: the original sender is the requester

## 1. Question
Somebody in the company forwards legal a mail a customer or supplier wrote. Who is the requester, and does Clavia write to the outside sender?

## 2. Choice

```decision
id: dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester
question: Somebody in the company forwards legal a mail a customer or supplier wrote. Who is the requester, and does Clavia write to the outside sender?
options: [the forwarder is the requester when the original sender is outside the company, and Clavia never writes to the outside sender | the outside sender is the requester, and the ask is turned away | the outside sender is the requester, and the ask is taken because somebody in the company forwarded it]
chosen: the outside sender is the requester, and the ask is taken because somebody in the company forwarded it
reason: pm:answers.md "original would be requestor"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-request-mail-a-forward-of-an-outsiders-mail]
changes: [legal-request.match-channel-sender.r.a-forward-of-an-outsiders-mail, feat.intake-channels.scope.mail-other-cases]
may_change_if: the PM wants the forwarder to be the requester when the original sender is outside the company
```

## 3. Why
Aashima Chopra answered on 2026-11-24 "original would be requestor". It is not the recommended option. A forward works the same whoever wrote the first mail: the original sender is the requester, and the person who forwarded it is in CC (legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask). An outside sender is kept as a name and an address only, as any sender with no user is (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack). The ask is taken because no mail from outside is turned away, not only because it was forwarded; this option is the nearest of the three.
