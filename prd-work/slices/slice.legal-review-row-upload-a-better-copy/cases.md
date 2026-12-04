---
id: cases.legal-review-row-upload-a-better-copy
kind: cases
slice: slice.legal-review-row-upload-a-better-copy
change: chg.2026-12-04.legal-review-row-upload-a-better-copy
status: draft
---

# Cases: slice.legal-review-row-upload-a-better-copy

## 1. What changes
upload a better copy of an Unreadable review table row is built and the book's own rows for it are kept

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-row.upload-a-better-copy | legal-review-row | update | chg names legal-review-row.upload-a-better-copy | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-row.upload-a-better-copy~legal-review-row.l.table | ripple | legal-review-row.l.table | keep | keep | the table keeps its rows and columns; only this row's file and answers change, and the row keeps its name and place, as the book's own ripple row says | none | two-way | see legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-row.upload-a-better-copy~legal-review-reading.l.rows | ripple | legal-review-reading.l.rows | keep | keep | a reading already running or waiting goes on; the row's new reading waits behind it, as the book's own ripple row says | none | two-way | see legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach. The row's assignee is not part way
through anything: the row stays theirs, and the book's part-way row keeps them
(legal-review-row.upload-a-better-copy~legal-review-row.s.assigned, answer keep).

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes. The page's own
`writes_history` is empty, so a better copy writes no history line.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no one-way door. The page's five rules are all `decided` by a person
(dec.2026-10-27.pm-is-the-reference, dec.2026-11-30.review-table-roles,
dec.2026-11-30.only-pdf-doc-and-docx-become-rows, dec.2026-11-30.a-better-copy-stays-in-the-table), and its
dialog's words and the link under the name are the book's own screen rows
(screen.review-better-copy-dialog.choose-file, screen.review-better-copy-dialog.cancel,
screen.review-table.better-copy-link). The one rule of the page that is still unknown
(legal-review-row.upload-a-better-copy.r.two-copies-at-once) is not this slice's to decide: its question
q.legal-review-row-two-better-copies is `who: [engineering]`, `door: two-way`, and nothing in this slice
settles it (o.02 stays open for it). The sample store standing in for the backend is the ticket's own decision
(Harshal Kotti, 2 Dec 2026), and this change adds no stored field, sends no message and deletes nothing.
