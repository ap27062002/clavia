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
options: [as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it; one shared OBJ_lb_contract per document and playbook, named on the document's contract column; nothing stored: the run's result lives in the pane only]
chosen: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
reason: pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows; the pane does not reopen them after a reload, and a document's delete takes them with it"
door: one-way
decided_by: person: Apoorva Ankit (Atlas LB-542 reply, comment e_6af2ef89fca19c09b4bf55d3, to e_6af2eb5c2a78505607cd144d), 2026-11-10
date: 2026-11-10
answers: [q.legal-document-run-playbook-where-a-run-is-kept]
cases: [legal-document.run-playbook~legal-document.l.contract, hp.run-contracts-outlive-document-delete, hp.run-contract-shape-shared-with-word, legal-document.delete.k.run-contracts, hp.doc-delete-has-no-row-for-run-contracts]
row_answer: keep
reference: pm:answers.md "as the Word add-in, option A: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook"
reference_option: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
door_tests:
- stored data: yes, a run writes OBJ_lb_contract rows in a new shape (source request, the document id and version)
- people part way: no, nothing is built yet, so nobody is part way through a run on a request document
- deletes data: yes, a document's delete takes the runs with it
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the review clause rows copy the document's clause words, which a delete must erase (GDPR Art. 17)
- permissions: no, who may run is its own decision (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
changes: [legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook~legal-document.l.contract, legal-document.run-playbook.k.deleted-link]
may_change_if: the team wants a run reopened after a reload, or shared between legal people
```

## 3. Why
On 2026-11-10 Apoorva Ankit answered on Atlas LB-542, in comment e_6af2ef89fca19c09b4bf55d3, her reply to the numbered questions Sujal Aggarwal asked in e_6af2eb5c2a78505607cd144d; this was her number 3. Her reply picks option 3A, the recommended one. The document's own contract column is not written by a run: the run's contract names the document and its version from its own side.

### 1. Restate the case
Ana runs the NDA playbook on document D1 of request R1 in the side pane. The run's results must be kept somewhere, and D1's delete must do something to them. Row: legal-document.run-playbook~legal-document.l.contract. Hard parts: hp.run-contracts-outlive-document-delete, hp.run-contract-shape-shared-with-word.

### 2. Who is hurt, and how many
Every legal person who runs a playbook on a request document: up to 200 runs a day and 20 people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost).

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered 3A on LB-542: pm:answers.md "a document's delete takes them with it", the first option, the Word add-in's way.

### 4. What our code does today
The Word add-in keeps one contract per reader, document and playbook: fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates". legal-document.run-playbook.r.where-a-run-is-kept is decided by dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it.

### 5. Options
1. As the Word add-in: one OBJ_lb_contract per reader, document and playbook, source request, taken by the document's delete.
2. One shared contract per document and playbook on the document's contract column.
3. Nothing stored: the result lives in the pane only.

### 6. Cost to people part way through
Nothing is built yet, so nobody is part way through. Under 1 a reader who reloads loses the list on screen, as in Word.

### 7. Data shape and undo
Option 1 writes rows in a shape the Word add-in also writes; once written, moving them is a data move. A document's delete removes them for good.

### 8. Law and privacy
GDPR Art. 17: the review clause rows copy the document's words, so a document's delete must take them; option 1 says so.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "3A"). Pre-mortem: a document's delete leaves the rows behind (hp.run-contracts-outlive-document-delete). Guard: the delete's slice pages every reader's contracts for that document.

### 10. Proof that it works
Given Ana ran the NDA playbook on D1 of R1
When the run finishes
Then one OBJ_lb_contract for Ana, D1 and the NDA playbook has source request, D1's id and version, and its review clause rows
