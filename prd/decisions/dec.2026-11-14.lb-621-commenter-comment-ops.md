---
id: dec.2026-11-14.lb-621-commenter-comment-ops
kind: decision
title: Any chat role reads, comments, replies, resolves and reopens a playbook's comments, as anyone who may see a live playbook does today
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Any chat role reads, comments, replies, resolves and reopens a playbook's comments, as anyone who may see a live playbook does today

## 1. Question
For LB-621, slice.lb-621-commenter-chat (`questions.md`, `q.lb-621-commenter-comment-ops`) asked:
the playbook's comments now let in anyone with a role on the playbook's chat (Admin, Contributor
or Commenter), on a draft too, through one server gate for every comment action, so a Commenter
may list, add, reply to, resolve and reopen threads, the owner's included; editing and deleting
stay the author's own. Should a Commenter on the chat keep every one of these, or only some?

## 2. Choice

```decision
id: dec.2026-11-14.lb-621-commenter-comment-ops
question: Should a Commenter on a playbook's chat keep every comment op (read, add, reply, resolve, reopen), or only some?
options: [keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today; a Commenter reads, adds and replies, and only the owner, an Admin or a Contributor resolves and reopens; a Commenter reads and adds only, with no reply, resolve or reopen]
chosen: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today
reason: pm:answers.md "keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.lb-621-commenter-comment-ops]
changes: []
keeps_today: the gated comments automation (Legal Playbook / Comments v5) already opens resolve to anyone who may comment (dec.2026-11-02.playbook-comments-are-legal-comments), and this answer keeps the one gate the same for every chat role, with no split by op
may_change_if: the per-op action pages for the comments gate (out of this slice, slice.legal-comment-playbook-comments-action-pages) find a reason to split who may resolve or reopen from who may comment
```

## 3. Why
Sujal Aggarwal gave this answer on 2026-11-14, after a call with Nishtha Sharma, QA, on Atlas
LB-621. It keeps the comments gate consistent with what anyone who may already see a live
playbook can do today, as `dec.2026-11-02.playbook-comments-are-legal-comments` already settled
for resolve in general, before LB-621 tied who may comment to the chat's three roles specifically.
Edit and delete stay the author's own under every reading, so this answer only confirms list, add,
reply, resolve and reopen for all three chat roles, the owner's thread included.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
