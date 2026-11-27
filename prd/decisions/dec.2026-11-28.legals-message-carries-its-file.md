---
id: dec.2026-11-28.legals-message-carries-its-file
kind: decision
title: Legal's message to the requester carries a file again, posted with it under "Message from <name>"
status: agreed
---

# Legal's message to the requester carries a file again, posted with it under "Message from <name>"

## 1. Question
The Slack doc named on 2026-11-28 posts legal's message with any file legal attached under it. On 2026-11-23 a comment carried no document. Which holds?

## 2. Choice

```decision
id: dec.2026-11-28.legals-message-carries-its-file
question: The Slack doc named on 2026-11-28 posts legal's message with any file legal attached under it. On 2026-11-23 a comment carried no document. Which holds?
options: [File goes with it, as the doc shows: legal can attach a file to a comment that tags the requester, and it is posted with the message, under "Message from <name>", in the thread | A comment carries no document, as you ruled on 2026-11-23]
chosen: File goes with it, as the doc shows: legal can attach a file to a comment that tags the requester, and it is posted with the message, under "Message from <name>", in the thread
reason: pm:answers.md "legal can attach a file to a comment that tags the requester, and it is posted with the message"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: [q.legal-activity-channel-legals-message-carries-a-file]
replaces: [dec.2026-11-23.a-comment-carries-no-document]
changes: [legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document, screen.request-page.say-box, screen.request-page.more-message, feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source]
may_change_if: the PM wants legal's message to be words only again
```

## 3. Why
Nishtha Sharma picked it on a card on 2026-11-28, following the Slack doc she named that day
(proto:slack-v3/message-formats.md "any file legal attached shows under it as a Slack file"). It
takes back her own ruling of 2026-11-23, so legal-activity.send-reply-to-channel.r.its-files-go-with-it
is live again and legal-activity.send-reply-to-channel.r.a-comment-carries-no-document is removed.
The comment box and the Message [Requester] composer get an Attach button back. Where the file is
kept, and whether the requester view shows it, is not said: that is
q.legal-activity-channel-where-legals-file-is-kept, and until it is answered the file is posted and
nothing more is decided. Teams and mail are dec.2026-11-28.legals-file-goes-on-every-source.
