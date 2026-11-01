---
id: dec.2026-11-01.resolve-reopen-notifies-author-and-assignee
kind: decision
title: Resolving or reopening a comment thread notifies both its author and its assignee
status: agreed
---

# Resolving or reopening a comment thread notifies both its author and its assignee

## 1. Question
Neither the real backend nor the prototype sends anything when a thread is resolved or reopened —
no email, no push, nothing: the automation's `activity` return is a store write, and the prototype's
`wcSet` only toasts the person who pressed the control. Should the thread's author, its assignee, or
both be told?

## 2. Choice

```decision
id: dec.2026-11-01.resolve-reopen-notifies-author-and-assignee
question: Should the thread's author, its assignee, or both be told when a thread is resolved or reopened?
options: [nobody is told, the way both builds do it today (recommended); tell the assignee only, since they are the one holding the thread; tell the author only, since it was raised on their behalf; tell both]
chosen: tell both
reason: pm:answers.md:167 "tell both the author and the assignee"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-comment-resolve-reopen-notify]
changes: [q.legal-comment-resolve-reopen-notify]
may_change_if: the two are the same person, in which case one notification suffices rather than two identical ones
```

## 3. Why

**Not the recommended option, and deliberately so.** The recommended option matched what both the
prototype and the real backend already do — nothing is sent — on the ground that neither build has
any notification mechanism for this object to begin with. The PM's own answer asks for both sides of
the thread to be told, wider than either of the narrower single-audience options.

**Not built anywhere yet.** `legal-comment.r.resolving-or-reopening-notifies-author-and-assignee`
carries this as `ours: no-code-yet`, since the automation's own return is a store write and the
prototype's own toast only reaches the person at the keyboard — this is new ground, not a repair.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).

