---
id: dec.2026-11-18.a-clavia-document-with-no-legal-assignee-has-no-owner
kind: decision
title: A Clavia document whose request has no Legal assignee lands with no owner, and only Legal Admins edit it
status: agreed
---

# A Clavia document whose request has no Legal assignee lands with no owner, and only Legal Admins edit it

## 1. Question
A Clavia document's owner is its request's assignee when it lands
(dec.2026-11-15.repository-share-works-like-playbook-share). Intake lets a request be signed with no
assignee, be given to a name alone, and be given to a user off the Legal team. Who owns the document then?

## 2. Choice

```decision
id: dec.2026-11-18.a-clavia-document-with-no-legal-assignee-has-no-owner
question: Who owns a Clavia document whose request has no assignee, only a name, or an assignee off the Legal team when it lands?
options: [nobody, for good: only Legal Admins are its Editors | whoever pressed Send for the envelope | the assignee anyway, whatever their team]
chosen: nobody, for good: only Legal Admins are its Editors
reason: Hitansh Chandra confirmed it in chat on 2026-11-17, pm:request-2026-11-18-repository-upload-together-and-notice.md "the document gets no owner. Only Legal Admins are its Editors until a Legal Admin sets an owner." and pm:request-2026-11-18-repository-upload-together-and-notice.md "Correct", then on 2026-11-18 that no one sets an owner later, pm:request-2026-11-18-repository-upload-together-and-notice.md "Not needed"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-17
answers: [q.legal-repository-document-how-a-legal-admin-sets-an-owner]
changes: [legal-repository-document.f.owner, legal-repository-document.r.no-owner-without-a-legal-assignee, legal-repository-document.r.a-clavia-documents-viewers-are-copied-once, legal-repository-document.add.r.sets-the-owner-and-who-may-see-it, legal-repository-document.x.signed-while-unassigned]
may_change_if: Intake refuses an assignee off the Legal team and a send with no assignee, or the PM team picks who sets an owner
```

## 3. Why
Hitansh Chandra confirmed it on 2026-11-17, after the Intake PRD and the QA app showed each case can
happen (prd-work/pm/request-2026-11-18-repository-upload-together-and-notice.md, last section). It is
one-way: it decides who may edit, delete and share a stored document.

No one sets an owner on such a document later; on 2026-11-18 Hitansh Chandra answered
q.legal-repository-document-how-a-legal-admin-sets-an-owner "Not needed", so it stays with Legal
Admins as its Editors.
