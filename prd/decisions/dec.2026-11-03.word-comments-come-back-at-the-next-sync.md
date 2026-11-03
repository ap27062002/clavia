---
id: dec.2026-11-03.word-comments-come-back-at-the-next-sync
kind: decision
title: Word comments come back at the next sync, every minute, without waiting for the file to go idle
status: agreed
---

# Word comments come back at the next sync, every minute, without waiting for the file to go idle

## 1. Question
dec.2026-11-01.sync-timing-matches-the-code had a comment made in Word wait for the file's
10-minute idle window, read by a timer every 5 minutes, so a comment took 10 to 15 minutes to show
in Clavia. The PM filed LB-422: "The comments sync between word and app takes a lot of time". How
soon should a Word comment come back, and does Word's text change with it?

## 2. Choice

```decision
id: dec.2026-11-03.word-comments-come-back-at-the-next-sync
question: How soon does a comment made in Word come back into Clavia, and what still waits for the idle window?
options: [comments come back at the next sync and the timer runs every minute, so about a minute; Word's text still becomes a version only after the 10-minute idle window (recommended); comments and text both come back at the next sync, every minute (a version for every minute of typing); keep the 10-minute idle window for both and only run the timer every minute (5 to 11 minutes)]
chosen: comments come back at the next sync and the timer runs every minute, so about a minute; Word's text still becomes a version only after the 10-minute idle window
reason: pm:request-2026-11-03-word-comment-sync-speed.md "The comments sync between word and app takes a lot of time"
door: two-way
decided_by: the developers (Naman Kumar, LB-422), on Apoorva Ankit's request in LB-422; the one-minute shape is for her to confirm; step: recommended
date: 2026-11-03
answers: []
changes: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread, legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways, dec.2026-11-01.sync-timing-matches-the-code, dec.2026-11-02.an-editor-session-closes-on-idle, legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~legal-comment.l.document, legal-comment.sync-comment~legal-comment.l.request]
may_change_if: SharePoint's own change notifications are used instead of a timer, which would bring a comment back in seconds; or a minute's timer proves too costly for the number of open sessions
```

## 3. Why

**Comments and text wait for different reasons.** The idle window exists so a version is made
once a person stops typing, not one per minute of typing. A comment has no such reason to wait:
reading it in creates or updates a thread and changes no version. So the sync reads a live file's
comments as soon as it sees the file changed, and leaves its new text, if any, for the idle sync.

**What stays the same.** A locked document's changes are not taken back; a closed session is
handled as dec.2026-11-02.an-editor-session-closes-on-idle says; Clavia's own comments still wait
while Word has changes the sync has not read. A comment-only change in Word no longer holds those
pushes back for 10 minutes, because it is read at the next sync.

**Measured.** On orbit, a Word comment reached Clavia in 90 s with the timer alone, where the
LB-422 comment took 13 minutes. A text edit with a comment: the comment in 100 s, no version until
the idle window passed.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
