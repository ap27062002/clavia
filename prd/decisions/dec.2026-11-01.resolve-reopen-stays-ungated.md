---
id: dec.2026-11-01.resolve-reopen-stays-ungated
kind: decision
title: Resolve, reopen and status stay open to anyone who can reach the request
status: agreed
---

# Resolve, reopen and status stay open to anyone who can reach the request

## 1. Question
`resolve`, `reopen` and the free-form `status` op on `Legal Intake | Change Comment` test the caller
against nothing at all: anybody who can call the automation can resolve, reopen or set the status of
any thread, authored by anyone, on any request they can reach. The prototype's own menu agrees for
resolve and reopen, and goes further — its Delete thread checks nobody either, where the real
backend limits delete to the thread's own author. Who should be able to resolve or reopen someone
else's thread: anyone, only the author and assignee, or only the deal team?

## 2. Choice

```decision
id: dec.2026-11-01.resolve-reopen-stays-ungated
question: Who may resolve or reopen someone else's comment thread?
options: [only the thread's own author or its current assignee, the same narrower circle edit and delete already use on this object (recommended); the deal team as a whole, wider than author/assignee but narrower than everyone; anyone who can already reach the request, the way both builds do it today; leave it for devs]
chosen: anyone who can already reach the request, the way both builds do it today
reason: pm:answers.md:168 "anyone who can already reach the request, the way both builds do it today"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-comment-resolve-reopen-permissions]
changes: [q.legal-comment-resolve-reopen-permissions]
may_change_if: the deal team or the counterparty gains any seat on a request that is narrower than full legal access, at which point an ungated resolve/reopen reaches further than a person's own scope should
```

## 3. Why

**Superseded by shipped code, same day.** Version 8 of `Legal Intake | Change Comment` — saved
after this decision was recorded — now refuses `resolve`, `reopen` and `status` to anyone who is
not "legal" (a member whose role is admin or lawyer) or the thread's own author, the opposite of
what this decision chose. Whether this decision still stands, or the shipped gate is the newer call
to keep, is asked fresh as
[q.legal-comment-resolve-reopen-gate-now-shipped](../part-4-requests/legal-comment/00-about.md).


**Not the recommended option.** The recommended option would have narrowed resolve and reopen to
the same author-or-assignee circle `edit` and `delete` already use. The PM's answer keeps today's
wider behaviour instead: this is a closing of the question, not an open gap left for later —
`legal-comment.conflict.resolve-reopen-untested-edit-delete-are` is settled by this decision rather
than left asking.

**What this does not touch.** `delete` keeps its own existing author-only test on the real backend
(`only its author can delete a thread`); this decision is about `resolve`, `reopen` and the
free-form `status` op only. The prototype's own looser delete (tests nobody) is a separate,
unresolved difference between the two builds, still open as part of
[q.legal-comment-delete-confirmation](../part-4-requests/legal-comment/00-about.md).

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
