---
id: dec.2026-11-14.word-tag-off-the-team-is-kept
kind: decision
title: A Word tag of someone off the deal team is kept, and legal is asked to add them
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# A Word tag of someone off the deal team is kept, and legal is asked to add them

## 1. Question
From slice.legal-comment-word-tags-and-deal-team (`q.legal-comment-word-tag-off-the-team-stored` on legal-comment.sync-comment): In Word, a comment can tag someone who is not on the request's deal team. Should Clavia keep that tag and ask legal to add the person, or drop it?

## 2. Choice

```decision
id: dec.2026-11-14.word-tag-off-the-team-is-kept
question: In Word, a comment can tag someone who is not on the request's deal team. Should Clavia keep that tag and ask legal to add the person, or drop it?
options: [keep it: the tag is saved, the person cannot read the thread until added, and legal is asked on the thread to add them; drop it: the tag is not saved, and legal must add the person and tag them again in Word]
chosen: keep it: the tag is saved, the person cannot read the thread until added, and legal is asked on the thread to add them
reason: pm:answers.md "Do not drop tha tag ask the user to add them"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-14
answers: [q.legal-comment-word-tag-off-the-team-stored]
changes: []
keeps_today: the draft of Legal Document | Word Comments already keeps the mention and lists the person in word.mentionsOutside
may_change_if: the PM decides tags in Word should be refused or stripped instead
```

## 3. Why
Apoorva Ankit, the PM, answered this on 2026-11-14 in chat, relayed by Vinay Khatri. Her words, as she
wrote them, are the reason in section 2, and the row for this question in `prd-work/pm/answers.md`.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
