---
id: cases.legal-template-describe-base-and-draft
kind: cases
slice: slice.legal-template-describe-base-and-draft
change: chg.2026-11-30.legal-template-describe-base-and-draft
status: draft
---

# Cases: slice.legal-template-describe-base-and-draft

## 1. What changes
Describe chooses the basis and drafts the template. No book row changes: the slice builds rules the book already decides, front end first.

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
| legal-template.describe-base-and-draft~happy-path | other | happy path | legal-template.describe-base-and-draft.r.basis-options; legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.basis-options |
| legal-template.describe-base-and-draft~not-allowed | other | not allowed | legal-template.start-describing.r.who-may | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-base-and-draft~not-found | other | not found | legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance |
| legal-template.describe-base-and-draft~bad-input | other | bad input | n/a: Basis is a fixed choice | keep | does not apply | none | two-way | n/a: Basis is a fixed choice |
| legal-template.describe-base-and-draft~empty-input | other | empty input | legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields (a skip is a field) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields |
| legal-template.describe-base-and-draft~too-many | other | too many | n/a: at most two templates are offered (legal-template.describe-base-and-draft.r.basis-options) | keep | does not apply | none | two-way | n/a: at most two templates are offered (legal-template.describe-base-and-draft.r.basis-options) |
| legal-template.describe-base-and-draft~two-at-once | other | two at once | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once (each gets a free name) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-base-and-draft~half-done-step | other | half-done step | n/a in the build: makeDraft writes the template in one store write; the real backend owes it (hard parts) | keep | does not apply | none | two-way | n/a: n the build: makeDraft writes the template in one store write; the real backend owes it (hard parts) |
| legal-template.describe-base-and-draft~linked-thing-gone | other | linked thing gone | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting (edge slice) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-base-and-draft~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-base-and-draft~history | other | history | legal-template.history.created (written by makeDraft) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.history.created |
| legal-template.describe-base-and-draft~screen-states | other | screen states | legal-template.describe-base-and-draft.t.basis-title; legal-template.describe-base-and-draft.t.deal-name-left-as-a-field | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-base-and-draft.t.basis-title |

## 8. Questions
None: no question is open on these pages (see questions.md).
