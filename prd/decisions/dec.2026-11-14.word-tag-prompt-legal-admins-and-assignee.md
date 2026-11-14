---
id: dec.2026-11-14.word-tag-prompt-legal-admins-and-assignee
kind: decision
title: Only legal admins and the request's assignee are asked about a Word tag off the deal team
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Only legal admins and the request's assignee are asked about a Word tag off the deal team

## 1. Question
From slice.legal-comment-word-tags-and-deal-team (`q.legal-comment-word-tag-who-is-asked` on legal-comment.sync-comment): Who should see "Tagged in Word: <name> is not on the deal team" with Add to deal team?

## 2. Choice

```decision
id: dec.2026-11-14.word-tag-prompt-legal-admins-and-assignee
question: Who should see "Tagged in Word: <name> is not on the deal team" with Add to deal team?
options: [everyone in legal who opens the request; only legal admins and the request's assignee; everyone in legal, but never for a tag of another lawyer]
chosen: only legal admins and the request's assignee
reason: pm:answers.md "Lawyer admin and assignee"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-14
answers: [q.legal-comment-word-tag-who-is-asked]
changes: [legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team]
keeps_today: the server still strips the list for anyone outside legal; the app now draws the prompt and its count only for a legal admin (an Admin role, or the Legal team's Admin) and the assignee
may_change_if: the PM answers q.legal-comment-word-tag-other-lawyers-count in a way that changes who is listed
```

## 3. Why
Apoorva Ankit, the PM, answered this on 2026-11-14 in chat, relayed by Vinay Khatri. Her words, as she
wrote them, are the reason in section 2, and the row for this question in `prd-work/pm/answers.md`.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
