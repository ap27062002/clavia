---
id: dec.2026-11-24.a-comment-carries-no-document-in-mail-too
kind: decision
title: A comment carries no document in mail too
status: agreed
---

# A comment carries no document in mail too

## 1. Question
On a request raised from a mail, do the attachments on legal's comment or Message [Requester] go with the email, and does the Attach button come back?

## 2. Choice

```decision
id: dec.2026-11-24.a-comment-carries-no-document-in-mail-too
question: On a request raised from a mail, do the attachments on legal's comment or Message [Requester] go with the email, and does the Attach button come back?
options: [the attachments go with it: the Attach button comes back on the comment box and on Message [Requester], and the files are attached to the email and shown on the requester view (Aashima Chopra's words of 2026-11-24) | a comment carries no document, for mail too (Nishtha Sharma's ruling of 2026-11-23) | only Message [Requester] carries files; a comment stays words only]
chosen: a comment carries no document, for mail too (Nishtha Sharma's ruling of 2026-11-23)
reason: pm:answers.md "keep as it as in current PRD, dont change anything"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-activity-mail-a-comment-carries-its-attachments]
changes: [legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it, feat.intake-channels.scope.mail-legal-asks-the-requester]
may_change_if: the PM wants files sent with legal's message again
```

## 3. Why
It is not the recommended option. The PM kept the book as it was (pm:answers.md "keep as it as in current PRD"). dec.2026-11-23.a-comment-carries-no-document holds for mail as it does for Slack and Teams: legal's email carries words only, and neither the comment box nor Message [Requester] has an Attach button. The rule that sent the attachments by email is removed. legal-activity.send-reply-to-channel.r.a-comment-carries-no-document is not changed: it already covers every source.
