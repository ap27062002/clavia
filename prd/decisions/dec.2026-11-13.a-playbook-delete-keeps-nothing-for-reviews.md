---
id: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews
kind: decision
title: A playbook delete keeps nothing for the contracts and reviews that name it, and only the owner or a legal admin deletes
status: agreed
---

# A playbook delete keeps nothing for the contracts and reviews that name it, and only the owner or a legal admin deletes

## 1. Question
Since 2026-11-09 every delete is complete. What does a contract review that pinned a deleted playbook's version get, and who exactly may delete? Atlas LB-642 ("Owner should be able to delete the file regardless of any condition") asked both again.

## 2. Choice

```decision
id: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews
question: What does a playbook delete keep for the contracts and reviews that name it, and who may delete?
options: [nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes | copy the pinned version's snapshot onto the review when the playbook is deleted; the owner or a legal admin deletes | the review keeps its gradings and shows the playbook, its version and its clause wordings as deleted; the owner or a legal admin deletes]
chosen: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes
reason: pm:answers.md "there is no contract playbook relation to be established". pm:answers.md "The playbook should be permanently deleted". pm:answers.md "only the playbook's owner, or a legal admin (on the Legal team and holding the Teams by Roles Admin role), may delete a playbook; nobody else".
door: one-way
decided_by: Harshal Kotti (in chat, 2026-11-13; for Atlas LB-642)
date: 2026-11-13
answers: [q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews, q.obj-lb-playbook-who-deletes-confirmed]
changes: [obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete, obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.c.delete-is-real, obj-lb-playbook.lb-playbook-archive-delete.t.list-item]
may_change_if: the firm must keep what a finished review graded against after its playbook is deleted
```

## 3. Why
Harshal Kotti answered in chat on 2026-11-13, for Atlas LB-642 (parent LB-619). It carries the
2026-11-09 ruling (q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely, Apoorva Ankit)
to its end: the delete is permanent whatever names the playbook, and the open question of what a
pinned review shows is closed by keeping nothing for it. A review keeps its own rows; its names of
the playbook read as deleted, as every deleted link does (conv.deleted-link.r.a-deleted-link-reads-as-deleted).
The standing authority for answers of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
