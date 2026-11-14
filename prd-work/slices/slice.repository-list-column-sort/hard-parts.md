---
id: hard-parts.slice.repository-list-column-sort
kind: hard-parts
slice: slice.repository-list-column-sort
change: chg.2026-11-14.repository-list-column-sort
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.repository-list-column-sort/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.repository-list-column-sort

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.the-default-order-has-no-heading | the default order, newest first by Created on, has no heading: the six headings are Name to Source, so on first open no heading shows an arrow, and once a heading is clicked no click brings the default order back | the rule asks for an arrow for the direction and never to turn sorting off, while the default sort is on a column the table does not draw | book.1 | legal-repository-document.r.every-heading-sorts-and-blanks-go-last · screen.repository-list.column-sort · fe:data/repository.ts "export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" | screen.repository-list.k.default-sort-no-heading | kept |
| hp.sorted-column-hidden-by-grouping | a list sorted by Counterparty (or Type) and then grouped by it hides that column, so the sort stays on with no heading showing its arrow and no way to turn its direction | grouping hides the grouped column and keeps the sort, as the rules ask; the two rules meet here and neither says what the headings show | code.1 | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" · fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setList({ sort: nextSort(sort, c.sort) })}" | screen.repository-list.k.sorted-column-grouped-away | kept |
| hp.ties-repeat-or-skip-between-batches | sorting by Status, Type or Source puts many documents on one value; read 25 at a time by offset, ties with no id tie-break can repeat or skip a row between batches | the browser sends only the field and the direction; Intake's paging names the row id as the tie-break, and List is not exported here; mergeBatches drops a repeat but cannot bring back a skipped row | code.2 | fe:data/repository.ts "sort: state.sort," · feat.intake-list.scope.paging · fe:clavia/shared/scrollBatches.ts "a row that moved between two batches" | proof: sorted by Status with 60 documents all Active, scrolling to the end shows each of the 60 once | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the list stores nothing; its view lives in the page address |
| Scale and read limits | hp.ties-repeat-or-skip-between-batches |
| Abuse | does not apply: the list only reads, and the server checks the Legal role on every call (legal-repository-document.r.every-call-is-checked-at-the-server) |
| Who may do it | does not apply: Legal roles only, unchanged by this slice; LegalOnly and the server gate it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | hp.the-default-order-has-no-heading, hp.sorted-column-hidden-by-grouping |
| History that must survive a delete | does not apply: the list writes no history |
| People part way through | does not apply: nobody is part way through a list read; a new read starts from the first batch |
| Different behaviour per kind | does not apply: every document type and source is drawn the same way |
| Two things at the same time | does not apply: two people reading the list read the same documents; nothing is written |
| A trigger or timer that runs twice | does not apply: the only timer is the 300 ms search pause, which reads and writes no record |
| Old data and the move to the new rule | does not apply: the Vault was browser sample data and nothing stored moves |
