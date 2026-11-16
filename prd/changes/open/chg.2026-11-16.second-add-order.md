---
id: chg.2026-11-16.second-add-order
kind: change
title: A second missing clause named the same place as one already inserted (book-silent, LB-889 family)
status: open
---

# A second missing clause named the same place as one already inserted (book-silent, LB-889 family)

## 1. Why
QA, real Word on the web (NDA copy C, 16 Nov 2026), found by the Addin test session for Sujal
Aggarwal: a run named the same place, "Add after 3 Compelled Disclosure", for two missing
clauses, "Term and Survival" and "Termination". Ana inserted "Term and Survival" first, as "4.
Term and Survival"; inserting "Termination" next put it BEFORE "Term and Survival" and also as
"4." (prd-work/pm/request-2026-11-16-second-add-order.md). The book says where a missing clause
goes (legal-document.apply-suggestion.r.where-a-missing-clause-goes) and what number it takes
(legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number), but neither rule, nor
legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause, says what a second
missing clause named at the same place as one already inserted does: this is a gap the book says
nothing about, not a rule the code read differently, so it is a book bug, not a code bug.

Sujal Aggarwal's call, in chat, 16 Nov 2026: a later add at the same place goes after the clauses
already added there, with the next number, never before them and never reusing a number. That
needs the PM's yes, so the new rule stays `unknown` with a question for Apoorva Ankit; its
recommended option is Sujal Aggarwal's call. The code already does this (commit e184b9cb,
`afterEarlierAdds` in `app/src/review/logic/sectionNumbers.ts`), ahead of the book and the PM's
answer, because the bug was live in QA; the question is still open and the rule stays `unknown`
until Apoorva Ankit answers it.

This same shape (a run naming one place for two missing clauses, and the precondition for both
LB-889 bugs this change note's sibling slice fixed) was already named as a predicted similar miss,
`sm.14`, by the hunt for `bug.undo-of-one-of-two-adds` on this same slice: that hunt confirmed the
book was silent on two missing clauses from one run sharing a place, and left it open rather than
turning it into a question before QA found this second, live bug. See
`prd-work/notes/skills-todo.md` and this slice's `went-wrong.md` for the stop-repeat.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds | added | part-4-requests/legal-document/apply-suggestion.md | unknown: a second missing clause at a place where another is already inserted; recommended: after the clause(s) already there, with the next number; why: request:2026-11-16-second-add-order, sm.14 of bug.undo-of-one-of-two-adds |
| legal-document.apply-suggestion.x.a-second-add-after-the-first | added | part-4-requests/legal-document/apply-suggestion.md | example |
| q.legal-document-missing-clause-second-add-order | added | part-4-requests/legal-document/apply-suggestion.md | open, one-way: for the PM, Apoorva Ankit; recommended is Sujal Aggarwal's call |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.second-add-order
why: QA (NDA copy C, 16 Nov 2026): a second missing clause named at the same place as one already inserted went in before it and took the same number; the book was silent on two adds at one place, so this is a book bug, not a code bug
bug: bug.second-add-took-the-first-ones-number
decisions: []
added: [legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds]
changed: []
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds · A second missing clause named the same place as one already inserted
**When** a run names the same place for two or more missing clauses (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), **the system shall** read the card's place as the run named it; whether an insert at that place, when another missing clause from the same run was already inserted there, goes in after the clause or clauses already there, with the next number, or some other way, is not decided.

### part-4-requests/legal-document/apply-suggestion.md, 8. Open questions

```question
id: q.legal-document-missing-clause-second-add-order
blocks: [legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds]
ask: QA, real Word on the web (NDA copy C, 16 Nov 2026): a run named one place, "Add after 3 Compelled Disclosure", for two missing clauses. Ana inserted "Term and Survival" first, as "4. Term and Survival"; inserting "Termination" next put it BEFORE "Term and Survival" and also as "4.", so two clauses shared one number and the later one landed ahead of the earlier. What should a second add at a place that already has an earlier add do?
options: [it goes after the clause(s) already added there, with the next number, never before them and never reusing a number (recommended); it goes exactly where the run named, ahead of any clause already added there; the card refuses the add until the earlier one is accepted or rejected]
recommended: it goes after the clause(s) already added there, with the next number, never before them and never reusing a number
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
```
