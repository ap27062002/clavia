---
id: cases.legal-repository-document-delete-edge
kind: cases
slice: slice.legal-repository-document-delete-edge
change: chg.2026-11-14.repository-delete-edge-cases
status: draft
skill_version: git:3c1df3f5 files:a85c1012
---

# Cases: slice.legal-repository-document-delete-edge

## 1. What changes
LB-740; the gap scan's three confirmed rows for this slice

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.delete | legal-repository-document | delete | chg names legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-import.l.document | ripple | legal-repository-import.l.document | cascade | cascade | this slice's three edge rules (a gone document refuses what an open page sends, an in-process row cannot be deleted, leaving the page sends it) do not touch the import link; the cascade was already decided by the person (dec.2026-11-12.a-deleted-document-is-gone-for-good) and is not reopened by this change; see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | none | two-way | see legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | the three edge rules under test refuse a call on a gone or in-process document, or move the delete earlier when the page is left; none of them add, remove or redirect a history write; `legal-repository-document.delete`'s `writes_history` stays `[]`, so the action still writes no history row, matching the book exactly; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.delete.k.same-time | other | legal-repository-document.delete.r.when-the-delete-is-made | unknown | keep | The frontend's own "now" send (from leaving the Repository, opening a document, or closing the browser) and the delete automation's own already-scheduled erase (held from the moment Delete was pressed) are two separate mechanisms that can both end up trying to finish the same delete, with no row yet saying which one wins or what happens when the "now" send does not arrive before the schedule fires; see hp.browser-cutoff-architecture-open. The book's own `...r.when-the-delete-is-made` is itself `status: unknown`, blocked on `q.legal-repository-document-delete-when-the-browser-is-cut-off`, so this row cannot answer more than the book's own open rule does. Decided: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer. | q.legal-repository-document-delete-when-the-browser-is-cut-off | one-way | see legal-repository-document.delete.r.when-the-delete-is-made |

## 8. Questions
None: no questions yet.
