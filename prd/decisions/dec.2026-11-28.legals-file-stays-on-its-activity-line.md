---
id: dec.2026-11-28.legals-file-stays-on-its-activity-line
kind: decision
title: A file legal attaches to its message stays on that Activity line, is shown on the requester view, and is not a document of the request
status: agreed
---

# A file legal attaches to its message stays on that Activity line, is shown on the requester view, and is not a document of the request

## 1. Question
Legal can attach a file to a comment that tags the requester, or to a Message [Requester], and it goes out with the message. Where does the app keep that file, and does the requester view show it?

## 2. Choice

```decision
id: dec.2026-11-28.legals-file-stays-on-its-activity-line
question: Legal can attach a file to a comment that tags the requester, or to a Message [Requester], and it goes out with the message. Where does the app keep that file, and does the requester view show it?
options: [on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents | on the line, and also added to the request's documents as a document of its own | on the line only, and the requester view shows the message without the file]
chosen: on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents
reason: pm:answers.md "on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: [q.legal-activity-channel-where-legals-file-is-kept]
changes: [legal-activity.send-reply-to-channel.r.what-happens-to-legals-file]
may_change_if: the PM wants legal's files filed as documents of the request
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-11-28. The file is kept in the
line's attachments, which the add-note run already stores; the requester view shows it with the
message; the request's Documents tab does not list it, so documents still reach the requester only
as the request's own documents.
