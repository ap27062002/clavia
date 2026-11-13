---
id: chg.2026-11-13.lb-636-apply-choice-notes
kind: change
title: Each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo
slice: slice.lb-636-apply-choice-notes
status: open
skill_version: git:7d111d4a files:f91479fe
---

# Each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo

## 1. Why
LB-636 / LB-647. The rules are in the book (chg.2026-11-13.apply-choice-notes-and-untracked-undo); the code follows them on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: rule-differs:legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone.no-note, t.01 |
| legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: rule-differs:legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo.undo-offered, t.02, t.03, t.04 |
| legal-document.apply-suggestion.x.ana-reads-what-each-apply-does | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the example the code must meet; why: t.01 |
| q.legal-document-apply-suggestion-apply-choice-notes | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; answered from the ticket; why: rule-differs:legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone.no-note, rule-differs:legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo.undo-offered |
| legal-document.undo-suggestion.x.ana-applies-without-tracking | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the example the code must meet; why: t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-636-apply-choice-notes
why: the Apply menu and Undo follow legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone and legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone, legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo, legal-document.apply-suggestion.x.ana-reads-what-each-apply-does, q.legal-document-apply-suggestion-apply-choice-notes, legal-document.undo-suggestion.x.ana-applies-without-tracking]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone · Each Apply choice says whether it can be undone
**When** a person hovers over or moves to a choice in the Apply menu, on a suggestion card or on one of Clavia's clause cards, **the system shall** show beside the menu what that choice does to the document: "Edits appear as tracked changes and can be undone." for Apply as tracked change, "Edits are applied permanently and can't be undone." for Apply without tracking, and "Edits appear as tracked changes with your comment, and can be undone." for Apply with comment.

### part-4-requests/legal-document/undo-suggestion.md, 2. Rules

#### legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo · An apply without tracking offers no Undo
**While** a clause stays applied with Apply without tracking, **the system shall** show its applied card without Undo, also when the document is opened again; a clause applied as a tracked change or with a comment **shall** keep its Undo.
