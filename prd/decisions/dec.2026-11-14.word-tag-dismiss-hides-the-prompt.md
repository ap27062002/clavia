---
id: dec.2026-11-14.word-tag-dismiss-hides-the-prompt
kind: decision
title: Dismiss hides the Word tag prompt for the person who pressed it, and keeps the tag
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Dismiss hides the Word tag prompt for the person who pressed it, and keeps the tag

## 1. Question
From slice.legal-comment-word-tags-and-deal-team (`q.legal-comment-word-tag-dismiss` on legal-comment.sync-comment): On a thread that tags someone off the deal team, what should Dismiss do?

## 2. Choice

```decision
id: dec.2026-11-14.word-tag-dismiss-hides-the-prompt
question: On a thread that tags someone off the deal team, what should Dismiss do?
options: [hide the prompt for the person who pressed it only, the tag stays saved; hide it for all of legal; remove the tag from the thread]
chosen: hide the prompt for the person who pressed it only, the tag stays saved
reason: pm:answers.md "Dismiss hides the prompt"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-14
answers: [q.legal-comment-word-tag-dismiss]
changes: [legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention]
keeps_today: the app hides it per user id in the browser and writes nothing
may_change_if: the PM wants a dismissal to follow the person across browsers, or to hide it for everyone
```

## 3. Why
Apoorva Ankit, the PM, answered this on 2026-11-14 in chat, relayed by Vinay Khatri. Her words, as she
wrote them, are the reason in section 2, and the row for this question in `prd-work/pm/answers.md`.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
