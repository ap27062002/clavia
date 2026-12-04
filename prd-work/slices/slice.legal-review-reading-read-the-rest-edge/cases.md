---
id: cases.slice.legal-review-reading-read-the-rest-edge
kind: cases
slice: slice.legal-review-reading-read-the-rest-edge
change: chg.2026-12-04.lb-1894-read-the-rest-of-a-stopped-reading
status: draft
---

# Cases: slice.legal-review-reading-read-the-rest-edge

## 1. What changes
Read the other N is built on the stopped reading's row: one reading of kind read-the-rest is started for the
stopped reading's columns for the documents it did not reach, leaving out the rows and columns removed since the
Stop and the cells another reading has written since; a second press while that rest is read or read starts
nothing and the button goes once its rest is read. Every book row keeps its text and the code follows it.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-reading.read-the-rest | legal-review-reading | create | chg names legal-review-reading.read-the-rest: the control is drawn and the reading started from it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-reading.read-the-rest~legal-review-reading.l.table | ripple | legal-review-reading.l.table | keep | keep | the table itself is not changed; only the cells left unread get answers (legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left) | none | two-way | see legal-review-reading.read-the-rest~legal-review-reading.l.table |
| legal-review-reading.read-the-rest~legal-review-reading.l.columns | ripple | legal-review-reading.l.columns | keep | keep | the stopped reading's columns are read for the rest and no column changes; a column removed since the Stop is left out (legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since) | none | two-way | see legal-review-reading.read-the-rest~legal-review-reading.l.columns |
| legal-review-reading.read-the-rest~legal-review-reading.l.rows | ripple | legal-review-reading.l.rows | keep | keep | the rows left unread keep their file, name and assignee and get their answers; a row removed since the Stop is left out (legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since) | none | two-way | see legal-review-reading.read-the-rest~legal-review-reading.l.rows |
| legal-review-reading.read-the-rest~legal-review-reading.l.started-by | ripple | legal-review-reading.l.started-by | keep | keep | the person's user is not touched; the new reading keeps the id of the person who pressed (legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left) | none | two-way | see legal-review-reading.read-the-rest~legal-review-reading.l.started-by |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-reading.read-the-rest~legal-review-reading.s.running | part-way | legal-review-reading.s.running | keep | keep | a reading that waits or runs goes on; the new reading waits its turn behind it (legal-review-reading.start.r.one-reading-at-a-time-per-table), and the stopped reading itself stays Stopped (legal-review-reading.stop.r.stop-keeps-what-was-read) | none | two-way | see legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |

## 5. Step kind rows
None: the action edits no list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-reading.read-the-rest~legal-review-reading.l.rows | history | legal-review-reading.l.rows | copies legal-review-reading.f.rows, legal-review-reading.f.columns, legal-review-reading.f.read, legal-review-reading.f.total; personal legal-review-reading.f.started-by | n/a: the action writes no history row | the book's own writes_history of legal-review-reading.read-the-rest is empty: the new reading is filed on the stopped reading's table and its answers carry the history, so nothing personal is copied by this action | none | two-way | see legal-review-reading.read-the-rest |

## 7. Other rows
None: no other row. The hard-part judge adds them.

## 8. Questions
None: no one-way door and no open question blocks this slice. Both rules it builds are decided
(dec.2026-10-27.pm-is-the-reference), and the page's own question q.legal-review-reading-the-rest-after-changes
was answered by Hitansh Chandra on 2026-11-30 with exactly the recommended option, which is the behaviour this
slice builds. The four ripple rows and the part-way row are two-way and `keep`, and the book's own rows already
answer them.
