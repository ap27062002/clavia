---
id: cases.legal-template-restore-edge
kind: cases
slice: slice.legal-template-restore-edge
change: chg.2026-11-30.legal-template-restore-edge
status: draft
---

# Cases: slice.legal-template-restore-edge

## 1. What changes
A restore of a template that is not archived changes nothing. The rules are in `part-3-templates/legal-template/restore.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.restore | legal-template | update | the edge rule of restore | yes |

## 3. Ripple rows
None: a refused restore touches no link.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore~a-page-still-open | part-way | a page that still showed it Archived | keep | keep | nothing changes; the page shows it as it is now | none | two-way | see legal-template.restore.r.only-an-archived-template-is-restored |

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore~legal-template.history | history | Activity | no line for the second restore | keep | one "restored" line, not two | none | two-way | see legal-template.restore.r.only-an-archived-template-is-restored |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore.k.two-at-once | other | two restores at once | keep | keep | the first restores, the second changes nothing | none | two-way | see legal-template.restore.r.only-an-archived-template-is-restored |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
