---
id: dec.2026-11-10.only-legal-runs-and-applies-playbooks
kind: decision
title: Only the legal side runs a playbook on a request's document, and applies, undoes or refines its suggestions, checked on the server
status: agreed
---

# Only the legal side runs a playbook on a request's document, and applies, undoes or refines its suggestions, checked on the server

## 1. Question
On LB-542 the book asked who may run a playbook on a request's document, and apply, undo or refine its
suggestions. Sujal's request proposed the person who created the request and legal; applying writes into the
document, and dec.2026-11-03.only-legal-types-into-a-document lets only the legal side type into it.

## 2. Choice

```decision
id: dec.2026-11-10.only-legal-runs-and-applies-playbooks
question: Who may run a playbook on a request's document, and apply, undo or refine its suggestions?
options: [the legal side only (the Legal or Admin app role), checked on the server for every call (recommended); the person who created the request and the legal side, checked on the server]
chosen: the legal side only (the Legal or Admin app role), checked on the server for every call
reason: pm:answers.md "the legal side only (the Legal or Admin app role), checked on the server for every call"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-playbook-who-may-run-and-apply]
changes: [legal-document.run-playbook.r.only-legal-runs, legal-document.apply-suggestion.r.only-legal-applies, legal-document.undo-suggestion.r.only-legal-undoes, legal-document.refine-suggestion.r.only-legal-refines]
may_change_if: the PM wants the person who created the request to run or apply as well
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 (comment e_6af2e64efca19c09b4bed36b) with one word, "legal". The
request's proposal, the person who created the request and legal, is not taken. Who may ask Clavia in the same
pane is a separate question, still open: q.legal-document-ask-in-pane-who-may.
