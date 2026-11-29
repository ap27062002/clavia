---
id: cases.legal-template-describe-read-the-ask
kind: cases
slice: slice.legal-template-describe-read-the-ask
change: chg.2026-11-30.legal-template-describe-read-the-ask
status: draft
---

# Cases: slice.legal-template-describe-read-the-ask

## 1. What changes
Describe reads the ask: its kind, its language and its files. No book row changes: the slice builds rules the book already decides, front end first.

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
| legal-template.describe-read-the-ask~happy-path | other | happy path | legal-template.describe-read-the-ask.r.a-clear-kind | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.r.a-clear-kind |
| legal-template.describe-read-the-ask~not-allowed | other | not allowed | legal-template.start-describing.r.who-may (the starter page answers it; the code calls allow before reading) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-read-the-ask~not-found | other | not found | n/a: reading the ask reads no stored record | keep | does not apply | none | two-way | n/a: reading the ask reads no stored record |
| legal-template.describe-read-the-ask~bad-input | other | bad input | legal-template.describe-read-the-ask.r.not-a-template-ask; legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.r.not-a-template-ask |
| legal-template.describe-read-the-ask~empty-input | other | empty input | legal-template.describe-read-the-ask.r.too-little-to-know-the-kind; legal-template.describe-read-the-ask.r.files-only | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.r.too-little-to-know-the-kind |
| legal-template.describe-read-the-ask~too-many | other | too many | legal-template.start-describing.r.one-template-per-chat (two types in one ask) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.one-template-per-chat |
| legal-template.describe-read-the-ask~two-at-once | other | two at once | n/a: reading the ask writes nothing | keep | does not apply | none | two-way | n/a: reading the ask writes nothing |
| legal-template.describe-read-the-ask~half-done-step | other | half-done step | n/a: nothing is written until the draft (legal-template.describe-base-and-draft) | keep | does not apply | none | two-way | n/a: nothing is written until the draft (legal-template.describe-base-and-draft) |
| legal-template.describe-read-the-ask~linked-thing-gone | other | linked thing gone | n/a: no link is read here; a gone basis is legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | keep | does not apply | none | two-way | n/a: no link is read here; a gone basis is legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting |
| legal-template.describe-read-the-ask~part-way | other | part way | n/a: legal-template.start-describing answers for people part way through | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers for people part way through |
| legal-template.describe-read-the-ask~history | other | history | n/a: no history row; the created row is written by the draft (legal-template.history.created) | keep | does not apply | none | two-way | n/a: no history row; the created row is written by the draft (legal-template.history.created) |
| legal-template.describe-read-the-ask~screen-states | other | screen states | legal-template.describe-read-the-ask.t.kind-unclear; legal-template.describe-read-the-ask.t.not-a-template-ask; legal-template.describe-read-the-ask.t.filed-under-other | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.t.kind-unclear |

## 8. Questions
None: no question is open on these pages (see questions.md).
