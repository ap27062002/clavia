---
id: cases.repository-list-column-sort
kind: cases
slice: slice.repository-list-column-sort
change: chg.2026-11-14.repository-list-column-sort
status: draft
---

# Cases: slice.repository-list-column-sort

## 1. What changes
the Repository list's headings sort as screen.repository-list.column-sort and its rule say

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.repository-list.k.default-sort-no-heading | other | legal-repository-document.r.every-heading-sorts-and-blanks-go-last | newest first by Created on, never off; Created on is not a visible column | keep | hp.the-default-order-has-no-heading: the decided rule and the request answer it: the list starts newest first by Created on, which has no heading, and a sort only moves to another column; the code does this | none | two-way | see legal-repository-document.r.every-heading-sorts-and-blanks-go-last |
| screen.repository-list.k.sorted-column-grouped-away | other | legal-repository-document.r.one-level-of-grouping | hide the grouped column; rows inside a group follow the current sort | keep | hp.sorted-column-hidden-by-grouping: the decided rule answers it: the grouped column is hidden and rows inside a group keep the current sort, even when that sort is on the hidden column; the code does this | none | two-way | see legal-repository-document.r.one-level-of-grouping |

## 8. Questions
None: no questions; both other rows are answered by decided rules.
