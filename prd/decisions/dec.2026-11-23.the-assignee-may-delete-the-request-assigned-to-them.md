---
id: dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them
kind: decision
title: A legal admin deletes any request, and the person a request is assigned to deletes that one, whatever their level
status: agreed
---

# A legal admin deletes any request, and the person a request is assigned to deletes that one, whatever their level

## 1. Question
Who may delete a request: a legal admin only, as the book has said and the code holds since 2026-11-03, or the assignee too?

## 2. Choice

```decision
id: dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them
question: Who may delete a request: a legal admin only, as the book has said and the code holds since 2026-11-03, or the assignee too?
options: [a legal admin only, and nobody else sees Delete at all, as answered on 2026-10-29 | a legal admin, or the person the request is assigned to, whatever their level | the assignee only, so a legal admin who is not the assignee loses Delete]
chosen: a legal admin, or the person the request is assigned to, whatever their level
reason: pm:answers.md "a legal admin may delete any request, and the person a request is assigned to may delete that one whatever their level; this withdraws the legal-admin-only answer of 2026-10-29"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-23
answers: [q.legal-request-delete-who-may-is-widened-to-the-assignee]
changes: [legal-request.delete.r.only-a-legal-admin-may-delete]
may_change_if: the PM wants Delete back in an admin's hands alone
```

## 3. Why
Apoorva Ankit chose this on 2026-11-23 from row R-15 of the role test sheet of 21 November, which expects a Legal Non Admin to delete a request when they are its assignee.

**It withdraws her own answer of 2026-10-29** — `pm:answers.md "a legal admin only, and nobody else sees Delete at all"`, decided under dec.2026-10-27.pm-is-the-reference. That answer is not merely extended here. It said nobody else sees Delete *at all*, and this gives the control to a Senior or a Junior who holds the assignment.

**It reverses working code at both ends.** The automation has turned away every caller but a legal admin since 2026-11-03, and both Delete controls have been drawn for one alone since 2026-11-04. Both have to be widened, so the devs are undoing a gate that was built to this book's own instruction, not fixing a defect. That belongs in front of them deliberately rather than as a line in a diff.

**What it hands a non-admin is unrecoverable.** legal-request.delete.md already records that the delete is not atomic: the platform offers no transaction across objects, children go before the parent, and a failure part way through leaves rows gone for good, so a refusal from the action does not mean nothing happened. Until today the only people who could reach that were admins. Whether a Junior assignee should hold an action with that failure mode is not re-asked here — the PM was shown the not-atomic note when she chose.

**An unassigned request still has an admin.** The narrower third option was rejected for that reason: it would have left a request with no assignee that nobody could delete.
