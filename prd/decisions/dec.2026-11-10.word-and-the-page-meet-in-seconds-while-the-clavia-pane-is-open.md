---
id: dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open
kind: decision
title: Word and the request page meet in seconds while the Clavia pane is open in Word
status: agreed
---

# Word and the request page meet in seconds while the Clavia pane is open in Word

## 1. Question
LB-535 and LB-433: changes took about 10 minutes, then about a minute, to cross between Word and
Clavia. The PM asked for under 10 seconds, for the words and for comment changes. SharePoint and
Word for the web write the file about once a minute, so a sync that reads the file cannot meet it.

## 2. Choice

```decision
id: dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open
question: How do Word and the request page meet in under 10 seconds, for the words and for comment changes?
options: [through the Clavia pane in Word, which sends Word's words and writes the page's changes and comment changes every 2 seconds while it is open, the old timing standing while it is closed; keep reading the file, about a minute at best]
chosen: through the Clavia pane in Word, which sends Word's words and writes the page's changes and comment changes every 2 seconds while it is open, the old timing standing while it is closed
reason: pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "make it even less than 10s"
door: two-way
decided_by: Apoorva Ankit (Atlas LB-535 reply and LB-433 comment, 2026-11-10)
date: 2026-11-10
answers: []
changes: [legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds, legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open, legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds]
may_change_if: the PM team does not accept the Word user's name on what the pane writes (q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name), or Microsoft lets a file be written faster than once a minute
```

## 3. Why
**Two-way door.** It is timing: no stored shape, message or permission changes, and closing the
pane goes back to the old timing. The bound and the words are the PM's; the way is Naman Kumar's
(`Legal Document | Word Add-in`, `Legal Document | Sync Now`, both on orbit 2026-11-10).

**What it does not decide.** Whose name is on the tracked changes and replies the pane writes is a
one-way door and is asked back to the PM
(q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name). The close-and-wait
message of dec.2026-11-05.a-resolve-while-open-in-word-says-close-and-wait is unchanged: the page
cannot tell whether the pane is open, and with the pane closed the message is still true.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
