---
id: cases.legal-template-describe-ask-the-questions
kind: cases
slice: slice.legal-template-describe-ask-the-questions
change: chg.2026-11-30.legal-template-describe-ask-the-questions
status: draft
---

# Cases: slice.legal-template-describe-ask-the-questions

## 1. What changes
Describe asks the questions a described template needs. No book row changes: the slice builds rules the book already decides, front end first.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.describe-ask-the-questions | legal-template | create | its decided rules are built in this slice | yes |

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
| legal-template.describe-ask-the-questions~happy-path | other | happy path | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items |
| legal-template.describe-ask-the-questions~not-allowed | other | not allowed | legal-template.start-describing.r.who-may | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-ask-the-questions~not-found | other | not found | n/a: no record is read | keep | does not apply | none | two-way | n/a: no record is read |
| legal-template.describe-ask-the-questions~bad-input | other | bad input | Something else typed on a value question is written in as the person's words (code); the book: legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items |
| legal-template.describe-ask-the-questions~empty-input | other | empty input | legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered |
| legal-template.describe-ask-the-questions~too-many | other | too many | legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most |
| legal-template.describe-ask-the-questions~two-at-once | other | two at once | n/a: the card belongs to one chat run | keep | does not apply | none | two-way | n/a: the card belongs to one chat run |
| legal-template.describe-ask-the-questions~half-done-step | other | half-done step | n/a: answers are held in the run until the draft | keep | does not apply | none | two-way | n/a: answers are held in the run until the draft |
| legal-template.describe-ask-the-questions~linked-thing-gone | other | linked thing gone | n/a | keep | does not apply | none | two-way | n/a: does not apply |
| legal-template.describe-ask-the-questions~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-ask-the-questions~history | other | history | n/a: no history row | keep | does not apply | none | two-way | n/a: no history row |
| legal-template.describe-ask-the-questions~screen-states | other | screen states | the plan message, the question card, the refusal "I need this one before I can draft it." | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items |

## 8. Questions
None: no question is open on these pages (see questions.md).
