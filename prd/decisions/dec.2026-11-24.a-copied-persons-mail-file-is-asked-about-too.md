---
id: dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too
kind: decision
title: A file from somebody copied on the mail is added the same way as the requester's file
status: agreed
---

# A file from somebody copied on the mail is added the same way as the requester's file

## 1. Question
A person copied on the mail thread sends a file in a reply-all. Does their file reach the request, as the requester's would?

## 2. Choice

```decision
id: dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too
question: Somebody copied on a request's mail thread replies to everyone with a file. Is their file added to the request too?
options: [yes: their file is added the same way as a file in the requester's own reply | no: their words land, and the file stays on their line only | only when they are inside the company]
chosen: yes: their file is added the same way as a file in the requester's own reply
reason: pm:answers.md "Yes, the same as the requester's file"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-activity-mail-a-file-from-somebody-copied]
changes: [legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply, feat.intake-channels.scope.mail-the-requester-answers]
may_change_if: the PM wants only the requester's files added
```

## 3. Why
Aashima Chopra picked the recommended option on 2026-11-24: "Yes, the same as the requester's file". So the file is asked about first, as a file in the requester's own reply is (dec.2026-11-24.clavia-asks-before-adding-a-mail-file), from the file-ask template. As in Slack, the person who posted it is the one asked (dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it).
