---
id: cases.legal-template-set-detail-edge
kind: cases
slice: slice.legal-template-set-detail-edge
change: chg.2026-11-30.legal-template-set-detail-edge
status: draft
---

# Cases: slice.legal-template-set-detail-edge

## 1. What changes
Change a template's Type, Jurisdiction or Language in Details, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.set-detail | legal-template | update | this slice builds it | yes |

## 3. Ripple rows
None: this action deletes nothing and moves no link.

## 4. Part-way rows
None: nobody is part way through this action.

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
None: the line is written by the main slice.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-detail.k.read-only | other | legal-template.s.archived | read only; refused | block | archived refused by the API; older version on show only on the screen | none | two-way | see legal-template.set-detail.r.read-only-details-take-no-change |
| legal-template.set-detail.k.two-at-once | other | none | the later kept, both lines | keep | last write wins | none | two-way | see legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail |
| legal-template.set-detail.k.empty-input | other | none | Jurisdiction/Language may clear; Type never | block | "A template always has a type." | none | two-way | see legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail |

## 8. Questions
None: no questions open for this slice.
