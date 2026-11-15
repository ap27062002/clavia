---
id: cases.legal-repository-document-counterparty-boxes
kind: cases
slice: slice.legal-repository-document-counterparty-boxes
change: chg.2026-11-15.repository-counterparty-free-text
status: draft
---

# Cases: slice.legal-repository-document-counterparty-boxes

## 1. What changes
Counterparty names are free-text boxes on each Repository document. The book rows are in the book already (PR #663); this slice builds the screens over the backend that is live on QA.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.set-counterparty | legal-repository-document | update | the boxes save the whole list with Update op counterparties | yes |

## 3. Ripple rows
None: set-counterparty touches no link (its `touches: []`); the names are free text on the document only.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach; a Repository document has no run, wait or queue.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: legal-repository-document.history.none; the change writes no history row.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.set-counterparty.k.empty-input | other | legal-repository-document.r.a-blank-counterparty-is-not-a-name | the rule | keep | Save stays off for an empty box; the × is the way to take a name off, and none may be left | none | two-way | fe:clavia/shared/Menus.tsx "const canSave = !!trimmed && trimmed !== (value ?? '').trim() && !busy" |
| legal-repository-document.set-counterparty.k.changed-while-open | other | legal-repository-document.r.two-people-change-one-document | the rule | keep | the save sends the Last updated the page read; a stale page is read again | none | two-way | fe:clavia/repository/RepositoryDocumentPage.tsx "expectedLastUpdated: expected" |

## 8. Questions
None new: dec.2026-11-15.counterparty-is-free-text-on-each-document decided every rule this slice builds. The open points left go to Atlas LB-864 as a comment (see questions.md).
