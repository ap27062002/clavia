---
id: chg.2026-11-13.apply-choice-notes-and-untracked-undo
kind: change
title: Each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo (LB-636)
status: done
---

# Each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo (LB-636)

## 1. Why
LB-636 and its Cority copy LB-647, raised by Nishtha Sharma (QA): the three Apply choices behave differently, and a person cannot tell which can be undone. The ticket asks for a note beside each choice on hover, drawn in its screenshots, and for no Undo once a clause was applied without tracking. The book said Undo takes back the plain words too, so that rule changes. Sujal Aggarwal took the ticket on 2026-11-13. The build is slice.lb-636-apply-choice-notes. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone | added | part-4-requests/legal-document/apply-suggestion.md | each Apply choice says on hover whether it can be undone; why: request |
| legal-document.apply-suggestion.x.ana-reads-what-each-apply-does | added | part-4-requests/legal-document/apply-suggestion.md | the rule's example; why: request |
| q.legal-document-apply-suggestion-apply-choice-notes | added | part-4-requests/legal-document/apply-suggestion.md | the question, answered from the ticket; why: request |
| legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | added | part-4-requests/legal-document/undo-suggestion.md | an apply without tracking keeps no Undo; why: request |
| legal-document.undo-suggestion.x.ana-applies-without-tracking | added | part-4-requests/legal-document/undo-suggestion.md | the rule's example; why: request |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | changed | part-4-requests/legal-document/undo-suggestion.md | Undo no longer takes back plain words, which only an apply without tracking writes; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.apply-choice-notes-and-untracked-undo
why: LB-636, each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo
decisions: []
added: [legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone, legal-document.apply-suggestion.x.ana-reads-what-each-apply-does, q.legal-document-apply-suggestion-apply-choice-notes, legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo, legal-document.undo-suggestion.x.ana-applies-without-tracking]
changed: [legal-document.undo-suggestion.r.undo-takes-the-apply-back]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone · Each Apply choice says whether it can be undone
**When** a person hovers over or moves to a choice in the Apply menu, on a suggestion card or on one of Clavia's clause cards, **the system shall** show beside the menu what that choice does to the document: "Edits appear as tracked changes and can be undone." for Apply as tracked change, "Edits are applied permanently and can't be undone." for Apply without tracking, and "Edits appear as tracked changes with your comment, and can be undone." for Apply with comment.

### part-4-requests/legal-document/undo-suggestion.md, 2. Rules

#### legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo · An apply without tracking offers no Undo
**While** a clause stays applied with Apply without tracking, **the system shall** show its applied card without Undo, also when the document is opened again; a clause applied as a tracked change or with a comment **shall** keep its Undo.

#### legal-document.undo-suggestion.r.undo-takes-the-apply-back · Undo puts the clause back as it was before the apply
**When** a person who may apply presses Undo on an applied card, **the system shall** take that apply back out of the live doc of the version it was applied to (dec.2026-11-10.the-side-pane-works-on-the-version-on-show; for an older version not built yet, as legal-document.run-playbook §1 says) (the tracked change, or the words and their comment, whichever it wrote; an apply without tracking offers no Undo, legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo), put the clause's words back as they were before it, and show the card open again, as the Word add-in's Undo does.
