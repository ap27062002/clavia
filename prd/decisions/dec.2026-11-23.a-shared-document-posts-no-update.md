---
id: dec.2026-11-23.a-shared-document-posts-no-update
kind: decision
title: A document legal shares posts no update and no file: the requester view lists it, and the requester cannot open it
status: agreed
---

# A document legal shares posts no update and no file: the requester view lists it, and the requester cannot open it

## 1. Question
A document or a new version legal shares is on the requester view. Does anything about it go into the request's thread, in a direct message with Clavia or in a channel?

## 2. Choice

```decision
id: dec.2026-11-23.a-shared-document-posts-no-update
question: A document or a new version legal shares is on the requester view. Does anything about it go into the request's thread, in a direct message with Clavia or in a channel?
options: [no: a shared document's file is confidential, so a direct message gets the line and a link to the requester view too, and no file leaves the app | yes: the file is still attached in a direct message, as you chose on 2026-11-21 | the file goes into a direct message only when legal marks the document as fine to share]
chosen: no file leaves the app, in a direct message or a channel, and no thread update is posted for a document shared or changed; the requester view lists the document and the requester cannot open it
reason: pm:answers.md "in requester view even if the user see the document they cannot open it. So no update required for change in request"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-23
answers: [q.legal-activity-channel-a-shared-file-in-a-direct-message-now]
replaces: [dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message]
changes: [legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either, legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file, legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted, feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread, feat.intake-requester-view.scope.shared-documents]
may_change_if: the PM wants a line about a shared document posted in the thread again
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-23, in her own words rather than one of the three options. Said of a document legal shares on a request: on the requester view the requester sees the document listed but cannot open it, so no file ever leaves the app, in a direct message or in a channel, and no update is posted in the thread for a document being shared or changed. It replaces dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message, whose file in a direct message and line and link in a channel both go. It narrows dec.2026-11-21.every-requester-view-update-goes-to-the-thread for documents only, and every other update still goes. The requester view already lists every document with no download (feat.intake-requester-view.scope.shared-documents); her words make that a rule of this feature rather than only out of scope this run.
