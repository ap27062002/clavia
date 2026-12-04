---
id: chg.2026-12-04.lb-1894-read-the-rest-of-a-stopped-reading
kind: change
title: Read the other N reads the rest of a stopped reading, once
slice: slice.legal-review-reading-read-the-rest-edge
status: open
---

# Read the other N reads the rest of a stopped reading, once

## 1. Why
Atlas LB-1894 (Review Tables, part 10): a reading that was stopped keeps what it read and its row says
Stopped after N of M, and the book's message offers **Read the other N** beside it
(legal-review-reading.stop.r.the-row-becomes-stopped-after, legal-review-reading.read-the-rest). Today
nothing draws that control, nothing starts a reading of the rest, and no stored reading can say that the
rest of a stopped reading is already being read or read, so two presses would read the same documents
twice. Both rules this change follows are decided (dec.2026-10-27.pm-is-the-reference) and the page's own
question q.legal-review-reading-the-rest-after-changes was answered by Hitansh Chandra on 2026-11-30 with
exactly the recommended option, so no book text changes: every row below keeps its words and the code
follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-reading.read-the-rest | changed | part-10-review-tables/legal-review-reading/read-the-rest.md | target text kept; the code must follow it: pressing Read the other N starts one reading of the stopped reading's columns for the documents it did not reach, the stopped reading staying Stopped; why: d.01, d.02, d.06 |
| legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | changed | part-10-review-tables/legal-review-reading/read-the-rest.md | target text kept; the code must follow it: a second press for a stopped reading whose rest is already being read or read starts no second reading, and the button goes once its rest is read; why: d.03 |
| legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since | changed | part-10-review-tables/legal-review-reading/read-the-rest.md | target text kept; the code must follow it: the rest leaves out the rows and columns removed since the Stop and the cells another reading has written since, and N counts what is left at the press; why: d.04, d.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.lb-1894-read-the-rest-of-a-stopped-reading
why: a stopped reading offers no Read the other N and nothing reads the rest of it; the decided rules are kept and the code follows them
decisions: []
added: []
changed: [legal-review-reading.read-the-rest, legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice, legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since]
removed: []
```

### part-10-review-tables/legal-review-reading/read-the-rest.md, 2. Rules

#### legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice · A second press reads nothing twice
**If** Read the other N is pressed again for a stopped reading whose rest is already being read or read, **then the system shall** start no second reading, and the button goes once its rest is read.

#### legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since · Rows removed, or read again, since the Stop are left out
**When** the rest is read, **the system shall** leave out the rows and columns removed since the Stop, and the cells another reading has written since, so each is read once; N on the button counts what is left at the press.
