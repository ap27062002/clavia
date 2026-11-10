---
id: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it
kind: decision
title: A playbook run on a request's document is stored as the Word add-in stores one, and a document's delete takes it
status: agreed
---

# A playbook run on a request's document is stored as the Word add-in stores one, and a document's delete takes it

## 1. Question
The Word add-in's analysis keeps one OBJ_lb_contract per reader, document and playbook with its review clause rows. The book asked whether a run on a request's document is stored the same way, and what a document's delete does to it. It is a stored data shape and a delete, so a one-way door. On LB-542 the book asked: Where is a playbook run on a request's document stored, and what does a document's delete do to it?

## 2. Choice

```decision
id: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it
question: Where is a playbook run on a request's document stored, and what does a document's delete do to it?
options: [as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it (recommended); one shared OBJ_lb_contract per document and playbook, named on the document's contract column; nothing stored: the run's result lives in the pane only]
chosen: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
reason: pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows; the pane does not reopen them after a reload, and a document's delete takes them with it"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-run-playbook-where-a-run-is-kept]
changes: [legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.k.deleted-link]
may_change_if: the team wants a run reopened after a reload, or shared between legal people
```

## 3. Why
On 2026-11-10 Apoorva Ankit answered on Atlas LB-542, in comment e_6af2ef89fca19c09b4bf55d3, her reply to the numbered questions Sujal Aggarwal asked in e_6af2eb5c2a78505607cd144d; this was her number 3. Her reply picks option 3A, the recommended one. The document's own contract column is not written by a run: the run's contract names the document and its version from its own side.
