---
id: dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run
kind: decision
title: A document's delete takes its runs' contracts and review clause rows in the same run
status: agreed
---

# A document's delete takes its runs' contracts and review clause rows in the same run

## 1. Question
legal-document.run-playbook.r.where-a-run-is-kept says that when a document is deleted, its runs' contracts and
their review clause rows are deleted with it. The QA case `qa.api.request-doc-playbook-ask.a-document-delete-takes-its-runs`
found the review contract still there after the delete, and the request could then not be deleted because of it
(Atlas LB-1178). Where and in what order does the delete take them?

## 2. Choice

```decision
id: dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run
question: Where does a document's delete remove its runs' OBJ_lb_contract rows and their OBJ_lb_contract_review_clause rows?
options: [in Legal Document | Change's delete, in the same run, clause rows first, then the contracts, before the document row goes | in a separate clean-up run after the delete]
chosen: in Legal Document | Change's delete, in the same run, clause rows first, then the contracts, before the document row goes
reason: engineering decided it on 2026-11-30 (Harshal Kotti, Atlas LB-1178): "In Legal Document | Change, step delete, remove the OBJ_lb_contract rows with that legal_document_id. Also remove their OBJ_lb_contract_review_clause rows." The rule already says the runs go with the document (pm:answers.md "a document's delete takes them with it"); this decides only where and in what order, so no PM answer is needed
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [legal-document.run-playbook.r.where-a-run-is-kept, legal-document.run-playbook~legal-document.l.contract]
may_change_if: the PM wants a document's runs kept after its delete
```

## 3. Why
**Not a new one-way door.** That the runs are deleted with the document is the PM's (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it).
This decision only places the delete: one run, clause rows before their contract, contracts before the document row,
so a delete that stops half way is finished by running it again.

**Built on QA on 2026-11-30.** Legal Document | Change (`6add049ef14ba609d4f9200e`) v34, deployment 24. Test run
6b0c92bda101da58109db6cf deleted 2 contracts and 3 review clause rows and read them back gone; runs
6b0c92bca101da58109db6c1 (a document out for signature) and 6b0c92a2a101da58109d82ca (a person who is not legal)
were refused and their contract and clause row stayed.
