---
id: cases.legal-template-set-detail
kind: cases
slice: slice.legal-template-set-detail
change: chg.2026-11-30.legal-template-set-detail
status: draft
---

# Cases: slice.legal-template-set-detail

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
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-detail~kinds-legal-template-activity.detail-changed | history | Activity | changed <detail> to <value> | copy | one line per change | none | two-way | see legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-detail.k.not-allowed | other | actor | read only for a Commenter and others | block | server refuses | none | two-way | see legal-template.set-detail.r.who-may |
| legal-template.set-detail.k.bad-input | other | lists | only listed values | block | "<value> is not on the list." | q.tpl-detail-lists | two-way | see legal-template.set-detail.r.the-type-list-is-the-contract-types |
| legal-template.set-detail.k.word-mode | other | settings | still changeable | keep | details work in Word mode | none | two-way | see legal-template.set-detail.r.details-work-in-word-mode |
| legal-template.set-detail.k.editor | other | legal-template.share | directly, no suggestion | keep | an Editor changes as the owner does | none | two-way | see legal-template.set-detail.r.an-editors-change-goes-into-the-draft |

## 8. Questions
- q.tpl-detail-lists: The book asks for searchable lists (with flags and regions for jurisdictions) but names no exact list; the build has its own. (two-way; see questions.md)
