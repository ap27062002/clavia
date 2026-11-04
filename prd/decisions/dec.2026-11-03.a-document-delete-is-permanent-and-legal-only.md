---
id: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
kind: decision
title: A document's delete is permanent and a Legal role's only, and warns first when the document is out for signature or signed
status: agreed
---

# A document's delete is permanent and a Legal role's only, and warns first when the document is out for signature or signed

## 1. Question
legal-document.r.a-documents-own-delete-is-permanent decided that a document's delete destroys it, but the server only set a flag, tested nobody, and left a restore. Building it raised what the book had not said: who may run a permanent delete, what happens to a document out for signature or signed, to comparisons made from it, to the request's main document, and to documents the old flag had already hidden.

## 2. Choice

```decision
id: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
question: How does a document's own delete run now that it is permanent, and who may run it?
options: [permanent and a Legal role's only; it takes the comment threads and the row with every version, clears the request's main document when it named this one, refuses a restore, warns first for a document out for signature or signed, keeps comparisons saved as their own documents, and leaves documents the old flag hid; the same, but whoever may reach the request may delete; the same, but a document out for signature or signed is refused until its envelope is voided]
chosen: permanent and a Legal role's only; it takes the comment threads and the row with every version, clears the request's main document when it named this one, refuses a restore, warns first for a document out for signature or signed, keeps comparisons saved as their own documents, and leaves documents the old flag hid
reason: Naman Kumar answered each part on 2026-11-03 for LB-329 — pm:answers.md "only legal: a document's Delete is for whoever holds a Legal role", pm:answers.md "no, they must not differ: Both permanent", pm:answers.md "yes but while deleting the document prompt the user that this is already out for signature", pm:answers.md "no as long as they are new documents and not new versions", pm:answers.md "Leave them: documents hidden by the old flag before 2026-11-03 stay as they are". Clearing the request's main document is the developers' call, so the request never points at a document that has gone.
door: one-way
decided_by: Naman Kumar, answering in chat on 2026-11-03 for LB-329
date: 2026-11-03
answers: [q.legal-document-delete-who-may, q.legal-document-delete-out-for-signature, q.legal-document-delete-already-hidden, q.legal-document-delete-comparison-documents, q.legal-document-delete-and-request-delete-alike]
changes: [legal-document.delete.r.only-legal-may-delete, legal-document.delete.r.a-delete-takes-the-threads-and-the-row, legal-document.delete.r.nothing-brings-a-deleted-document-back, legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first, legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete, legal-document.delete~legal-comment.l.document, legal-document.delete~legal-request.l.main-document, legal-request.l.main-document, legal-document.delete.t.delete-question]
may_change_if: the PM, Apoorva Ankit, keeps her 2026-11-03 answer that a carried document's delete is blocked until the envelope is voided
```

## 3. Why
**Two things in this choice run against standing answers, and both are written down rather than buried.**

It narrows dec.2026-10-31.simple-request-accessibility for one operation: that decision left rename, delete and restore with whoever may reach the request. A delete that cannot be undone is the one operation that is now a Legal role's only; rename stays as it was.

It also departs from the PM's answer of the same day, q.legal-request-signing-the-envelope-locks-the-documents, that "deleting the request or a carried document is blocked until the envelope is voided". Naman chose a warning instead, knowing it; `f.2026-11-03-document-delete-against-the-envelope-lock` carries it for her, and `may_change_if` above names it.

Both deletes are meant to be permanent ("Both permanent"). The request's own delete already exists as `Legal Intake | Delete Request`, legal-admin only on the server since the same day. Its screens called the reversible hide of dec.2026-10-30.delete-is-reversible-for-now until 2026-11-04, when LB-336 moved them to the hard delete; that answer supersedes dec.2026-10-30.delete-is-reversible-for-now. The document's own screen caught up the same day (LB-329): Delete is shown to a Legal role only, asks first, warns for a document out for signature or signed, and offers no Undo.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
