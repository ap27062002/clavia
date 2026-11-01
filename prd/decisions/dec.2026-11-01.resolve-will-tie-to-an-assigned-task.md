---
id: dec.2026-11-01.resolve-will-tie-to-an-assigned-task
kind: decision
title: Resolving a thread will tick off its assigned task, once a task record exists to tie it to
status: agreed
---

# Resolving a thread will tick off its assigned task, once a task record exists to tie it to

## 1. Question
A thread may carry an assignee, the person who has it to answer, but neither build ties resolving a
thread to any task record, because neither build has one: `legal_comment` names no task, and no task
object names a comment. Should resolving a thread also tick off whatever task it is attached to, and
the reverse?

## 2. Choice

```decision
id: dec.2026-11-01.resolve-will-tie-to-an-assigned-task
question: Should resolving a comment thread also tick off its assigned task, and the reverse?
options: [no such link exists today and none is added; resolving and the assignee stay as they are (recommended); add the link, once a task record this app tracks separately from the comment exists to tie it to]
chosen: add the link, once a task record this app tracks separately from the comment exists to tie it to
reason: pm:answers.md:169 "add the link, once a task record this app tracks separately from the comment exists to tie it to"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-comment-resolve-ties-to-assigned-task]
changes: [q.legal-comment-resolve-ties-to-assigned-task, q.legal-comment-which-task-record-resolve-ties-to, legal-comment.r.resolving-clears-the-assignee]
may_change_if: this part's book ever gains a task thing of its own, which this decision does not create
```

## 3. Why

**Not the recommended option, and not yet buildable.** The PM wants the link, but there is nothing
on either side of it to connect today: `legal-comment.f.assignee` names a platform user, not a task,
and no part of this book has a task thing a comment could point at. `legal-comment.f.assignee`
itself is the closest thing to "a task" this object carries — it is who has the thread to answer —
and whether that is what "its assigned task" means, or whether a separate task record is wanted
instead, is not settled by this answer. That is asked fresh as
[q.legal-comment-which-task-record-resolve-ties-to](../part-4-requests/legal-comment/00-about.md),
with the assignee-is-the-task reading recommended since it needs nothing new built.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
