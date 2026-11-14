---
id: dec.2026-11-14.word-tag-add-is-to-the-whole-request
kind: decision
title: Add to deal team from a Word tag makes the person a stakeholder on the whole request
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Add to deal team from a Word tag makes the person a stakeholder on the whole request

## 1. Question
From slice.legal-comment-word-tags-and-deal-team (`q.legal-comment-word-tag-add-grants-the-request` on legal-comment.sync-comment): Add to deal team makes the tagged person a stakeholder on the whole request, the same as the Deal Team tab. Is that right?

## 2. Choice

```decision
id: dec.2026-11-14.word-tag-add-is-to-the-whole-request
question: Add to deal team makes the tagged person a stakeholder on the whole request, the same as the Deal Team tab. Is that right?
options: [yes, the same add as the Deal Team tab; no, let them see only this thread without joining the deal team]
chosen: yes, the same add as the Deal Team tab
reason: pm:answers.md "Yes on the whole request"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-14
answers: [q.legal-comment-word-tag-add-grants-the-request]
changes: []
keeps_today: the prompt already calls the same Change Deal Team add as the Deal Team tab
may_change_if: a per-thread grant is ever wanted
```

## 3. Why
Apoorva Ankit, the PM, answered this on 2026-11-14 in chat, relayed by Vinay Khatri. Her words, as she
wrote them, are the reason in section 2, and the row for this question in `prd-work/pm/answers.md`.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
