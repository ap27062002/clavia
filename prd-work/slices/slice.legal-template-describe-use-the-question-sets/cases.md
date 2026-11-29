---
id: cases.legal-template-describe-use-the-question-sets
kind: cases
slice: slice.legal-template-describe-use-the-question-sets
change: chg.2026-11-30.legal-template-describe-use-the-question-sets
status: draft
---

# Cases: slice.legal-template-describe-use-the-question-sets

## 1. What changes
Describe uses its question sets, and what their answers set. No book row changes: the slice builds rules the book already decides, front end first.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.describe-use-the-question-sets | legal-template | create | its decided rules are built in this slice | yes |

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
| legal-template.describe-use-the-question-sets~happy-path | other | happy path | legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples |
| legal-template.describe-use-the-question-sets~not-allowed | other | not allowed | legal-template.start-describing.r.who-may | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-use-the-question-sets~not-found | other | not found | n/a: a type with no set uses the Other set (code: QUESTION_SETS.other) | keep | does not apply | none | two-way | n/a: a type with no set uses the Other set (code: QUESTION_SETS.other) |
| legal-template.describe-use-the-question-sets~bad-input | other | bad input | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states (edge slice) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states |
| legal-template.describe-use-the-question-sets~empty-input | other | empty input | legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked |
| legal-template.describe-use-the-question-sets~too-many | other | too many | legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most |
| legal-template.describe-use-the-question-sets~two-at-once | other | two at once | n/a | keep | does not apply | none | two-way | n/a: does not apply |
| legal-template.describe-use-the-question-sets~half-done-step | other | half-done step | n/a | keep | does not apply | none | two-way | n/a: does not apply |
| legal-template.describe-use-the-question-sets~linked-thing-gone | other | linked thing gone | n/a | keep | does not apply | none | two-way | n/a: does not apply |
| legal-template.describe-use-the-question-sets~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-use-the-question-sets~history | other | history | n/a: no history row | keep | does not apply | none | two-way | n/a: no history row |
| legal-template.describe-use-the-question-sets~screen-states | other | screen states | the question card rows of each set | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked |

## 8. Questions
None: no question is open on these pages (see questions.md).
