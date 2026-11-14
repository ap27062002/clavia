---
id: dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy
kind: decision
title: Deleting a request also deletes its signed copy in the Repository, with a warning first
status: agreed
---

# Deleting a request also deletes its signed copy in the Repository, with a warning first

## 1. Question
A request's documents can be fetched into the Repository once every signer has signed
(dec.2026-11-13.signed-documents-are-fetched-like-intake), with no stored link back to the request
(dec.2026-11-12.one-repository-document-per-signed-document). When a legal admin deletes that
request for good, what happens to the Repository copy, Atlas LB-781?

## 2. Choice

```decision
id: dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy
question: When someone deletes an Intake request whose document was signed, what happens to its signed copy in the Repository?
options: [the signed copy stays, and a Legal Admin deletes it in the Repository by hand when a person asks for their data to go; the signed copy is deleted with the request; the request cannot be deleted while it has a signed copy]
chosen: the signed copy is deleted with the request, with a warning before the delete
reason: Hitansh Chandra answered on Atlas LB-781, pm:request-2026-11-14-repository-hitansh-answers.md "B, with a warning: the signed copy is deleted with the request. Before the delete, the dialog warns that this also removes the saved copy from the Repository, and suggests downloading it first (or exporting it to a connector, or something similar)."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-14
answers: []
changes: [legal-request.delete.r.also-deletes-the-repository-copy, legal-request.delete.t.menu-item, legal-request.delete.t.row-item]
may_change_if: the Repository document gains a stored link to the request it came from
```

## 3. Why
Deleting data is a one-way door, so the PM team decided it, not an agent. Hitansh Chandra's reply
on LB-781 picked the option that keeps the Repository strictly in step with the request it came
from, over the recommended option (the copy stays, a Legal Admin removes it by hand), and added a
warning the recommended option did not carry: the delete dialog must say the Repository copy goes
too, and should suggest downloading or exporting the file first. The Repository document carries no
stored link to the request (dec.2026-11-12.one-repository-document-per-signed-document); the match
is made by the envelope and document ids the Repository document keeps
(legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document), the same
pair a DocuSign fetch uses to tell one document from another.
