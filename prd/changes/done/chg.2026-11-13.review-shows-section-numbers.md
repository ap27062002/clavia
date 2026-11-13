---
id: chg.2026-11-13.review-shows-section-numbers
kind: change
title: Each clause in the review list shows its section number (LB-644)
status: done
---

# Each clause in the review list shows its section number (LB-644)

## 1. Why
LB-644 (raised for Cority): the playbook review names no section numbers, so it is hard to find which section of the agreement a clause and its proposed change refer to. Sujal Aggarwal answered on 2026-11-13: the number goes before the clause title, a missing clause shows none, and for now only the review list. The book said nothing about section numbers, so a rule is added, with an example. The build is slice.lb-644-review-shows-section-numbers. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | added | part-4-requests/legal-document/run-playbook.md | each clause in the review list shows the document's section number before its title, a missing clause none; why: request |
| legal-document.run-playbook.x.ana-sees-section-numbers | added | part-4-requests/legal-document/run-playbook.md | the rule's example; why: request |
| q.legal-document-run-playbook-section-number | added | part-4-requests/legal-document/run-playbook.md | the question, answered from the ticket and Sujal's words; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.review-shows-section-numbers
why: LB-644, the playbook review names no section numbers
decisions: []
added: [legal-document.run-playbook.r.a-clause-shows-its-section-number, legal-document.run-playbook.x.ana-sees-section-numbers, q.legal-document-run-playbook-section-number]
changed: []
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause missing from the document, or one whose place is not found, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.
