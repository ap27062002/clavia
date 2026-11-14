---
id: dec.2026-11-14.word-tag-person-told-in-app-and-email
kind: decision
title: The person a Word tag names is told in the app and by email
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# The person a Word tag names is told in the app and by email

## 1. Question
From slice.legal-comment-word-tags-and-deal-team (`q.legal-comment-word-tag-tell-the-person` on legal-comment.sync-comment): How should the person a Word tag names be told, and may the message quote the comment's words?

## 2. Choice

```decision
id: dec.2026-11-14.word-tag-person-told-in-app-and-email
question: How should the person a Word tag names be told, and may the message quote the comment's words?
options: [an in-app notice only; an in-app notice and an email; a Teams message]
chosen: an in-app notice and an email
reason: pm:answers.md "In the app and email"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-14
answers: [q.legal-comment-word-tag-tell-the-person]
changes: []
keeps_today: nothing is built here; the notice is built separately. Whether the email may quote the comment is still open (q.legal-comment-word-tag-email-quotes-the-comment)
may_change_if: the PM answers the email-quoting question, or Teams is wanted later
```

## 3. Why
Apoorva Ankit, the PM, answered this on 2026-11-14 in chat, relayed by Vinay Khatri. Her words, as she
wrote them, are the reason in section 2, and the row for this question in `prd-work/pm/answers.md`.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
