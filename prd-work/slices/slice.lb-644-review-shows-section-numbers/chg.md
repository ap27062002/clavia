---
id: chg.2026-11-13.lb-644-review-shows-section-numbers
kind: change
title: Each clause in the review list shows its section number
slice: slice.lb-644-review-shows-section-numbers
status: open
skill_version: git:b00a46b8 files:ef27b2ec
---

# Each clause in the review list shows its section number

## 1. Why
LB-644. The rule is in the book (chg.2026-11-13.review-shows-section-numbers); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: rule-differs:legal-document.run-playbook.r.a-clause-shows-its-section-number.no-number, t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08 |
| legal-document.run-playbook.x.ana-sees-section-numbers | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: t.02, t.05, t.06 |
| q.legal-document-run-playbook-section-number | changed | part-4-requests/legal-document/run-playbook.md | target text kept; answered; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-644-review-shows-section-numbers
why: the review list follows legal-document.run-playbook.r.a-clause-shows-its-section-number
decisions: []
added: []
changed: [legal-document.run-playbook.r.a-clause-shows-its-section-number, legal-document.run-playbook.x.ana-sees-section-numbers, q.legal-document-run-playbook-section-number]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause missing from the document, or one whose place is not found, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.
