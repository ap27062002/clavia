---
id: dec.2026-12-01.a-requester-sees-their-own-on-the-intake-list
kind: decision
title: Somebody not on the legal team may open the Intake list, and it shows only the requests they submitted
status: agreed
---

# Somebody not on the legal team may open the Intake list, and it shows only the requests they submitted

## 1. Question
May a person who is not on the legal team open the Intake list and see only the requests they raised?

## 2. Choice

```decision
id: dec.2026-12-01.a-requester-sees-their-own-on-the-intake-list
question: May a person who is not on the legal team open the Intake list and see only the requests they raised?
options: [yes, scoped to Submitted by them, as you said | no: they see their requests only on each request's requester view]
chosen: yes, scoped to Submitted by them, as you said
reason: pm:answers.md "yes, scoped to Submitted by them, as you said"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: [q.feat-intake-list-a-requester-sees-their-own]
changes: [feat.intake-list.scope.a-requester-sees-their-own]
may_change_if: the PM wants the Intake list kept to legal again
```

## 3. Why
Nishtha Sharma answered on a card on 2026-12-01, after saying View All Requests ↗ opens the Intake
list (pm:request-2026-12-01-plain-email-format.md "they can view intake list"). The book already let a
requester read each request they raised; this opens the list too, narrowed to Submitted by them, so
nothing a requester could not already open is shown. It is a permission, so a one-way door. The rules
for how the list narrows, which views and filters a requester sees, and what an empty list says are
not yet written on the Intake list's action pages; they follow from this scope row.
