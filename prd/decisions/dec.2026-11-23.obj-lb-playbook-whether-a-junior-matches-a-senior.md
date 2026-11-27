---
id: dec.2026-11-23.obj-lb-playbook-whether-a-junior-matches-a-senior
kind: decision
title: A Legal Junior has exactly a Legal Senior's rights over playbooks
status: agreed
---

# A Legal Junior has exactly a Legal Senior's rights over playbooks

## 1. Question
Now that a Junior and a Senior are two level roles, does a Legal Junior have exactly a Senior's rights
over playbooks: create one, edit the ones they own and the ones whose chat they may open, publish their
own, and see what is shared with them? (q.obj-lb-playbook-whether-a-junior-matches-a-senior, held by
slice.legal-request-side-and-level-access through hp.unconfirmed-level-splits.)

## 2. Choice

```decision
id: dec.2026-11-23.obj-lb-playbook-whether-a-junior-matches-a-senior
question: Does a Legal Junior have exactly a Legal Senior's rights over playbooks?
options: [yes, a Junior matches a Senior exactly, as the book already has it | no, a Junior may create and edit but not publish, so a Senior or an Admin signs off what reviews use | no, a Junior may not create a playbook at all and only works on ones shared with them]
chosen: yes, a legal junior has exactly a legal senior's rights over playbooks: create one, edit the ones they own and the ones whose chat they may open, publish their own, and see what is shared with them
reason: the person's answer on a card, pm:answers.md "yes, a legal junior has exactly a legal senior's rights over playbooks: create one, edit the ones they own and the ones whose chat they may open, publish their own, and see what is shared with them"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-23
date: 2026-11-23
answers: [q.obj-lb-playbook-whether-a-junior-matches-a-senior]
changes: [obj-lb-playbook.c.may-create]
may_change_if: the PM team later wants a Junior's playbooks signed off by a Senior or an Admin before reviews use them
```

## 3. Why
Apoorva Ankit answered on 2026-11-23, picking the recommended option: a Legal Junior and a Legal Senior
have the same playbook rights. The book had treated the two the same since the start, and
obj-lb-playbook.c.may-create already lets any Legal role create a playbook (Legal Admin, Senior or
Junior), so no rule's words change. On a playbook the level is read for one thing only: whether the
person is an Admin. For the slice this settles hp.unconfirmed-level-splits on its Playbooks half: the
build keeps today's split, where a Junior and a Senior do the same playbook actions.
