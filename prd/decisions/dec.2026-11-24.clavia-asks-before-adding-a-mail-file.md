---
id: dec.2026-11-24.clavia-asks-before-adding-a-mail-file
kind: decision
title: A file in the requester's mail reply: Clavia asks first, like Slack, in an email of its own
status: agreed
---

# A file in the requester's mail reply: Clavia asks first, like Slack, in an email of its own

## 1. Question
A file is in the requester's mail reply. How is it added to the request?

## 2. Choice

```decision
id: dec.2026-11-24.clavia-asks-before-adding-a-mail-file
question: A file is in the requester's mail reply. How is it added to the request?
options: [the same as Slack: the passed-on email also asks whether to add the file, and whether it is a new version, and the file is added on a yes | the same as Slack, in an email of its own from a ninth template | added at once as one of the request's documents, with no ask]
chosen: the same as Slack, in an email of its own from a ninth template
reason: pm:answers.md "Ask first, like Slack"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-activity-mail-a-file-in-a-reply]
changes: [legal-activity.take-channel-reply.r.a-file-in-a-mail-reply, legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing, kind.intake-mail-template.file-ask, feat.intake-channels.scope.mail-the-requester-answers]
may_change_if: the PM wants the ask folded into the passed-on email, or a file added with no ask
```

## 3. Why
Aashima Chopra answered on 2026-11-24 "Ask first, like Slack". So mail works as dec.2026-11-21.clavia-asks-before-adding-a-thread-file and dec.2026-11-21.clavia-asks-before-filing-a-next-version say: Clavia asks whether to add the file, and whether it is a new version, and adds it only on a yes. Every email Clavia sends is made from a template (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), and none was for this ask, so it gets one: kind.intake-mail-template.file-ask. A no, or no answer, works as in Slack (dec.2026-11-21.a-thread-file-not-added-stays-on-the-line).
