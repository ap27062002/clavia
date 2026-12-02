---
id: cases.legal-template-describe-run-the-steps
kind: cases
slice: slice.legal-template-describe-run-the-steps
change: chg.2026-11-30.legal-template-describe-run-the-steps
status: draft
---

# Cases: slice.legal-template-describe-run-the-steps

## 1. What changes
Describe runs its six steps and works out its case. No book row changes: the slice builds rules the book already decides, front end first.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.describe-run-the-steps | legal-template | create | its decided rules are built in this slice | yes |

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
| legal-template.describe-run-the-steps~happy-path | other | happy path | legal-template.describe-run-the-steps.r.runs-all-six-steps | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-run-the-steps.r.runs-all-six-steps |
| legal-template.describe-run-the-steps~not-allowed | other | not allowed | legal-template.start-describing.r.who-may | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-run-the-steps~not-found | other | not found | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have (no company template of the type) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-run-the-steps.r.case-known-type-we-dont-have |
| legal-template.describe-run-the-steps~bad-input | other | bad input | legal-template.describe-run-the-steps.r.case-unfamiliar-type | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-run-the-steps.r.case-unfamiliar-type |
| legal-template.describe-run-the-steps~empty-input | other | empty input | legal-template.describe-read-the-ask.r.too-little-to-know-the-kind | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.r.too-little-to-know-the-kind |
| legal-template.describe-run-the-steps~too-many | other | too many | n/a: one template per chat (legal-template.start-describing.r.one-template-per-chat) | keep | does not apply | none | two-way | n/a: one template per chat (legal-template.start-describing.r.one-template-per-chat) |
| legal-template.describe-run-the-steps~two-at-once | other | two at once | n/a: each run is its own chat | keep | does not apply | none | two-way | n/a: each run is its own chat |
| legal-template.describe-run-the-steps~half-done-step | other | half-done step | n/a in the build: steps are shown as one canned list; a failed step is the backend's | keep | does not apply | none | two-way | n/a: n the build: steps are shown as one canned list; a failed step is the backend's |
| legal-template.describe-run-the-steps~linked-thing-gone | other | linked thing gone | n/a | keep | does not apply | none | two-way | n/a: does not apply |
| legal-template.describe-run-the-steps~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-run-the-steps~history | other | history | n/a: the steps write no history row | keep | does not apply | none | two-way | n/a: the steps write no history row |
| legal-template.describe-run-the-steps~screen-states | other | screen states | legal-template.describe-run-the-steps.r.the-working-steps-of-describe (the working steps list) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-run-the-steps.r.the-working-steps-of-describe |

## 8. Questions
None: no question is open on these pages (see questions.md).
