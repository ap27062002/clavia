---
id: dec.2026-11-14.sign-out-keeps-every-browser-value
kind: decision
title: Sign out clears nothing the app keeps in the browser
status: agreed
---

# Sign out clears nothing the app keeps in the browser

## 1. Question
On LB-573 the book asked whether signing out should clear what the app keeps in the browser: which
chat each playbook and document last opened, the Word add-in's undo copies, the rail's fold, the
tracked-typing choice, the language, the Legal admin switch, and the per-person marks that ask
someone to restart an approval after editing a version waiting for approval.

## 2. Choice

```decision
id: dec.2026-11-14.sign-out-keeps-every-browser-value
question: Should signing out clear what the browser keeps?
options: [clear everything the app keeps in the browser about the person, including the approval marks; clear what is not kept per person and keep the per-person approval marks; clear only the Legal admin switch and leave the rest; keep them all as they are today]
chosen: keep them all as they are today
reason: pm:answers.md "keep them all as they are today: sign out clears nothing the app keeps in the browser"
door: one-way
decided_by: person: Nishtha Sharma (Atlas LB-573, comment e_6af46ada2a78505607e2d99f), 2026-11-11
date: 2026-11-11
answers: [q.rail-sign-out-browser-data]
cases: [screen.rail.sign-out.k.browser-data, hp.browser-data]
row_answer: keep
changes: []
may_change_if: a shared-computer complaint shows the next person reading the last one's browser data
```

## 3. Why
Nishtha Sharma answered plainly on Atlas LB-573: "Keep them all as today". Sign out ends the session
at the server; it clears none of the per-browser state the app keeps, including the per-person
approval-restart marks, so nobody loses that ask by signing out.
