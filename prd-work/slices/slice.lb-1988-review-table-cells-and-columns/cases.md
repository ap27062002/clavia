---
id: cases.lb-1988-review-table-cells-and-columns
kind: cases
slice: slice.lb-1988-review-table-cells-and-columns
change: chg.2026-12-03.lb-1988-review-table-cells-and-columns
status: draft
---

# Cases: slice.lb-1988-review-table-cells-and-columns

## 1. What changes
the Review Tables table screen, its cells, its columns and the Add columns dialog are built; every book row keeps its text and the code follows it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-answer.verify | legal-review-answer | update | the cell card's Verify and Unverify call it; it must clear a flag | yes |
| legal-review-answer.flag | legal-review-answer | update | the cell card's Flag calls it; it must remove a verification | yes |
| legal-review-answer.edit | legal-review-answer | update | the cell card's pencil and a cell's double-click call it; a saved edit must be Verified and drop its flag | yes |
| legal-review-answer.accept-rerun | legal-review-answer | update | the cell's Accept on a re-run calls it and makes the new reading the answer | yes |
| legal-review-answer.reject-rerun | legal-review-answer | update | the cell's Reject on a re-run calls it and keeps the answer and its verification | yes |
| legal-review-column.add | legal-review-column | create | the column card and the Add columns dialog call it; the column goes at the end and reads every document | yes |
| legal-review-column.remove | legal-review-column | delete | the column menu's Delete column calls it at once, with Undo for 10 s | yes |
| legal-review-row.remove | legal-review-row | delete | the row menu's Remove from table and the selection bar's Remove call it at once, with Undo for 10 s | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-column.add~legal-review-column.l.mentions | ripple | legal-review-column.l.mentions | keep | keep | the columns the new prompt mentions are not changed; the new column holds their ids and is read after them (legal-review-column.r.column-read-after-columns-mentions-column) | none | two-way | see legal-review-column.add~legal-review-column.l.mentions |
| legal-review-column.add~legal-review-view.l.sort-column | ripple | legal-review-view.l.sort-column | keep | keep | no person's sort names a column before it is added, so every view's sort stays as it was (legal-review-view.r.settings-kept-per-person-per-table) | none | two-way | see legal-review-column.add~legal-review-view.l.sort-column |
| legal-review-column.add~legal-review-view.l.filter-columns | ripple | legal-review-view.l.filter-columns | keep | keep | no person's filter names a column before it is added, so every view's filters stay as they were (legal-review-view.r.settings-kept-per-person-per-table) | none | two-way | see legal-review-column.add~legal-review-view.l.filter-columns |
| legal-review-column.add~legal-review-reading.l.columns | ripple | legal-review-reading.l.columns | keep | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn (legal-review-reading.start.r.one-reading-at-a-time-per-table); the sample store reads nothing, so it adds no reading | none | two-way | see legal-review-column.add~legal-review-reading.l.columns |
| legal-review-column.remove~legal-review-answer.l.column | ripple | legal-review-answer.l.column | cascade | cascade | every answer of the column goes with it, verified ones included, with their comments and history; Undo puts them back (legal-review-column.remove.r.goes-at-once-with-undo) | none | two-way | see legal-review-column.remove~legal-review-answer.l.column |
| legal-review-column.remove~legal-review-reading.l.columns | ripple | legal-review-reading.l.columns | clear | clear | a reading that waits or runs with the column still to read drops the column's cells and its total drops (legal-review-reading.r.a-removed-column-or-row-leaves-the-reading); the sample store records a reading as already done, so nothing waits | none | two-way | see legal-review-column.remove~legal-review-reading.l.columns |
| legal-review-column.remove~legal-review-column.l.mentions | ripple | legal-review-column.l.mentions | clear | clear | each column that mentions the removed one keeps its name as plain text; its answers stay (legal-review-column.remove.r.a-mention-becomes-plain-text) | none | two-way | see legal-review-column.remove~legal-review-column.l.mentions |
| legal-review-column.remove~legal-review-view.l.width-columns | ripple | legal-review-view.l.width-columns | clear | clear | a width a person kept for the removed column goes (legal-review-view.r.a-removed-column-leaves-every-view); the sample store keeps no per-person width | none | two-way | see legal-review-column.remove~legal-review-view.l.width-columns |
| legal-review-column.remove~legal-review-view.l.hidden-columns | ripple | legal-review-view.l.hidden-columns | clear | clear | a person who hid the removed column, and their count of hidden columns, go (legal-review-view.r.a-removed-column-leaves-every-view) | none | two-way | see legal-review-column.remove~legal-review-view.l.hidden-columns |
| legal-review-column.remove~legal-review-view.l.sort-column | ripple | legal-review-view.l.sort-column | clear | clear | a person sorted by the removed column loses that sort (legal-review-view.r.a-removed-column-leaves-every-view) | none | two-way | see legal-review-column.remove~legal-review-view.l.sort-column |
| legal-review-column.remove~legal-review-view.l.filter-columns | ripple | legal-review-view.l.filter-columns | clear | clear | a person's filter rule on the removed column goes (legal-review-view.r.a-removed-column-leaves-every-view) | none | two-way | see legal-review-column.remove~legal-review-view.l.filter-columns |
| legal-review-row.remove~legal-review-answer.l.row | ripple | legal-review-answer.l.row | cascade | cascade | every answer of the row goes with it, with its comments and history; Undo within 10 seconds puts them back (legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from) | none | two-way | see legal-review-row.remove~legal-review-answer.l.row |
| legal-review-row.remove~legal-review-reading.l.rows | ripple | legal-review-reading.l.rows | clear | clear | a reading running or waiting over the row leaves its cells out and its total drops (legal-review-reading.r.a-removed-column-or-row-leaves-the-reading); the sample store records a reading as done, so nothing waits | none | two-way | see legal-review-row.remove~legal-review-reading.l.rows |
| legal-review-row.remove~legal-review-row.l.table | ripple | legal-review-row.l.table | keep | keep | the table stays, with its other rows and its columns; its Last updated moves (legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from) | none | two-way | see legal-review-row.remove~legal-review-row.l.table |
| legal-review-row.remove~legal-review-row.l.repository-document | ripple | legal-review-row.l.repository-document | keep | keep | the Repository document stays in the Repository, untouched (legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from) | none | two-way | see legal-review-row.remove~legal-review-row.l.repository-document |
| legal-review-row.remove~legal-review-row.l.watched-folder | ripple | legal-review-row.l.watched-folder | keep | keep | the watched folder and its file stay; the file does not count as new again, only a new version counts (legal-review-row.remove.r.a-removed-watched-file-is-not-new-again) | none | two-way | see legal-review-row.remove~legal-review-row.l.watched-folder |
| legal-review-row.remove~legal-review-row.l.assignee | ripple | legal-review-row.l.assignee | keep | keep | the assignee's user record is not touched; they no longer have the row to review (legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from) | none | two-way | see legal-review-row.remove~legal-review-row.l.assignee |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-answer.verify~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: a verify still writes its line with who verified and when, as legal-review-answer.history.events says; the line is written in the sample store's own history, for the session | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |
| legal-review-answer.flag~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: a flag still writes its line with who flagged and the reason given, as legal-review-answer.history.events says | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |
| legal-review-answer.edit~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: an edit still writes its line with what Clavia read and what the person saved, as legal-review-answer.edit.r.history-edited-name-clavia-read-value says; this ticket makes a saved edit Verified, and the line's fields are the same | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |
| legal-review-answer.accept-rerun~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: an accept still writes its line with the old and the new reading, as legal-review-answer.accept-rerun.t.history-accepted says | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |
| legal-review-answer.reject-rerun~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: a reject still writes its line and leaves the answer as it was, as legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading says | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |

The five one-way history rows are not this change's doing: they copy a person's name into a history line and
go on doing so. Their question, q.legal-review-answer-history-store-and-keep, is answered by
dec.2026-11-30.answer-history-lives-as-long-as-the-answer (each line keeps person ids, shown as names when read),
so nothing waits on the person here.

## 7. Other rows
None: no other row. The hard-part judge adds them.

## 8. Questions
None: no one-way door and no open question blocks this slice. The two 2 Dec rules it rests on are decided
(dec.2026-12-02.rows-and-columns-go-at-once-with-undo, dec.2026-12-02.columns-move-only-by-dragging), the history
question its five history rows name is answered by dec.2026-11-30.answer-history-lives-as-long-as-the-answer, and
o.01-o.03 of today.md are two-way: the session's sample store keeps what Undo puts back, and no stored shape
changes.
