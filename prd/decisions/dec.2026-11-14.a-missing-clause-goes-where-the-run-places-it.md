---
id: dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it
kind: decision
title: A run names a place for each missing clause, and with no place the clause goes at the end of the document
status: agreed
---

# A run names a place for each missing clause, and with no place the clause goes at the end of the document

## 1. Question
On LB-632 the book asked where a clause missing from the document goes when it is inserted from its card, and what happens when no good place is found. It is a one-way door: the run must keep a place with each missing clause, and the run's analysis, which the agent team owns, must find it.

## 2. Choice

```decision
id: dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it
question: Where does a missing clause go in the document, and what if no good place is found?
options: [Clavia's run picks the place, after a named section, and the card shows it, for example "Add after 9.2 Termination", and with no place found Add is off and the card says so; Clavia picks the place, after a named section, and the card shows it, and with none found the clause goes at the end of the document; Clavia picks the place, and with none found the clause goes at the end of the document, before the signatures; always at the end of the document, before the signatures; where the person's cursor is in the document]
chosen: Clavia picks the place, after a named section, and the card shows it, and with none found the clause goes at the end of the document
reason: the PM's answer, pm:answers.md "when no place is found the clause goes at the end of the document". His words on Atlas LB-632 (comment e_6af758ee2167333e4f11965c): "ok but no place found end of the doc". He said the end of the document, so the book says the end of the document and does not add "before the signatures"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-14
date: 2026-11-14
answers: [q.legal-document-missing-clause-place]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "when no place is found the clause goes at the end of the document"
reference_option: Clavia picks the place, after a named section, and the card shows it, and with none found the clause goes at the end of the document
door_tests:
- stored data: yes, each missing clause of a run keeps a place, the clause it goes after, with the run's other results
- people part way: no, nothing is built, so no run in hand has a missing-clause card
- deletes data: no, an insert adds a clause and writes over nothing
- sends to real people: no, nothing leaves the app
- money: no, the run's cost is unchanged apart from naming a place
- law or privacy: yes, it adds words to a legal document, by the person's own press
- permissions: no, who may apply is unchanged (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
changes: [legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause, legal-document.apply-suggestion.r.where-a-missing-clause-goes]
may_change_if: lawyers find the end of the document a poor place often enough to want the add turned off instead
```

## 3. Why
Apoorva Ankit replied on Atlas LB-632 on 2026-11-14 to the six picks posted in comment e_6af7580d92d8ed2618a3edeb. He said yes to the picks and changed this one: with no place found, the clause goes at the end of the document, not with Add off. The chosen option is written in his words: the end of the document, with no "before the signatures". The analysis that names the place is the agent team's; the app reads its result.
