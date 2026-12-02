---
id: cases.legal-template-describe-name-and-use-files
kind: cases
slice: slice.legal-template-describe-name-and-use-files
change: chg.2026-11-30.legal-template-describe-name-and-use-files
status: draft
---

# Cases: slice.legal-template-describe-name-and-use-files

## 1. What changes
Describe names the template and uses the files attached to it. No book row changes: the slice builds rules the book already decides, front end first.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.describe-name-and-use-files | legal-template | create | its decided rules are built in this slice | yes |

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
| legal-template.describe-name-and-use-files~happy-path | other | happy path | legal-template.describe-name-and-use-files.r.the-name-from-the-description; legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.r.the-name-from-the-description |
| legal-template.describe-name-and-use-files~not-allowed | other | not allowed | legal-template.start-describing.r.who-may; the Repository only for Legal roles (q.legal-template-which-file-sources-are-connected, answered) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.start-describing.r.who-may |
| legal-template.describe-name-and-use-files~not-found | other | not found | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection (a source not connected is not offered) | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| legal-template.describe-name-and-use-files~bad-input | other | bad input | legal-template.describe-name-and-use-files.r.only-pdf-doc-docx | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.r.only-pdf-doc-docx |
| legal-template.describe-name-and-use-files~empty-input | other | empty input | legal-template.describe-read-the-ask.r.files-only | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-read-the-ask.r.files-only |
| legal-template.describe-name-and-use-files~too-many | other | too many | legal-template.describe-name-and-use-files.r.several-files-follow-the-newest | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.r.several-files-follow-the-newest |
| legal-template.describe-name-and-use-files~two-at-once | other | two at once | legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once |
| legal-template.describe-name-and-use-files~half-done-step | other | half-done step | legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words |
| legal-template.describe-name-and-use-files~linked-thing-gone | other | linked thing gone | n/a in Describe: a Repository file gone after it is picked is Extract's rule | keep | does not apply | none | two-way | n/a: n Describe: a Repository file gone after it is picked is Extract's rule |
| legal-template.describe-name-and-use-files~part-way | other | part way | n/a: legal-template.start-describing answers it | keep | does not apply | none | two-way | n/a: legal-template.start-describing answers it |
| legal-template.describe-name-and-use-files~history | other | history | legal-template.history.created ("described") | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.history.created |
| legal-template.describe-name-and-use-files~screen-states | other | screen states | legal-template.describe-name-and-use-files.t.wrong-file-type; legal-template.describe-name-and-use-files.t.file-could-not-be-read | keep | built as the book says (front end, in memory) | none | two-way | see legal-template.describe-name-and-use-files.t.wrong-file-type |

## 8. Questions
None: no question is open on these pages (see questions.md).
