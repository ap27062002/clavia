---
id: cases.legal-template-describe-base-and-draft-edge
kind: cases
slice: slice.legal-template-describe-base-and-draft-edge
change: chg.2026-11-30.legal-template-describe-base-and-draft-edge
status: draft
---

# Cases: slice.legal-template-describe-base-and-draft-edge

## 1. What changes
Describe asks the base again when the picked template is archived. No book row changes: the slice builds rules the book already decides, front end first.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.describe-base-and-draft | legal-template | create | its decided rules are built in this slice | yes |

## 3. Ripple rows
None: the page's ripple section says it sets no link row; the starter legal-template.start-describing holds the flow's ripple rows.

## 4. Part-way rows
None: legal-template.start-describing answers for people part way through.

## 5. Step kind rows
None: Describe has no step kinds of its own.

## 6. History rows
None: the only history row is legal-template.history.created, written when the draft is made (legal-template.start-describing).

## 7. Other rows
The grid of cases, each answered by a book rule or n/a with its reason (answer keep: the build keeps the book's answer):

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.describe-base-and-draft~happy-path | other | happy path | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-base-and-draft~not-allowed | other | not allowed | legal-template.start-describing.r.who-may | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-base-and-draft~not-found | other | not found | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting (deleted is the same as archived) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-base-and-draft~bad-input | other | bad input | n/a: fixed choice | keep | does not apply | none | two-way | n/a: fixed choice |
| legal-template.describe-base-and-draft~empty-input | other | empty input | n/a: Basis is needed | keep | does not apply | none | two-way | n/a: Basis is needed |
| legal-template.describe-base-and-draft~too-many | other | too many | n/a | keep | does not apply | none | two-way | n/a: does not apply |
| legal-template.describe-base-and-draft~two-at-once | other | two at once | the archive by another person is this case (legal-template.describe-base-and-draft.x.the-basis-is-archived-mid-way) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-base-and-draft~half-done-step | other | half-done step | n/a: nothing is drafted from a gone basis | keep | does not apply | none | two-way | n/a: nothing is drafted from a gone basis |
| legal-template.describe-base-and-draft~linked-thing-gone | other | linked thing gone | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-base-and-draft~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-base-and-draft~history | other | history | n/a: no history row; the archive writes its own | keep | does not apply | none | two-way | n/a: no history row; the archive writes its own |
| legal-template.describe-base-and-draft~screen-states | other | screen states | the reply "<name> is no longer available." and the Basis card again | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |

## 8. Questions
None: no question is open on these pages (see questions.md).
