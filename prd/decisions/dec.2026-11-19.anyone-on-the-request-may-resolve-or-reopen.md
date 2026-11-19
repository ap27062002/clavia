---
id: dec.2026-11-19.anyone-on-the-request-may-resolve-or-reopen
kind: decision
title: The resolve, reopen and status gate is reverted: anyone who can reach the request may use them
status: agreed
---

# The resolve, reopen and status gate is reverted: anyone who can reach the request may use them

## 1. Question
dec.2026-11-01.resolve-reopen-stays-ungated settled, from the PM's own answer, that resolve, reopen and the free-form status op stay open to anyone who can reach the request. Version 8 of `Legal Intake | Change Comment` — saved after that answer — now refuses all three to anyone who is not "legal" (then a member whose role was admin or lawyer; since version 12 a caller holding an app Legal role, dec.2026-11-02.no-member-records) or the thread's own author, and gives `create` and `reply` their own new gates too. The decision and the shipped code disagree. Does the decided answer stand, so the new gate on resolve/reopen/status is a code error to be reverted, or does the shipped gate reflect a later call the PM wants to keep, overriding dec.2026-11-01.resolve-reopen-stays-ungated?

## 2. Choice

```decision
id: dec.2026-11-19.anyone-on-the-request-may-resolve-or-reopen
question: Does the decided answer stand, so the new gate on resolve/reopen/status is a code error to be reverted, or does the shipped gate reflect a later call the PM wants to keep, overriding dec.2026-11-01.resolve-reopen-stays-ungated?
options: [the decided answer stands: revert resolve/reopen/status to ungated, matching dec.2026-11-01.resolve-reopen-stays-ungated; keep the shipped gate: legal or the thread's own author may resolve, reopen or set status, and the decision is superseded (recommended, since it is already built and deployed); keep the shipped gate for resolve/reopen/status, but revisit create's new "legal only" gate and reply's new mention/author/legal gate separately, since neither was asked about before]
chosen: the decided answer stands: revert resolve/reopen/status to ungated, matching dec.2026-11-01.resolve-reopen-stays-ungated
reason: pm:answers.md "go back to the decision: the gate is reverted and anyone who can reach the request may close a thread, open it again or set its status"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-comment-resolve-reopen-gate-now-shipped]
changes: [legal-comment.r.anyone-on-the-request-may-resolve-or-reopen, screen.request-page.comment-status]
may_change_if: the PM wants the create and reply gates looked at on their own
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-663 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. 
