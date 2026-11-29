---
id: cases.legal-template-describe-read-the-ask-edge
kind: cases
slice: slice.legal-template-describe-read-the-ask-edge
change: chg.2026-11-30.legal-template-describe-read-the-ask-edge
status: draft
---

# Cases: slice.legal-template-describe-read-the-ask-edge

## 1. What changes
For a new jurisdiction, Describe offers the closest template as base. No book row changes: the slice builds rules the book already decides, front end first.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.describe-read-the-ask | legal-template | create | its decided rules are built in this slice | yes |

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
| legal-template.describe-read-the-ask~happy-path | other | happy path | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction |
| legal-template.describe-read-the-ask~not-allowed | other | not allowed | legal-template.start-describing.r.who-may | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-read-the-ask~not-found | other | not found | n/a: with no published template of the type the case is legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance | keep | does not apply | none | two-way | n/a: with no published template of the type the case is legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance |
| legal-template.describe-read-the-ask~bad-input | other | bad input | n/a: the card is a fixed choice | keep | does not apply | none | two-way | n/a: the card is a fixed choice |
| legal-template.describe-read-the-ask~empty-input | other | empty input | n/a: Basis is needed and cannot be skipped (legal-template.describe-base-and-draft.r.basis-options) | keep | does not apply | none | two-way | n/a: Basis is needed and cannot be skipped (legal-template.describe-base-and-draft.r.basis-options) |
| legal-template.describe-read-the-ask~too-many | other | too many | n/a: every published template of the type is listed; the type has few | keep | does not apply | none | two-way | n/a: every published template of the type is listed; the type has few |
| legal-template.describe-read-the-ask~two-at-once | other | two at once | n/a: the card writes nothing | keep | does not apply | none | two-way | n/a: the card writes nothing |
| legal-template.describe-read-the-ask~half-done-step | other | half-done step | n/a: nothing is written until the draft | keep | does not apply | none | two-way | n/a: nothing is written until the draft |
| legal-template.describe-read-the-ask~linked-thing-gone | other | linked thing gone | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-read-the-ask~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-read-the-ask~history | other | history | n/a: no history row | keep | does not apply | none | two-way | n/a: no history row |
| legal-template.describe-read-the-ask~screen-states | other | screen states | legal-template.describe-base-and-draft.t.basis-title (other Describes); this card's title is the build's, see decisions-review | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.t.basis-title |

## 8. Questions
None: no question is open on these pages (see questions.md).
