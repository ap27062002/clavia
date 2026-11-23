---
id: dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased
kind: decision
title: A request delete is refused while a document's per-version copy cannot be fully erased
status: agreed
---

# A request delete is refused while a document's per-version copy cannot be fully erased

**Superseded on 2026-11-14**, by the same ruling that superseded its sibling: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge, which dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased sets out in full. This decision is left standing so that a reader coming to it knows what the book said for those three days.

## 1. Question
The PM chose that deleting a document is refused while one of its versions' editable copies cannot be fully erased (his "9B", dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased). Deleting a request also deletes every document on it with all its versions, but that path had no such refusal. When a request's documents have per-version editable copies that cannot be fully erased, what does deleting the request do?

## 2. Choice

```decision
id: dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased
slice: slice.legal-document-every-version-editable
question: Deleting a request deletes every document on it with all its versions. When a request's documents have per-version editable copies that cannot be fully erased, what does deleting the request do?
options: [deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document; the request delete goes ahead and leaves those copies on the platform with nothing naming them; keep today: the request delete deletes no more than it does today]
chosen: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
reason: Sujal Aggarwal took the recommended option in chat on 2026-11-11, the PM's 9B extended to the request: pm:answers.md "deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-request-delete-refused-while-a-copy-cannot-be-erased]
cases: [legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased, legal-request.delete~legal-document.l.request, hp.request-delete-leaves-version-docs]
row_answer: block
changes: [legal-request.delete.r.refused-while-a-copy-cannot-be-erased, legal-request.delete.k.call-fails, legal-request.delete~legal-document.l.request]
rule_text:
- legal-request.delete.r.refused-while-a-copy-cannot-be-erased · A request delete is refused while a document's per-version copy cannot be fully erased: **If** a legal admin deletes a request and any document on it has a version whose own editable copy the platform cannot fully erase, **then the system shall** refuse the delete before anything is deleted, keep the request, its thread, its documents with all their versions and their comments as they are, and tell the person "This request cannot be deleted yet: a version's copy on one of its documents cannot be fully erased.", until a full erase is possible, as legal-document.delete.r.refused-until-every-copy-can-be-erased does for one document. Since the platform's erase call is not proven (o.06), a request with any per-version editable copy **shall** be refused until it is; a request whose documents have no per-version copy is deleted as legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract says. Not built yet.
reference: pm:answers.md "deleting the document is refused until a full erase is possible"
reference_option: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
door_tests:
- stored data: no, no field or shape changes; the refusal reads the versions the request delete already reads
- people part way: yes, a legal admin who deletes a request after the build is refused where today the delete goes through, and requests stay that today would be gone
- deletes data: yes, the request delete hard-deletes documents for good; the pick decides it does not run while a copy cannot be erased
- sends to real people: no, the refusal is shown on the screen and nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the turned-down options leave the contract's words on the platform with nothing naming them, so a client's erase request (GDPR Art. 17) could not reach them
- permissions: no, only a legal admin may delete a request, as today
may_change_if: the platform's erase call is proven (o.06), or the PM wants request deletes to go ahead and leave copies
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option A: the PM's 9B extended to the request delete. The new rule is legal-request.delete.r.refused-while-a-copy-cannot-be-erased on the request's delete page; not built yet. The build lives in slice.legal-request-delete.

### 1. Restate the case
Request R1 has document D1 with v1 to v3, each with its own editable doc. The platform's erase call is not proven (o.06), so D1's own Delete is refused. Lena, a legal admin, deletes R1 instead; legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract cascades to D1 with no refusal. Row: legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased. Hard part: hp.request-delete-leaves-version-docs.

### 2. Who is hurt, and how many
The client whose deal the request holds, and the legal admin who must answer an erase request. Each request delete would leave one editable doc per version of every document added since every version became editable: up to 1000 documents per request delete. Unknown: count of request deletes on the tenant.

### 3. What the reference product does
The PM team is the reference. For one document Apoorva Ankit chose: pm:answers.md "deleting the document is refused until a full erase is possible" ("9B"). For a request he ruled a hard delete: pm:answers.md "its thread, its documents and their versions away for good at once". Sujal Aggarwal read 9B for the cascade: pm:answers.md "deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased".

### 4. What our code does today
Delete Request reads the documents and deletes their rows, erasing no editable doc: be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "The request's documents, read before the delete so their versions can be counted". Book rule: legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract.

### 5. Options
1. Refuse the request delete, with the reason, while any copy cannot be fully erased (chosen).
2. Go ahead and leave the copies with nothing naming them.
3. Keep today.

### 6. Cost to people part way through
A request delete already started finishes as today. After the build Lena is refused on R1 until o.06 is proven, and R1 stays with all its documents; a request with no per-version copy is deleted as today.

### 7. Data shape and undo
No shape changes. The pick deletes nothing it cannot finish; the request stays and can be deleted once erase is proven. Lifting the refusal later is a deploy.

### 8. Law and privacy
GDPR Art. 17: the pick keeps legal-document.keep.for-ever's promise that a delete destroys a document's words, and leaves no unreachable copy. No message: CAN-SPAM n/a.

### 9. Pick and why
Option 1, the PM's 9B read for the cascade. Pre-mortem: three months later o.06 is still unproven and no request with an editable version can be deleted. Guard: the refusal names the reason, a request with no per-version copy is deleted as today, and slice.legal-request-delete proves the erase call first.

### 10. Proof that it works
Given request R1 has document D1 with v1 to v3, each with its own editable doc, and the platform cannot erase a doc
When Lena, a legal admin, deletes R1
Then R1, D1 and its versions are all still there, and Lena is told the request cannot be deleted yet because a version's copy cannot be fully erased
