---
id: dec.2026-11-10.non-legal-sees-no-playbook-results
kind: decision
title: A person who is not legal sees no playbook results on a request's document
status: agreed
---

# A person who is not legal sees no playbook results on a request's document

## 1. Question
On LB-542 the book asked whether a requester, or anyone else without the legal role, may see a playbook run's
results on a request's document, read only. Sujal's request proposed yes, read only.

## 2. Choice

```decision
id: dec.2026-11-10.non-legal-sees-no-playbook-results
question: May a requester, or anyone else without the legal role, see a playbook run's results on a request's document, read only?
options: [no: a person who is not legal sees no playbook results at all (recommended); yes, read only, with no Apply]
chosen: no: a person who is not legal sees no playbook results at all
reason: pm:answers.md "no: a person who is not legal sees no playbook results at all"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-playbook-others-see-results]
changes: [legal-document.run-playbook.r.no-results-for-non-legal]
may_change_if: the PM wants requesters to see a run's results read only
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 (comment e_6af2e64efca19c09b4bed36b), "no". The server refuses a person
who is not legal any read of a run's results, not only the screen. How the Playbook tab is drawn for them stays
open: q.legal-document-run-playbook-tab-for-non-legal, on legal-document.run-playbook.r.the-tab-for-non-legal.
