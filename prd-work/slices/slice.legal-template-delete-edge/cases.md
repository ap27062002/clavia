---
id: cases.legal-template-delete-edge
kind: cases
slice: slice.legal-template-delete-edge
change: chg.2026-11-30.legal-template-delete-edge
status: draft
---

# Cases: slice.legal-template-delete-edge

## 1. What changes
A delete that stops part way is tried again, or the template returns. The rules are in `part-3-templates/legal-template/delete.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.delete | legal-template | delete | the edge rules of delete | yes |

## 3. Ripple rows
None: the edge rules add no link beyond the main delete slice.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.delete~a-page-still-open | part-way | a page still showing the template | block | block | a change, publish, archive, share, download, Use Template or second delete is refused | none | two-way | see legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.delete~half-done-delete | part-way | a delete stopped part way | keep | keep | retried; off every list meanwhile; back with a message if it cannot finish | none | two-way | see legal-template.delete.r.a-delete-that-stops-part-way |

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
None: a refused call writes nothing; a delete that comes back writes no Activity line.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.delete.k.two-at-once | other | two people delete one template | block | block | the second delete is refused as gone | none | two-way | see legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
