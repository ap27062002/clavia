---
id: dec.2026-11-05.a-resolve-while-open-in-word-says-close-and-wait
kind: decision
title: A resolve made in Clavia while the document is open in Word says Word shows it once everyone has closed it
status: agreed
---

# A resolve made in Clavia while the document is open in Word says Word shows it once everyone has closed it

## 1. Question
LB-433: a thread resolved in Clavia stayed open in Word. Naman Kumar found the cause: while a
document is open in Word, SharePoint locks its file and refuses Clavia's write.
`Legal Document | SharePoint` v10 now retries in the background and saves once SharePoint releases
the file, which can take up to an hour after Word is closed. What should a person see?

## 2. Choice

```decision
id: dec.2026-11-05.a-resolve-while-open-in-word-says-close-and-wait
question: What does Clavia say when a thread is resolved while its document is open in Word, and SharePoint will not take the change until Word is closed?
options: [close-and-wait, made clear on screen (small UI change); other options Naman Kumar offered on LB-433]
chosen: close-and-wait, made clear on screen (small UI change)
reason: pm:answers.md "Close-and-wait, made clear on screen (small UI change)"
door: one-way
decided_by: Apoorva Ankit (Atlas LB-433 reply, 2026-11-05)
date: 2026-11-05
answers: [q.legal-comment-a-resolve-while-open-in-word]
changes: [legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait, legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways]
may_change_if: the PM team wants Clavia's resolve to reach an open Word window (for example through the Word add-in), which her answer leaves for later with "for now"
```

## 3. Why
**One-way door.** It is a message to real people about where their change has reached. The PM
chose it, for now.

**When it shows.** Of all the stored data, only `legal_document.editorFile` tells the app that
somebody has the file in Word: its session is live when a file is up, not gone, and was opened after
the session last closed. `Legal Intake | Change Comment` gives no word on whether its push reached
the file, so a refused write and a landed one look alike to the app. The developers took the
session as the signal, for a thread on the version the Word file holds (`editorFile.version`); a
thread on another version is not in the file, so its resolve keeps the plain words. The cost: a session closed by the idle timer while Word is still
open shows no message although SharePoint may still refuse the write.

**What stays the same.** The pull direction is untouched
(dec.2026-11-03.word-comments-come-back-at-the-next-sync). Her answer is about a resolve; the
reopen is put back to her (q.legal-comment-a-reopen-while-open-in-word).

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
