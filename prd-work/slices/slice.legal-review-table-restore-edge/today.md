---
slice: slice.legal-review-table-restore-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1957
made_at: 2026-12-04T02:10:00Z
status: draft
slice_kind: bug
---

# Today: a restore that arrives for a table already Active

The code was read on origin/main (217936b40), at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-review-table.restore.r.only-an-archived-table-is-restored.lb-1957 | rule-differs | legal-review-table.restore.r.only-an-archived-table-is-restored | setStatus sets the status without reading the current one, so a restore of an already Active table still writes a new history row 'restored the table' and a new Last updated instead of changing nothing (Atlas LB-1957) |

Seeds given to find_touched.py: legal-review-table.restore.r.only-an-archived-table-is-restored (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the seed rule is decided by | n/a: the decision is read, not changed |
| legal-review-table | part-10-review-tables/legal-review-table/00-about.md | reads | the thing of the seed rule; no field, state or link of it changes | n/a: no row of the thing is changed |
| legal-review-table.f.status | part-10-review-tables/legal-review-table/00-about.md | reads | the field the rule names, written by setStatus on every call | n/a: the field is read, not changed |
| legal-review-table.restore | part-10-review-tables/legal-review-table/restore.md | reads | the action the seed rule belongs to and the store call it reaches | t.02 |
| legal-review-table.restore.k.changed-while-open | part-10-review-tables/legal-review-table/restore.md | reads | one of the two cases the seed rule names | n/a: the case row is read, not changed |
| legal-review-table.restore.k.same-time | part-10-review-tables/legal-review-table/restore.md | reads | the other case the seed rule names | n/a: the case row is read, not changed |
| legal-review-table.restore.r.only-an-archived-table-is-restored | part-10-review-tables/legal-review-table/restore.md | changes | the seed and the gap row: the code must follow it, a restore that arrives for an already Active table changes nothing | t.01, t.02, t.03 |
| legal-review-table.restore.x.matt-restores-old-ndas | part-10-review-tables/legal-review-table/restore.md | reads | named by the seed rule: the happy path that must keep working | n/a: the example is read, not changed |
| legal-review-table.restore.x.restored-twice | part-10-review-tables/legal-review-table/restore.md | reads | named by the seed rule: the same-time example this change is | n/a: the example is read, not changed |
| legal-review-table.s.active | part-10-review-tables/legal-review-table/00-about.md | reads | named by the seed rule: the state to show as it is now | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the seed rule quotes; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the one sample store; setStatus is the write both Archive and Restore go through, and touch is the last write of every action |
| fe:clavia/reviewTables/ReviewTablesListScreen.tsx | n/a | n/a | yes | added by reader: the list's row menu, the only caller of restoreReviewTable; it picks Restore from the row's status as the row was drawn and re-reads the list on every change |
| fe:data/reviewTables.test.ts | n/a | n/a | yes | added by reader: the store's tests, where archive and restore are already covered |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | setStatus finds the table by id and writes its status without ever reading the status it already has, so a restore of an already Active table is written again. | legal-review-table.restore.r.only-an-archived-table-is-restored | fe:data/reviewTables.ts "t.status = status" | no |
| t.02 | restoreReviewTable is the one line setStatus(tableId, 'active', 'restored the table'), so a Restore that arrives for an already Active table reaches the same write as one for an Archived table. | legal-review-table.restore.r.only-an-archived-table-is-restored | fe:data/reviewTables.ts "return setStatus(tableId, 'active', 'restored the table')" | no |
| t.03 | touch both moves Last updated to now and pushes a history row, and setStatus calls it on every call, so the second restore adds exactly those two writes. | legal-review-table.restore.r.only-an-archived-table-is-restored | fe:data/reviewTables.ts "t.lastUpdated = new Date().toISOString()" · fe:data/reviewTables.ts "at: new Date().toISOString()," | no |
| t.04 | The list's row menu shows Restore only on a row it drew as Archived, and its press calls restoreReviewTable and then shows the message. | legal-review-table.restore.r.list-row-archived-note-restore-table | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "if (row.status === 'active') {" · fe:clavia/reviewTables/ReviewTablesListScreen.tsx "void restoreReviewTable(row.id).then(() => done(" | yes |
| t.05 | The list re-reads itself whenever this module changes anything, so after a restore the person's own list reads the table Active again. | legal-review-table.r.the-list-loads-as-the-intake-list-does | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "}, [view, owners, search, lastUpdated, version])" | yes |
| t.06 | The row menu item's own check offers Restore only while the table is archived, so a page that still drew the row Archived is the way a second restore is sent at all. | legal-review-table.restore.r.list-row-archived-note-restore-table | fe:data/reviewTables.ts "case 'restore':" | yes |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json_id_paths for this seed; the store is module state in one file and the table's status is a plain field | 0 |
| used-by | grep app/src for restoreReviewTable and setStatus: the list's row menu is the one caller, and setStatus is reached only from archiveReviewTable and restoreReviewTable | 1 |
| history | the store's history rows are written by touch and read back by nothing outside the table; the second restore adds one | 0 |
| timer | grep app/src/data/reviewTables.ts for setInterval or setTimeout: the module's own sample latency only, which writes nothing | 0 |
| shared-code | setStatus is shared by Archive and Restore, so a guard written for Restore alone must not change what Archive does | 1 |
| copy | grep app/src for duplicateReviewTable: the copy carries the table's fields but never its status write, so no copy reaches this ending | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | restoreReviewTable | the list's row menu | n/a: nothing stored; the call is made from the screen | a second entry that does not read the status first would write a second history row and move Last updated on a table that is already Active | legal-review-table.restore.r.only-an-archived-table-is-restored | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "void restoreReviewTable(row.id).then(() => done(" |
| h.02 | shared-code | setStatus | archiveReviewTable and restoreReviewTable | n/a: nothing stored; one function is called from two actions | a guard added inside setStatus for every status would also stop an Archive of an already Archived table, which is not this ticket | legal-review-table.restore.r.only-an-archived-table-is-restored | fe:data/reviewTables.ts "return setStatus(tableId, 'archived', 'archived the table')" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | legal-review-table.restore.r.only-an-archived-table-is-restored | if a restore arrives for a table that is already Active, the system changes nothing and shows the table as it is now | setStatus writes the status and touch moves Last updated and pushes a history row on every call, so a second restore changes two things | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02 and t.03: the second restore is written: the status is set again, Last updated moves and a history row is pushed. The book's rule forbids all three.
- t.04, t.05 and t.06 are already true and are only read: the row menu is offered Restore only on an Archived row, its press calls the store, and the list re-reads itself on every change.

## 8. Open points for decide-cases
None: the book settles it (legal-review-table.restore.r.only-an-archived-table-is-restored, decided by dec.2026-10-27.pm-is-the-reference), so nothing here is a door: no field changes shape, nothing is sent, nobody part way is changed, nothing is deleted and no permission changes.
