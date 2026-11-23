---
id: dec.2026-10-29.only-the-legal-side-may-be-given-a-request
kind: decision
title: A request may be given only to somebody on the legal side, and the picker offers nobody else
status: agreed
---

# A request may be given only to somebody on the legal side, and the picker offers nobody else

## 1. Question
Who may a request be given to? The walkthrough said the picker searches the legal team and said
nothing about who else might appear in it (q.obj-lb-request-assign-who-may-be-picked).

## 2. Choice

```decision
id: dec.2026-10-29.only-the-legal-side-may-be-given-a-request
question: Who may a request be given to?
options: [any member on the legal side, and the picker offers nobody else; any member on the legal side, and a legal admin may also pick somebody outside it, recorded as an override; any member at all, on the grounds that who may work a request is a matter for the people in it and not for a stored test]
chosen: any member on the legal side, and the picker offers nobody else
reason: the PM answered it, pm:answers.md "any member on the legal side, and the picker offers nobody else". Since dec.2026-11-19.side-and-level-roles-given-by-six-teams, on the legal side means holding the Legal access role named in the settings row's legalAccess.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-29
answers: [q.obj-lb-request-assign-who-may-be-picked]
changes: []
keeps_today: the rule obj-lb-request.assign.r.only-the-legal-side-may-be-picked already says this answer; this page only records who gave it, so LB-995's slice can name it
door_tests:
- stored data: no, the request keeps the same assignee field
- people part way: no, nobody is part way through a pick
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: no
- permissions: yes, it limits who may be given a request, so a person decided it
```

## 3. Why
The PM's answer row is the decision. A request sitting with somebody who cannot work it is the thing
the answer prevents. The rule that carries it is
obj-lb-request.assign.r.only-the-legal-side-may-be-picked; LB-995 built it on the picker and in
`Legal Intake | Update Field`.
